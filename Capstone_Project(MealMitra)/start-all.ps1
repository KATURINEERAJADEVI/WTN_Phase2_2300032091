
$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
$java = "C:\Program Files\Java\jdk-21"

if (!(Test-Path "$java\bin\java.exe")) {
    Write-Host "Java 21 not found at $java" -ForegroundColor Red
    exit 1
}

$env:JAVA_HOME = $java
$env:Path = "$java\bin;$env:Path"

$services = @(
    "discovery-server",
    "auth-service",
    "restaurant-service",
    "menu-service",
    "order-service",
    "payment-service",
    "notification-service",
    "delivery-service",
    "api-gateway"
)

foreach ($service in $services) {
    $folder = Join-Path $root "backend\$service"

    if (!(Test-Path "$folder\mvnw.cmd")) {
        Write-Host "Missing service or Maven wrapper: $folder" -ForegroundColor Red
        exit 1
    }

    $command = "Set-Location -LiteralPath '$folder'; `$env:JAVA_HOME='$java'; `$env:Path='$java\bin;' + `$env:Path; .\mvnw.cmd spring-boot:run"

    Start-Process powershell.exe -ArgumentList "-NoExit", "-Command", $command

    if ($service -eq "discovery-server") {
        Start-Sleep -Seconds 20
    } else {
        Start-Sleep -Seconds 5
    }
}

$frontend = Join-Path $root "frontend"

if (Test-Path "$frontend\package.json") {
    Start-Process powershell.exe -ArgumentList "-NoExit", "-Command", "Set-Location -LiteralPath '$frontend'; npm run dev"
} else {
    Write-Host "Frontend folder or package.json missing." -ForegroundColor Red
}

Write-Host "Startup commands launched. Check the opened windows for errors."
