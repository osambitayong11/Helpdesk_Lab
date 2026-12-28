#Requires -RunAsAdministrator
<#
.SYNOPSIS
  Install AD DS and promote this server to the first domain controller.

.EXAMPLE
  .\Promote-DomainController.ps1 -DomainName "northline.lab" -SafeModePassword (Read-Host -AsSecureString)
#>
param(
  [string]$DomainName = "northline.lab",
  [Parameter(Mandatory = $true)]
  [securestring]$SafeModePassword
)

$ErrorActionPreference = "Stop"

Install-WindowsFeature -Name AD-Domain-Services, DNS -IncludeManagementTools

Import-Module ADDSDeployment
Install-ADDSForest `
  -DomainName $DomainName `
  -DomainNetbiosName ($DomainName.Split(".")[0].ToUpper()) `
  -SafeModeAdministratorPassword $SafeModePassword `
  -InstallDns:$true `
  -Force:$true
