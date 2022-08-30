
# Create all namespaces in cluster
resource "kubernetes_namespace" "fin_cluster_namespaces" {
  for_each = toset(yamldecode(file("./k8s/namespaces.yaml")).namespaces)

  metadata {
    annotations = {
      name = each.key
    }
    name = each.key
  }
}
