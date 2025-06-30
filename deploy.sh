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

# Confirmar si se desea actualizar las variables AWS
read -r -p "🔄 ¿Deseas actualizar las variables AWS en backend/.env? (Y/N): " actualizar
actualizar=$(echo "$actualizar" | tr '[:upper:]' '[:lower:]') # convierte a minúscula

if [[ "$actualizar" == "y" ]]; then
  echo "🔐 Ingresa las variables AWS (sin comillas):"
  read -r -p "AWS_ACCESS_KEY: " access
  read -r -p "AWS_SECRET_ACCESS_KEY: " secret
  read -r -p "AWS_SESSION_TOKEN: " token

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
else
  echo "ℹ️ Variables AWS no modificadas."
fi

# Sobrescribir docker-compose.yml
echo "📝 Copiando docker-compose.yml.prod sobre docker-compose.yml..."
cp docker-compose.yml.prod docker-compose.yml && echo "✅ docker-compose.yml actualizado." || echo "❌ Error al copiar docker-compose.yml.prod."

# Sobrescribir file_routes.ts
echo "📝 Copiando file_routes.copy.ts sobre file_routes.ts..."
cp backend/src/modules/files/infrastructure/routes/file_routes.copy.ts backend/src/modules/files/infrastructure/routes/file_routes.ts && echo "✅ file_routes.ts actualizado." || echo "❌ Error al copiar file_routes.copy.ts."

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
if sudo docker compose up -d --build; then
  echo "✅ Despliegue exitoso."
else
  echo "❌ Falló el despliegue con Docker."
fi
