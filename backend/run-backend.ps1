# Script otomatis untuk menjalankan Spring Boot Backend
$ErrorActionPreference = "Stop"

$backendDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $backendDir

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   Memulai SehatHarian Spring Boot Backend        " -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Cyan

# Konfigurasi Deteksi Java (Mendukung Java 26 & JDK Lain)
if (-not $env:JAVA_HOME -or -not (Test-Path $env:JAVA_HOME)) {
    $candidateJdks = @(
        "C:\Program Files\Java\jdk-26.0.2.1",
        "C:\Program Files\Java\jdk-26*",
        "C:\Program Files\Java\latest",
        "C:\Program Files\Java\jdk-21*"
    )
    foreach ($pattern in $candidateJdks) {
        $found = Get-Item $pattern -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($found) {
            $env:JAVA_HOME = $found.FullName
            break
        }
    }
}

if ($env:JAVA_HOME) {
    Write-Host "[OK] JAVA_HOME terdeteksi: $env:JAVA_HOME" -ForegroundColor Green
} else {
    Write-Host "[WARN] JAVA_HOME belum diset, menggunakan default sistem PATH." -ForegroundColor Yellow
}

# Set MAVEN_BASEDIR agar Maven tidak mencari direktori root C:\
$env:MAVEN_BASEDIR = $backendDir

# Periksa & bersihkan port 8080 jika ada proses Spring Boot lama yang menggantung
$portCheck = Get-NetTCPConnection -LocalPort 8080 -ErrorAction SilentlyContinue
if ($portCheck) {
    $stalePids = $portCheck.OwningProcess | Select-Object -Unique
    foreach ($p in $stalePids) {
        Write-Host "[CLEANUP] Menghentikan proses lama di port 8080 (PID: $p)..." -ForegroundColor Yellow
        Stop-Process -Id $p -Force -ErrorAction SilentlyContinue
    }
    Start-Sleep -Seconds 1
}

# Hapus file trace jika ada
$traceDb = Join-Path $backendDir "data\sehathariandb.trace.db"
if (Test-Path $traceDb) {
    Remove-Item $traceDb -Force -ErrorAction SilentlyContinue
}

$toolsDir = Join-Path $backendDir ".tools"
$mavenHome = Join-Path $toolsDir "apache-maven-3.9.9"
$localMvn = Join-Path $mavenHome "bin\mvn.cmd"

if (Test-Path $localMvn) {
    Write-Host "[OK] Menggunakan Maven portabel lokal: $localMvn" -ForegroundColor Green
    & $localMvn spring-boot:run
} else {
    $mvnCmd = Get-Command mvn -ErrorAction SilentlyContinue
    if ($mvnCmd -and $mvnCmd.Source -notlike "*$backendDir*") {
        Write-Host "[OK] Menggunakan Maven sistem: $($mvnCmd.Source)" -ForegroundColor Green
        & $mvnCmd.Source spring-boot:run
    } else {
        Write-Host "[DOWNLOAD] Mengunduh Apache Maven 3.9.9 portabel ke folder backend..." -ForegroundColor Cyan
        New-Item -ItemType Directory -Force -Path $toolsDir | Out-Null
        $zipPath = Join-Path $toolsDir "maven.zip"
        $url = "https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.9/apache-maven-3.9.9-bin.zip"
        
        Invoke-WebRequest -Uri $url -OutFile $zipPath -UseBasicParsing
        Write-Host "[EXTRACT] Mengekstrak Maven..." -ForegroundColor Cyan
        Expand-Archive -Path $zipPath -DestinationPath $toolsDir -Force
        Remove-Item $zipPath -Force

        Write-Host "[RUN] Menjalankan Spring Boot dengan Maven portabel..." -ForegroundColor Green
        & $localMvn spring-boot:run
    }
}
