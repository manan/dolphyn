
#####################################################
# RDS Subnet + Security Group                       #
#####################################################
resource "aws_db_subnet_group" "db" {
  name       = "${local.prefix}-main"
  subnet_ids = module.fin_vpc.private_subnets

  tags = {
    Name = "${local.prefix}-main"
  }
}

resource "aws_security_group" "db" {
  description = "Allow access to the RDS database instance."
  name        = "${local.prefix}-rds-inbound-access"
  vpc_id      = module.fin_vpc.vpc_id

  ingress {
    protocol  = "tcp"
    from_port = 5432
    to_port   = 5432

    cidr_blocks = [
      module.fin_vpc.vpc_cidr_block
    ]
  }
}

#####################################################
# RDS Instance                                      #
#####################################################
resource "aws_db_instance" "db" {
  identifier                      = "${local.prefix}-db"
  db_name                         = "main"
  allocated_storage               = 35
  storage_type                    = "gp2"
  engine                          = "postgres"
  engine_version                  = "13.7"
  instance_class                  = "db.t3.small"
  db_subnet_group_name            = aws_db_subnet_group.db.name
  password                        = var.db_password
  username                        = var.db_username
  backup_retention_period         = 7
  backup_window                   = "10:00-11:00"
  copy_tags_to_snapshot           = true
  performance_insights_enabled    = true
  enabled_cloudwatch_logs_exports = ["postgresql", "upgrade"]
  multi_az                        = true
  skip_final_snapshot             = true
  vpc_security_group_ids          = [aws_security_group.db.id]
  deletion_protection             = true
  apply_immediately               = true

  lifecycle {
    ignore_changes = [
      snapshot_identifier,
      storage_encrypted,
      deletion_protection,
      engine_version
    ]
  }

  tags = {
    Name = "${local.prefix}-main"
  }
}
