#Requires -RunAsAdministrator
<#
.SYNOPSIS
  Unlock a locked Active Directory account after identity verification.
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$SamAccountName
)

$ErrorActionPreference = "Stop"
Import-Module ActiveDirectory

$user = Get-ADUser -Identity $SamAccountName -Properties LockedOut, Enabled
if (-not $user.Enabled) {
  throw "$SamAccountName is disabled. Confirm with the ticket owner before enabling it."
}

Unlock-ADAccount -Identity $SamAccountName
Write-Host "Unlocked $SamAccountName. Record the verification method in the ticket note."
