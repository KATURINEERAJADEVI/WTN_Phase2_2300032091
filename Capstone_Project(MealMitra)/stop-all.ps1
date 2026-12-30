
$ports = @(8080,8081,8082,8083,8084,8085,8086,8087,8761,5173)

foreach ($port in $ports) {
    $connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue

    foreach ($connection in $connections) {
        $processId = $connection.OwningProcess

        if ($processId -gt 0) {
            Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
            Write-Host "Stopped process using port $port"
        }
    }
}

Write-Host "MealMitra application processes stopped."
