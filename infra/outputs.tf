output "domain_controller_id" {
  value = aws_instance.dc.id
}

output "domain_controller_private_ip" {
  value = aws_instance.dc.private_ip
}

output "domain_controller_public_ip" {
  value = aws_instance.dc.public_ip
}

output "client_instance_id" {
  value = try(aws_instance.client[0].id, null)
}

output "ssm_hint" {
  value = "Use AWS Systems Manager Session Manager or Fleet Manager to connect without opening RDP to the internet."
}
