
#####################################################
# Global Variables                                  #
#####################################################
variable "project" {
  default = "fin"
}

variable "contact" {
  default = "omkar@dolphyn.io"
}

#####################################################
# DNS Configuration                                 #
#####################################################
variable "base_domain" {
  description = "Domain name"
  default     = "dolphyn.io"
}

variable "domain_namespaces" {
  description = "Subdomain namespace per environment"
  type        = map(string)
  default = {
    # TODO(manan) namespaced for production to avoid conflicts
    production = "prod."
    staging    = "staging."
    dev        = "dev."
  }
}

#####################################################
# Database                                          #
#####################################################
variable "db_username" {
  description = "Username for RDS instance"
  default     = "postgres"
}

variable "db_password" {
  description = "Password for RDS instance"
  sensitive   = true
}
