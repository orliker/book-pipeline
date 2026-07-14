@echo off
setlocal
cd /d "%~dp0"
set PYTHONIOENCODING=utf-8

echo ===== [1/4] Ajuste de cortes (fit.js) =====
node fit.js || exit /b 1

echo ===== [2/4] Render final PDF =====
node render.js --pdf El_Creador_Arco_I_Premium_raw.pdf || exit /b 1

echo ===== [3/4] Metadatos =====
python meta.py El_Creador_Arco_I_Premium_raw.pdf El_Creador_Arco_I_Edicion_Premium.pdf || exit /b 1

echo ===== [4/4] QA de integridad =====
python qa2.py El_Creador_Arco_I_Edicion_Premium.pdf

echo LISTO.
