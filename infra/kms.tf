
resource "aws_kms_key" "fin_eks" {
  description              = "KMS key for encrypting secrets for Main EKS Cluster"
  customer_master_key_spec = "SYMMETRIC_DEFAULT"
  enable_key_rotation      = true
  deletion_window_in_days  = 30
}

output "fin_eks_encryption_key_arn" {
  value = aws_kms_key.fin_eks.arn
}

output "fin_eks_encryption_key_id" {
  value = aws_kms_key.fin_eks.id
}
