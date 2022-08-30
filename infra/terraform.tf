terraform {

  backend "s3" {
    bucket         = "tfstate.dolphyn.io"
    key            = "main.tfstate"
    region         = "us-west-2"
    encrypt        = true
    dynamodb_table = "main-tf-state-lock"
  }

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 4.26.0"
    }
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "2.11.0"
    }
    helm = {
      source  = "hashicorp/helm"
      version = "2.5.1"
    }
    time = {
      source  = "hashicorp/time"
      version = "0.7.2"
    }
  }
}

provider "aws" {
  region = "us-west-2"
  default_tags {
    tags = {
      Environment = terraform.workspace
      Project     = var.project
      Owner       = var.contact
      ManagedBy   = "Terraform"
    }
  }
}

locals {
  prefix       = "${var.project}-${terraform.workspace}"
  cluster_name = "${local.prefix}-cluster"

  domain_namespace = "${lookup(var.domain_namespaces, terraform.workspace)}${var.base_domain}"

  common_tags = {
    Environment = terraform.workspace
    Project     = var.project
    Owner       = var.contact
    ManagedBy   = "Terraform"
  }
}

data "aws_region" "current" {}
data "aws_caller_identity" "current" {}
data "aws_availability_zones" "available_azs" {
  state = "available"
}
