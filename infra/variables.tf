variable "aws_region" {
  type        = string
  description = "AWS region for the lab."
  default     = "us-east-1"
}

variable "project_name" {
  type        = string
  description = "Prefix for lab resource names."
  default     = "helpdesk-lab"
}

variable "admin_cidr" {
  type        = string
  description = "Your public IP in CIDR form, for example 203.0.113.10/32. Do not use 0.0.0.0/0."
}

variable "key_name" {
  type        = string
  description = "Existing EC2 key pair name used to decrypt the Windows administrator password."
}

variable "create_client" {
  type        = bool
  description = "Create a second Windows instance to practice domain join."
  default     = true
}

variable "instance_type" {
  type        = string
  description = "Instance size. Windows Server needs more memory than a micro instance."
  default     = "t3.medium"
}
