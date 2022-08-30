
#####################################################
# Fin EKS Cluster                                   #
#####################################################
variable "fin_cluster_eks_managed_node_groups" {
  default = {
    all = {
      ami_type           = "AL2_x86_64"
      min_size           = 1
      max_size           = 3
      desired_size       = 1
      instance_types     = [
        "t3.small",
        "t3.medium",
        "t3a.small",
        "t3a.medium"
      ]
      capacity_type      = "ON_DEMAND"
      network_interfaces = [
        {
          delete_on_termination       = true
          associate_public_ip_address = true
        }
      ]
    }
  }
}

module "fin_cluster" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 18.20.2"

  cluster_name                    = local.cluster_name
  cluster_version                 = "1.22"
  cluster_endpoint_private_access = true
  cluster_endpoint_public_access  = true
  subnet_ids                      = module.fin_vpc.private_subnets
  vpc_id                          = module.fin_vpc.vpc_id
  eks_managed_node_groups         = var.fin_cluster_eks_managed_node_groups

  cluster_encryption_config = [{
    provider_key_arn = aws_kms_key.fin_eks.arn
    resources        = ["secrets"]
  }]

  node_security_group_additional_rules = {
    # https://github.com/kubernetes-sigs/aws-load-balancer-controller/issues/2039#issuecomment-1099032289
    ingress_allow_access_from_control_plane = {
      type                          = "ingress"
      protocol                      = "tcp"
      from_port                     = 9443
      to_port                       = 9443
      source_cluster_security_group = true
    }

    # Allow connections from ALB security group
    ingress_allow_access_from_alb_sg = {
      type                     = "ingress"
      protocol                 = "-1"
      from_port                = 0
      to_port                  = 0
      source_security_group_id = aws_security_group.fin_alb.id
    }

    # Allow connections from EKS to the internet
    egress_all = {
      protocol         = "-1"
      from_port        = 0
      to_port          = 0
      type             = "egress"
      cidr_blocks      = ["0.0.0.0/0"]
      ipv6_cidr_blocks = ["::/0"]
    }

    # Allow connections from EKS to EKS (internal calls)
    ingress_self_all = {
      protocol  = "-1"
      from_port = 0
      to_port   = 0
      type      = "ingress"
      self      = true
    }
  }
}

resource "aws_autoscaling_policy" "eks_autoscaling_policy" {
  count = length(var.fin_cluster_eks_managed_node_groups)

  name                   = "${module.fin_cluster.eks_managed_node_groups_autoscaling_group_names[count.index]}-autoscaling-policy"
  autoscaling_group_name = module.fin_cluster.eks_managed_node_groups_autoscaling_group_names[count.index]
  policy_type            = "TargetTrackingScaling"

  target_tracking_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ASGAverageCPUUtilization"
    }
    target_value = 40.0
  }
}

output "cluster_id" {
  value = module.fin_cluster.cluster_id
}


#####################################################
# IAM Roles for Service Accounts                    #
#####################################################
# Create IAM role for AWS Load Balancer Controller, and attach to EKS OIDC
module "fin_eks_ingress_iam" {
  source  = "terraform-aws-modules/iam/aws//modules/iam-role-for-service-accounts-eks"
  version = "~> 4.22.0"

  role_name                              = "${local.cluster_name}-load-balancer-controller"
  attach_load_balancer_controller_policy = true

  oidc_providers = {
    ex = {
      provider_arn               = module.fin_cluster.oidc_provider_arn
      namespace_service_accounts = ["kube-system:aws-load-balancer-controller"]
    }
  }
}

# Create IAM role for External DNS, and attach to EKS OIDC
module "fin_eks_external_dns_iam" {
  source  = "terraform-aws-modules/iam/aws//modules/iam-role-for-service-accounts-eks"
  version = "~> 4.22.0"

  role_name                     = "${local.cluster_name}-external-dns"
  attach_external_dns_policy    = true
  external_dns_hosted_zone_arns = ["arn:aws:route53:::hostedzone/*"]

  oidc_providers = {
    ex = {
      provider_arn               = module.fin_cluster.oidc_provider_arn
      namespace_service_accounts = ["kube-system:external-dns"]
    }
  }
}
