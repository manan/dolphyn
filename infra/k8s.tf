#
######################################################
## Fin EKS cluster info for k8s / helm providers     #
######################################################
#data "aws_eks_cluster" "fin_cluster" {
#  name = module.fin_cluster.cluster_id
#}
#
#data "aws_eks_cluster_auth" "fin_cluster" {
#  name = module.fin_cluster.cluster_id
#}
#
######################################################
## EKS auth for k8s / helm providers                 #
######################################################
#provider "kubernetes" {
#  host                   = data.aws_eks_cluster.fin_cluster.endpoint
#  cluster_ca_certificate = base64decode(data.aws_eks_cluster.fin_cluster.certificate_authority.0.data)
#  token                  = data.aws_eks_cluster_auth.fin_cluster.token
#}
#
#provider "helm" {
#  kubernetes {
#    host                   = data.aws_eks_cluster.fin_cluster.endpoint
#    cluster_ca_certificate = base64decode(data.aws_eks_cluster.fin_cluster.certificate_authority.0.data)
#    token                  = data.aws_eks_cluster_auth.fin_cluster.token
#  }
#}
#
######################################################
## Gracefully handle EC2 instance shutdowns          #
######################################################
## Recommended by AWS, official chart
#resource "helm_release" "spot_termination_handler" {
#  name          = "aws-node-termination-handler"
#  chart         = "aws-node-termination-handler"
#  repository    = "https://aws.github.io/eks-charts"
#  version       = "0.18.1"
#  namespace     = "kube-system"
#  wait_for_jobs = true
#}
