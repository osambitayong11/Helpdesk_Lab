#Requires -RunAsAdministrator
<#
.SYNOPSIS
  Create help desk OUs, groups, and sample users for lab practice.
#>
param(
  [string]$DomainDn = "DC=northline,DC=lab",
  [Parameter(Mandatory = $true)]
  [securestring]$UserPassword
)

$ErrorActionPreference = "Stop"
Import-Module ActiveDirectory

$ous = @(
  "OU=Employees,$DomainDn",
  "OU=HelpDesk,$DomainDn",
  "OU=Workstations,$DomainDn",
  "OU=Disabled,$DomainDn"
)

foreach ($ou in $ous) {
  if (-not (Get-ADOrganizationalUnit -Filter "DistinguishedName -eq '$ou'" -ErrorAction SilentlyContinue)) {
    $name = ($ou -split ",")[0] -replace "^OU=", ""
    $path = ($ou -split ",", 2)[1]
    New-ADOrganizationalUnit -Name $name -Path $path -ProtectedFromAccidentalDeletion $true
  }
}

$groups = @(
  @{ Name = "Help Desk Users"; Path = "OU=HelpDesk,$DomainDn" },
  @{ Name = "Payroll Readers"; Path = "OU=HelpDesk,$DomainDn" }
)

foreach ($group in $groups) {
  if (-not (Get-ADGroup -Filter "Name -eq '$($group.Name)'" -ErrorAction SilentlyContinue)) {
    New-ADGroup -Name $group.Name -GroupScope Global -Path $group.Path
  }
}

$users = @(
  @{ Name = "Maya Chen"; Sam = "maya.chen"; Ou = "OU=Employees,$DomainDn" },
  @{ Name = "Jordan Hale"; Sam = "jordan.hale"; Ou = "OU=Employees,$DomainDn" },
  @{ Name = "Alex Rivera"; Sam = "alex.rivera"; Ou = "OU=HelpDesk,$DomainDn" }
)

foreach ($user in $users) {
  if (-not (Get-ADUser -Filter "SamAccountName -eq '$($user.Sam)'" -ErrorAction SilentlyContinue)) {
    New-ADUser `
      -Name $user.Name `
      -SamAccountName $user.Sam `
      -UserPrincipalName "$($user.Sam)@northline.lab" `
      -Path $user.Ou `
      -AccountPassword $UserPassword `
      -Enabled $true `
      -ChangePasswordAtLogon $true
  }
}

Add-ADGroupMember -Identity "Help Desk Users" -Members "alex.rivera" -ErrorAction SilentlyContinue
Write-Host "Directory objects are ready. Practice unlock and password reset against jordan.hale and maya.chen."
