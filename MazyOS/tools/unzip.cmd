@echo off
setlocal
set "ZIPFILE="
set "DEST="
:parse
if "%~1"=="" goto run
if "%~1"=="-d" (
  set "DEST=%~2"
  shift
  shift
  goto parse
)
if "%~1"=="-q" (
  shift
  goto parse
)
if "%~1"=="-o" (
  shift
  goto parse
)
if "%~1"=="-qo" (
  shift
  goto parse
)
if not defined ZIPFILE set "ZIPFILE=%~1"
shift
goto parse
:run
if not defined DEST set "DEST=."
powershell -NoProfile -ExecutionPolicy Bypass -Command "Expand-Archive -LiteralPath '%ZIPFILE%' -DestinationPath '%DEST%' -Force"
