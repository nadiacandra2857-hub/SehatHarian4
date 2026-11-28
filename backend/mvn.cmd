@echo off
set "CURRENT_DIR=%~dp0"
if "%JAVA_HOME%"=="" (
    if exist "C:\Program Files\Java\jdk-26.0.2.1" set "JAVA_HOME=C:\Program Files\Java\jdk-26.0.2.1"
)
set "MAVEN_BASEDIR=%CURRENT_DIR:~0,-1%"
set "MAVEN_CMD=%CURRENT_DIR%.tools\apache-maven-3.9.9\bin\mvn.cmd"

if exist "%MAVEN_CMD%" (
    call "%MAVEN_CMD%" %*
) else (
    echo [ERROR] Maven not found in .tools directory.
    pause
)
