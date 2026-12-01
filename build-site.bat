@echo off
set "PATH=C:\Users\dell\nodejs\node-v20.18.0-win-x64;%PATH%"
cd /d "C:\bond portfolio"
node node_modules\astro\bin\astro.mjs build
