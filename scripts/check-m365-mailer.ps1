# Read-only check of the contact-form mail setup. Changes nothing.
#   powershell -ExecutionPolicy Bypass -File scripts\check-m365-mailer.ps1
param(
  [string]$AppId = "7236e003-08f5-4659-a895-8edc7d8fcbe4",
  [string]$Admin = "smanda@erpbizapps.com",
  [string]$Mailbox = "info@erpbizapps.com"
)
Import-Module ExchangeOnlineManagement
Connect-ExchangeOnline -UserPrincipalName $Admin -ShowBanner:$false -DisableWAM

Write-Host "--- Mailbox" -ForegroundColor Yellow
Get-Mailbox $Mailbox | Format-List PrimarySmtpAddress,UserPrincipalName,RecipientTypeDetails,ExternalDirectoryObjectId,WhenCreated
Write-Host "--- Service principal" -ForegroundColor Yellow
Get-ServicePrincipal -Identity $AppId | Format-List AppId,ObjectId,DisplayName
Write-Host "--- Role assignment" -ForegroundColor Yellow
Get-ManagementRoleAssignment -RoleAssignee $AppId | Format-List Role,CustomResourceScope,WhenCreated
Write-Host "--- Scope" -ForegroundColor Yellow
Get-ManagementScope "Website mailer - info only" | Format-List RecipientFilter
Write-Host "--- Authorization test" -ForegroundColor Yellow
Test-ServicePrincipalAuthorization -Identity $AppId -Resource $Mailbox | Format-List RoleName,InScope

Disconnect-ExchangeOnline -Confirm:$false
