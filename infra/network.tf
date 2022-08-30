
resource "aws_eip" "fin_nat_gw_elastic_ip" {
  vpc = true

  tags = {
    Name = "${local.prefix}-nat-eip"
  }
}

#####################################################
# Main VPC                                          #
#####################################################
module "fin_vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "3.14.0"

  name            = "${local.prefix}-vpc"
  cidr            = "10.0.0.0/16"
  azs             = ["us-west-2a", "us-west-2b", "us-west-2c"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]

  enable_nat_gateway     = true
  single_nat_gateway     = true
  one_nat_gateway_per_az = false # TODO(manan): Single point of failure vs cost
  enable_dns_hostnames   = true
  enable_dns_support     = true
  reuse_nat_ips          = true
  external_nat_ip_ids    = [aws_eip.fin_nat_gw_elastic_ip.id]

  # Subnet tags required by EKS
  tags = {
    "kubernetes.io/cluster/${local.cluster_name}" = "shared"
  }
  public_subnet_tags = {
    "kubernetes.io/cluster/${local.cluster_name}" = "shared"
    "kubernetes.io/role/elb"                      = "1"
  }
  private_subnet_tags = {
    "kubernetes.io/cluster/${local.cluster_name}" = "shared"
    "kubernetes.io/role/internal-elb"             = "1"
  }
}

#####################################################
# Security Group for the Ingress ALB                #
#####################################################
resource "aws_security_group" "fin_alb" {
  name   = "${local.prefix}-alb"
  vpc_id = module.fin_vpc.vpc_id

  ingress {
    description      = "http"
    from_port        = 80
    to_port          = 80
    protocol         = "tcp"
    cidr_blocks      = ["0.0.0.0/0"]
    ipv6_cidr_blocks = ["::/0"]
  }

  ingress {
    description      = "https"
    from_port        = 443
    to_port          = 443
    protocol         = "tcp"
    cidr_blocks      = ["0.0.0.0/0"]
    ipv6_cidr_blocks = ["::/0"]
  }

  egress {
    from_port        = 0
    to_port          = 0
    protocol         = "-1"
    cidr_blocks      = ["0.0.0.0/0"]
    ipv6_cidr_blocks = ["::/0"]
  }

  tags = {
    "Name" = "${local.prefix}-alb"
  }
}
