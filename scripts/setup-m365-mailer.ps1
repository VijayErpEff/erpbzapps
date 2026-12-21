# One-time Exchange Online setup for the website contact form. See DEPLOY.md steps 1 and 3.
# Run in Windows PowerShell as a Microsoft 365 admin:
#   powershell -ExecutionPolicy Bypass -File scripts\setup-m365-mailer.ps1 -AppId <client id>
param(
  [Parameter(Mandatory = $true)][string]$AppId,
  [string]$Admin = "smanda@erpbizapps.com",
  [string]$Mailbox = "info@erpbizapps.com",
  # People who read and answer enquiries: full access (shows in their Outlook) and Send As
  [string[]]$Members = @("smanda@erpbizapps.com", "dsaito@erpbizapps.com")
)
$ErrorActionPreference = "Stop"

if (-not (Get-Module -ListAvailable ExchangeOnlineManagement)) {
  # Windows PowerShell 5.1 ships an old PowerShellGet: it needs TLS 1.2, the NuGet provider and -AllowClobber
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  Install-PackageProvider -Name NuGet -MinimumVersion 2.8.5.201 -Scope CurrentUser -Force | Out-Null
  Install-Module ExchangeOnlineManagement -Scope CurrentUser -Force -AllowClobber
}
Import-Module ExchangeOnlineManagement
Connect-ExchangeOnline -UserPrincipalName $Admin -DisableWAM

# 1. Shared mailbox (no licence needed) that the site sends from and enquiries land in
$existing = Get-Mailbox -Identity $Mailbox -ErrorAction SilentlyContinue
if ($existing -and $existing.PrimarySmtpAddress -ne $Mailbox) {
  # The address is only an alias on another mailbox (Graph can't send from an alias). Move it.
  Write-Host "$Mailbox is an alias on $($existing.PrimarySmtpAddress); removing it there."
  Set-Mailbox -Identity $existing.Identity -EmailAddresses @{ remove = "smtp:$Mailbox" }
  $existing = $null
}
if (-not $existing) {
  # The freed address can take a minute to be released; retry
  for ($i = 1; $i -le 10; $i++) {
    try {
      New-Mailbox -Shared -Name "ERP Biz Apps Info" -DisplayName "ERP Biz Apps" -Alias "info" -PrimarySmtpAddress $Mailbox -ErrorAction Stop | Out-Null
      Write-Host "Created shared mailbox $Mailbox"
      break
    } catch {
      if ($i -eq 10) { throw }
      Write-Host "Address not released yet ($($_.Exception.Message.Split([Environment]::NewLine)[0])). Retrying in 30s..."
      Start-Sleep -Seconds 30
    }
  }
  Start-Sleep -Seconds 20
}
foreach ($m in $Members) {
  Add-MailboxPermission -Identity $Mailbox -User $m -AccessRights FullAccess -AutoMapping $true -WarningAction SilentlyContinue -ErrorAction SilentlyContinue | Out-Null
  Add-RecipientPermission -Identity $Mailbox -Trustee $m -AccessRights SendAs -Confirm:$false -WarningAction SilentlyContinue -ErrorAction SilentlyContinue | Out-Null
}
Write-Host "Access to $Mailbox :"
Get-MailboxPermission -Identity $Mailbox | Where-Object { $_.User -like "*@*" } | Format-Table User, AccessRights -AutoSize

# 3. Let the app send as this mailbox only (Exchange RBAC for Applications)
$sp = (az ad sp show --id $AppId --query id -o tsv)
if (-not $sp) { throw "No service principal for $AppId. Run: az ad sp create --id $AppId" }
if (-not (Get-ServicePrincipal -Identity $AppId -ErrorAction SilentlyContinue)) {
  New-ServicePrincipal -AppId $AppId -ObjectId $sp -DisplayName "erpbizapps-website-mailer" | Out-Null
}
# Small tenants are "dehydrated" and can't create management scopes until this is run (one-time, permanent)
if ((Get-OrganizationConfig).IsDehydrated) {
  Enable-OrganizationCustomization
  Write-Host "Enabled organization customization. If the next step still fails, wait 15-30 minutes and run this script again."
}
$scope = "Website mailer - info only"
if (-not (Get-ManagementScope -Identity $scope -ErrorAction SilentlyContinue)) {
  New-ManagementScope -Name $scope -RecipientRestrictionFilter "PrimarySmtpAddress -eq '$Mailbox'" | Out-Null
}
if (-not (Get-ManagementRoleAssignment -RoleAssignee $AppId -ErrorAction SilentlyContinue | Where-Object Role -eq "Application Mail.Send")) {
  New-ManagementRoleAssignment -App $AppId -Role "Application Mail.Send" -CustomResourceScope $scope | Out-Null
}

Write-Host "InScope should be True for $Mailbox and False for $Admin (can take up to an hour):"
Test-ServicePrincipalAuthorization -Identity $AppId -Resource $Mailbox | Select-Object RoleName, InScope
Test-ServicePrincipalAuthorization -Identity $AppId -Resource $Admin | Select-Object RoleName, InScope
