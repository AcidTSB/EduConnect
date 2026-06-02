param(
    [string]$BaseUrl = 'http://127.0.0.1:8080/api/v1',
    [string]$StudentEmail = '',
    [string]$StudentPassword = 'Password123!',
    [string]$ProviderEmail = 'provider@edu.local',
    [string]$ProviderPassword = 'password123',
    [string]$AdminEmail = 'admin@edu.local',
    [string]$AdminPassword = 'password123'
)

$ErrorActionPreference = 'Stop'

function Invoke-Api {
    param(
        [Parameter(Mandatory)] [string]$Name,
        [Parameter(Mandatory)] [ValidateSet('GET','POST','PUT','PATCH','DELETE')] [string]$Method,
        [Parameter(Mandatory)] [string]$Url,
        [hashtable]$Headers = @{},
        $Body = $null,
        [int[]]$Expected = @(200)
    )

    $params = @{
        Uri = $Url
        Method = $Method
        Headers = $Headers
        SkipHttpErrorCheck = $true
    }

    if ($null -ne $Body) {
        $params.ContentType = 'application/json'
        $params.Body = ($Body | ConvertTo-Json -Depth 12)
    }

    $response = Invoke-WebRequest @params
    $status = [int]$response.StatusCode
    $parsed = $null
    if ($response.Content) {
        try {
            $parsed = $response.Content | ConvertFrom-Json -Depth 12
        }
        catch {
            $parsed = $response.Content
        }
    }

    $data = if ($parsed -and $parsed.PSObject.Properties.Name -contains 'data') { $parsed.data } else { $parsed }

    [pscustomobject]@{
        Name = $Name
        Status = $status
        Ok = $Expected -contains $status
        Data = $data
        Raw = $parsed
    }
}

function BearerHeaders([string]$Token) {
    @{ Authorization = "Bearer $Token" }
}

function Require-Property {
    param(
        [Parameter(Mandatory)] $Object,
        [Parameter(Mandatory)] [string[]]$Names
    )

    foreach ($name in $Names) {
        if (-not ($Object.PSObject.Properties.Name -contains $name)) {
            return $false
        }
    }

    return $true
}

$runId = Get-Date -Format 'yyyyMMddHHmmss'
if (-not $StudentEmail) {
    $StudentEmail = "smoke.student.$runId@edu.local"
}

$StudentPassword = $StudentPassword
$studentResults = @()

function Track {
    param([Parameter(Mandatory)] $Result)
    $script:studentResults += $Result
    $mark = if ($Result.Ok) { 'PASS' } else { 'FAIL' }
    Write-Host ("{0,-38} {1,3} {2}" -f $Result.Name, $Result.Status, $mark)
}

Track (Invoke-Api -Name 'student register' -Method POST -Url "$BaseUrl/auth/register" -Body @{ email = $StudentEmail; password = $StudentPassword; role = 'STUDENT' } -Expected @(200,201))
Track (Invoke-Api -Name 'student login' -Method POST -Url "$BaseUrl/auth/login" -Body @{ email = $StudentEmail; password = $StudentPassword } -Expected @(200))

$studentLogin = $studentResults | Where-Object Name -eq 'student login' | Select-Object -Last 1
$studentToken = $studentLogin.Data.token

Track (Invoke-Api -Name 'auth me' -Method GET -Url "$BaseUrl/auth/me" -Headers (BearerHeaders $studentToken) -Expected @(200))
Track (Invoke-Api -Name 'opportunity list' -Method GET -Url "$BaseUrl/opportunities" -Headers (BearerHeaders $studentToken) -Expected @(200))

$opportunityListResult = Invoke-Api -Name 'opportunity list capture' -Method GET -Url "$BaseUrl/opportunities" -Headers (BearerHeaders $studentToken) -Expected @(200)
$opportunityList = @($opportunityListResult.Data)
Track ([pscustomobject]@{
    Name = 'opportunity list count'
    Status = 200
    Ok = $opportunityList.Count -gt 0
    Data = $opportunityList.Count
    Raw = $opportunityList.Count
})

$seedOpportunityId = [int64]$opportunityList[0].id
Track (Invoke-Api -Name 'opportunity detail' -Method GET -Url "$BaseUrl/opportunities/$seedOpportunityId" -Headers (BearerHeaders $studentToken) -Expected @(200))
Track (Invoke-Api -Name 'profile before create' -Method GET -Url "$BaseUrl/students/me" -Headers (BearerHeaders $studentToken) -Expected @(404))
Track (Invoke-Api -Name 'create profile' -Method POST -Url "$BaseUrl/students/me" -Headers (BearerHeaders $studentToken) -Body @{ fullName = 'Smoke Student'; university = 'Smoke University'; major = 'Computer Science'; graduationYear = 2026; gpa = 3.8; skills = @('Java', 'Spring Boot', 'Docker'); bio = 'Smoke test profile' } -Expected @(200,201))
Track (Invoke-Api -Name 'update profile' -Method PUT -Url "$BaseUrl/students/me" -Headers (BearerHeaders $studentToken) -Body @{ fullName = 'Smoke Student Updated'; university = 'Smoke University'; major = 'Software Engineering'; graduationYear = 2026; gpa = 3.9; skills = @('Java', 'Spring Boot', 'AWS'); bio = 'Updated smoke profile' } -Expected @(200))
Track (Invoke-Api -Name 'bookmark opportunity' -Method POST -Url "$BaseUrl/opportunities/$seedOpportunityId/bookmark" -Headers (BearerHeaders $studentToken) -Expected @(200))
Track (Invoke-Api -Name 'bookmark list' -Method GET -Url "$BaseUrl/bookmarks/me" -Headers (BearerHeaders $studentToken) -Expected @(200))

$providerLogin = Invoke-Api -Name 'provider login' -Method POST -Url "$BaseUrl/auth/login" -Body @{ email = $ProviderEmail; password = $ProviderPassword } -Expected @(200)
Track $providerLogin
$providerToken = $providerLogin.Data.token

$providerOpportunity = Invoke-Api -Name 'provider create opportunity' -Method POST -Url "$BaseUrl/opportunities" -Headers (BearerHeaders $providerToken) -Body @{ title = "Smoke Provider Opportunity $runId"; description = 'Created during smoke test'; type = 'SCHOLARSHIP'; providerName = 'Smoke Provider'; location = 'Remote'; online = $true; majorRequired = 'Computer Science'; requiredSkills = @('Java', 'Spring Boot'); deadline = '2026-12-31'; applicationUrl = 'https://example.com/apply'; status = 'PUBLISHED' } -Expected @(200,201)
Track $providerOpportunity
$providerOpportunityId = [int64]$providerOpportunity.Data.id
Track (Invoke-Api -Name 'provider update own opportunity' -Method PUT -Url "$BaseUrl/opportunities/$providerOpportunityId" -Headers (BearerHeaders $providerToken) -Body @{ title = "Smoke Provider Opportunity Updated $runId"; description = 'Updated during smoke test'; type = 'SCHOLARSHIP'; providerName = 'Smoke Provider'; location = 'Remote'; online = $true; majorRequired = 'Computer Science'; requiredSkills = @('Java', 'Spring Boot', 'Docker'); deadline = '2026-12-31'; applicationUrl = 'https://example.com/apply'; status = 'PUBLISHED' } -Expected @(200))

$provider2Email = "smoke.provider2.$runId@edu.local"
$provider2Password = 'Password123!'
Track (Invoke-Api -Name 'provider2 register' -Method POST -Url "$BaseUrl/auth/register" -Body @{ email = $provider2Email; password = $provider2Password; role = 'PROVIDER' } -Expected @(200,201))
$provider2Login = Invoke-Api -Name 'provider2 login' -Method POST -Url "$BaseUrl/auth/login" -Body @{ email = $provider2Email; password = $provider2Password } -Expected @(200)
Track $provider2Login
Track (Invoke-Api -Name 'provider forbidden update' -Method PUT -Url "$BaseUrl/opportunities/$seedOpportunityId" -Headers (BearerHeaders $provider2Login.Data.token) -Body @{ title = 'Illegal'; description = 'Illegal'; type = 'SCHOLARSHIP'; providerName = 'Smoke Provider'; location = 'Remote'; online = $true; majorRequired = 'Computer Science'; requiredSkills = @('Java'); deadline = '2026-12-31'; applicationUrl = 'https://example.com/apply'; status = 'PUBLISHED' } -Expected @(403))

Track (Invoke-Api -Name 'student apply' -Method POST -Url "$BaseUrl/opportunities/$providerOpportunityId/apply" -Headers (BearerHeaders $studentToken) -Expected @(200,201))
$providerApplications = Invoke-Api -Name 'provider applications' -Method GET -Url "$BaseUrl/opportunities/$providerOpportunityId/applications" -Headers (BearerHeaders $providerToken) -Expected @(200)
Track $providerApplications

$applicationSample = @($providerApplications.Data)[0]
$applicationFieldCheck = Require-Property -Object $applicationSample -Names @('studentName', 'studentEmail', 'major', 'gpa', 'skills', 'opportunityType', 'providerName', 'createdAt', 'status')
Track ([pscustomobject]@{
    Name = 'provider application fields'
    Status = 200
    Ok = $applicationFieldCheck
    Data = $applicationSample.id
})

$applicationId = [int64]$applicationSample.id
Track (Invoke-Api -Name 'update application status' -Method PATCH -Url "$BaseUrl/applications/$applicationId/status" -Headers (BearerHeaders $providerToken) -Body @{ status = 'REVIEWED' } -Expected @(200))
Track (Invoke-Api -Name 'provider applications reread' -Method GET -Url "$BaseUrl/opportunities/$providerOpportunityId/applications" -Headers (BearerHeaders $providerToken) -Expected @(200))

$adminLogin = Invoke-Api -Name 'admin login' -Method POST -Url "$BaseUrl/auth/login" -Body @{ email = $AdminEmail; password = $AdminPassword } -Expected @(200)
Track $adminLogin
$adminToken = $adminLogin.Data.token

$adminUsers = Invoke-Api -Name 'admin users' -Method GET -Url "$BaseUrl/admin/users" -Headers (BearerHeaders $adminToken) -Expected @(200)
Track $adminUsers
$adminUserSample = @($adminUsers.Data)[0]
Track ([pscustomobject]@{
    Name = 'admin user fields'
    Status = 200
    Ok = (Require-Property -Object $adminUserSample -Names @('name', 'status', 'createdAt'))
    Data = $adminUserSample.id
})

$adminOpps = Invoke-Api -Name 'admin opportunities' -Method GET -Url "$BaseUrl/admin/opportunities" -Headers (BearerHeaders $adminToken) -Expected @(200)
Track $adminOpps
$adminOppSample = @($adminOpps.Data)[0]
Track ([pscustomobject]@{
    Name = 'admin opportunity fields'
    Status = 200
    Ok = (Require-Property -Object $adminOppSample -Names @('applicationsCount', 'createdAt', 'updatedAt'))
    Data = $adminOppSample.id
})

$adminApps = Invoke-Api -Name 'admin applications' -Method GET -Url "$BaseUrl/admin/applications" -Headers (BearerHeaders $adminToken) -Expected @(200)
Track $adminApps
$adminAppSample = @($adminApps.Data)[0]
Track ([pscustomobject]@{
    Name = 'admin application fields'
    Status = 200
    Ok = (Require-Property -Object $adminAppSample -Names @('studentName', 'studentEmail', 'major', 'gpa', 'skills', 'opportunityType', 'providerName', 'status', 'createdAt'))
    Data = $adminAppSample.id
})

$failures = @($studentResults | Where-Object { -not $_.Ok })
Write-Host ''
Write-Host '=== Smoke Test Summary ==='

if ($failures.Count -eq 0) {
    Write-Host 'Student flow: PASS'
    Write-Host 'Provider flow: PASS'
    Write-Host 'Admin flow: PASS'
    Write-Host 'Authorization checks: PASS'
    Write-Host 'Failures: 0'

    Write-Host ''
    Write-Host '--- Additional Details ---'
    Write-Host ('Student: {0}' -f $StudentEmail)
    Write-Host ('Provider opportunity: {0}' -f $providerOpportunityId)
    Write-Host ('Application: {0}' -f $applicationId)
    Write-Host ('Admin counts: users={0}, opportunities={1}, applications={2}' -f @($adminUsers.Data).Count, @($adminOpps.Data).Count, @($adminApps.Data).Count)
    exit 0
} else {
    Write-Host 'Failures detected in flows!'
    Write-Host ('Failures: {0}' -f $failures.Count)
    $failures | Select-Object Name, Status | Format-Table -AutoSize | Out-String | Write-Host
    exit 1
}