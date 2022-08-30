
#####################################################
# External DNS                                      #
#####################################################
resource "helm_release" "external_dns" {
  name       = "external-dns"
  chart      = "external-dns"
  repository = "https://kubernetes-sigs.github.io/external-dns/"
  version    = "1.9.0"
  namespace  = "kube-system"

  dynamic "set" {
    for_each = {
      "image.repository"   = "k8s.gcr.io/external-dns/external-dns",
      "image.tag"          = "v0.11.0",
      "logLevel"           = "info",
      "logFormat"          = "json",
      "triggerLoopOnEvent" = "true",
      "interval"           = "5m",
      "policy"             = "sync",
      "sources"            = "{ingress}"
    }

    content {
      name  = set.key
      value = set.value
      type  = "string"
    }
  }

  set {
    name  = "serviceAccount.annotations.eks\\.amazonaws\\.com/role-arn"
    value = "arn:aws:iam::${data.aws_caller_identity.current.account_id}:role/${module.fin_eks_external_dns_iam.iam_role_name}"
  }

  set {
    name  = "domainFilters"
    value = "{${local.domain_namespace}}"
  }

  set {
    name  = "txtOwnerId"
    value = data.aws_route53_zone.base_domain.zone_id
  }
}
