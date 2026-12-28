#Requires -RunAsAdministrator
<#
.SYNOPSIS
  Reset a lab user's password and require a change at next logon.
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$SamAccountName,
  [Parameter(Mandatory = $true)]
  [securestring]$NewPassword
)

$ErrorActionPreference = "Stop"
Import-Module ActiveDirectory

Set-ADAccountPassword -Identity $SamAccountName -Reset -NewPassword $NewPassword
Set-ADUser -Identity $SamAccountName -ChangePasswordAtLogon $true
Unlock-ADAccount -Identity $SamAccountName
Write-Host "Password reset for $SamAccountName. Confirm identity in the ticket before you share the temporary password."
