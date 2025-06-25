#!/bin/bash

echo "📦 Verificando estado del repositorio Git..."

cd "$(dirname "$0")" || exit 1

# Verifica estado del repositorio
git fetch origin main
status=$(git status -uno)

if [[ "$status" == *"Your branch is up to date"* || "$status" == *"Your branch is ahead of"* ]]; then
  echo "✅ Repositorio al día o adelantado respecto a origin/main."
else
  echo "❌ El repositorio no está sincronizado con 'origin/main'."
  echo "👉 Ejecuta 'git pull' manualmente y resuelve los conflictos si es necesario."
  exit 1
fi

echo "✅ Repositorio al día con origin/main."

# Solicitar input de variables AWS
echo "🔐 Ingresa las variables AWS (sin comillas):"
read -r -p "AWS_ACCESS_KEY: " access
read -r -p "AWS_SECRET_ACCESS_KEY: " secret
read -r -p "AWS_SESSION_TOKEN: " token

# Actualizar .env del backend
env_path="./backend/.env"
if [ ! -f "$env_path" ]; then
  echo "❌ No se encontró el archivo .env en backend."
  exit 1
fi

echo "✍️ Actualizando variables en $env_path..."
sed -i "s|^AWS_ACCESS_KEY=.*|AWS_ACCESS_KEY='$access'|" "$env_path"
sed -i "s|^AWS_SECRET_ACCESS_KEY=.*|AWS_SECRET_ACCESS_KEY='$secret'|" "$env_path"
sed -i "s|^AWS_SESSION_TOKEN=.*|AWS_SESSION_TOKEN='$token'|" "$env_path"
echo "✅ Variables AWS actualizadas correctamente."

# Apagar contenedores si están corriendo
echo "🧱 Verificando contenedores Docker en ejecución..."
if [ "$(docker ps -q)" ]; then
  echo "🛑 Contenedores en ejecución detectados. Apagándolos..."
  sudo docker compose down && echo "✅ Contenedores detenidos."
else
  echo "✅ No hay contenedores en ejecución."
fi

# Verificar puerto 80
echo "🔍 Verificando si el puerto 80 está en uso..."
pids=$(sudo lsof -ti :80)
if [ -n "$pids" ]; then
  echo "⚠️ Puerto 80 ocupado por PID(s): $pids. Terminando procesos..."
  for pid in $pids; do
    sudo kill -9 "$pid" && echo "✅ Proceso $pid detenido."
  done
else
  echo "✅ Puerto 80 está libre."
fi

# Desplegar con Docker
echo "🚀 Ejecutando docker compose up -d --build..."
sudo docker compose up -d --build \
  && echo "✅ Despliegue exitoso." \
  || echo "❌ Falló el despliegue con Docker."
