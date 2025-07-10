#!/bin/bash

# Verificar que estás en la rama main
current_branch=$(git rev-parse --abbrev-ref HEAD)
if [ "$current_branch" != "main" ]; then
  echo "❌ Debes estar en la rama 'main' para desplegar. Rama actual: $current_branch"
  exit 1
fi

echo "✅ En rama main, continuando con el despliegue..."

# Navegar a la carpeta frontend
cd frontend || { echo "❌ No se pudo entrar a la carpeta frontend"; exit 1; }

# Reemplazar .env con el contenido de .env.prod
cp .env.prod .env
echo "✅ Archivo .env sobrescrito con contenido de .env.prod"

# Instalar dependencias con Bun
echo "📦 Ejecutando 'bun install'..."
bun install || { echo "❌ Falló la instalación de dependencias con Bun"; exit 1; }

# Construir el proyecto con Bun + Vite
echo "🏗️ Ejecutando 'bun vite build'..."
bun vite build || { echo "❌ Falló la construcción con Bun"; exit 1; }

# Volver a la raíz del proyecto
cd ..

# Subir la carpeta dist a la instancia EC2
echo "🚀 Subiendo 'frontend/dist' a la instancia EC2..."
scp -i ./terraform-deployer.pem -r ./frontend/dist ubuntu@34.206.69.5:/home/ubuntu/PrototipoArquitectura/frontend/ \
  && echo "✅ Despliegue exitoso" \
  || echo "❌ Error al subir los archivos al servidor (revise si el servidor está prendido)"

