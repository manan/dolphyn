
#####################################################
# Create user maps for k8s RBAC                     #
#####################################################
locals {
  admins = [
    for user in yamldecode(file("./k8s/users.yaml")).admins :
    {
      userarn  = "arn:aws:iam::${data.aws_caller_identity.current.account_id}:user/${user}"
      username = user
      groups   = ["system:masters"]
    }
  ]
  developers = [
    for user in yamldecode(file("./k8s/users.yaml")).developers :
    {
      userarn  = "arn:aws:iam::${data.aws_caller_identity.current.account_id}:user/${user}"
      username = user
      groups   = ["${local.cluster_name}-developers"]
    }
  ]
}

#####################################################
# Add mapUsers to aws-auth config map               #
#####################################################
resource "time_sleep" "wait" {
  create_duration = "180s"
  triggers = {
    cluster_endpoint = data.aws_eks_cluster.fin_cluster.endpoint
  }
}

resource "kubernetes_config_map_v1_data" "aws_auth_users" {
  data = {
    mapUsers = yamlencode(concat(local.admins, local.developers))
  }
  force = true

  metadata {
    name      = "aws-auth"
    namespace = "kube-system"
  }

  depends_on = [
    time_sleep.wait
  ]
}

#####################################################
# Create role for developers                        #
#####################################################
resource "kubernetes_cluster_role" "iam_roles_developers" {
  metadata {
    name = "${local.cluster_name}-developers"
  }

  rule {
    api_groups = ["*"]
    resources  = ["pods", "pods/log", "deployments", "ingresses", "services"]
    verbs      = ["get", "list"]
  }

  rule {
    api_groups = ["*"]
    resources  = ["pods/exec"]
    verbs      = ["create"]
  }

  rule {
    api_groups = ["*"]
    resources  = ["pods/portforward"]
    verbs      = ["*"]
  }
}

#####################################################
# Assign developer role to developers               #
#####################################################
resource "kubernetes_cluster_role_binding" "iam_roles_developers" {
  metadata {
    name = "${local.cluster_name}-developers"
  }

  role_ref {
    api_group = "rbac.authorization.k8s.io"
    kind      = "ClusterRole"
    name      = "${local.cluster_name}-developers"
  }

  dynamic "subject" {
    for_each = toset(yamldecode(file("./k8s/users.yaml")).developers)

    content {
      name      = subject.key
      kind      = "User"
      api_group = "rbac.authorization.k8s.io"
    }
  }
}
