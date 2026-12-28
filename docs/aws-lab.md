# AWS domain controller lab

This lab is optional. The ticketing app runs without AWS. Launch the lab only in an account you control, and destroy it when you are done.

## Cost

Two `t3.medium` Windows instances are not free-tier. Expect hourly EC2, EBS, and public IPv4 charges. Stop or terminate the instances after screenshots and practice.

## Prerequisites

- An AWS account and IAM user or role that can create VPC, EC2, and IAM instance profiles
- AWS CLI configured locally
- Terraform 1.6 or later
- An existing EC2 key pair
- Your current public IP

## Apply

```bash
cd infra
cp terraform.tfvars.example terraform.tfvars
# Edit admin_cidr and key_name. Keep admin_cidr as a single IP, not 0.0.0.0/0.
terraform init
terraform plan
terraform apply
```

Wait for Windows to finish first boot. Decrypt the administrator password with your key pair, or connect with Systems Manager.

## Promote the domain

On the domain controller, in elevated PowerShell:

```powershell
Set-TimeZone -Id "Eastern Standard Time"
.\Promote-DomainController.ps1 -SafeModePassword (Read-Host -AsSecureString)
```

The server restarts. Sign back in as `NORTHLINE\Administrator` or the NetBIOS name you promoted.

Then create the sample directory:

```powershell
.\New-HelpDeskDirectory.ps1 -UserPassword (Read-Host -AsSecureString)
```

## Domain-join the client

On the client, set DNS to `10.20.1.10`, then join `northline.lab`. If join fails, check DNS first. That is a common help desk ticket.

## Destroy

```bash
cd infra
terraform destroy
```

Do not commit `terraform.tfvars`, private keys, or decrypted passwords.
