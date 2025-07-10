#!/bin/sh

echo "🚀 Iniciando despliegue a producción"

# Variables locales
FRONT_DIR="./frontend"
ENV_PROD="$FRONT_DIR/.env.prod"
ENV_TEMP="$FRONT_DIR/.env"
ENV_BACKUP="$FRONT_DIR/.env.backup"

# Variables remotas
PEM_PATH="./terraform-deployer.pem"
REMOTE_USER="ubuntu"
REMOTE_HOST="34.206.69.5"

# Verifica que .env.production exista
if [ ! -f "$ENV_PROD" ]; then
  echo "❌ Error: No se encontró $ENV_PROD"
  exit 1
fi

# Si existe un .env original, hacer respaldo
if [ -f "$ENV_TEMP" ]; then
  echo "📝 Guardando .env original en .env.backup..."
  cp "$ENV_TEMP" "$ENV_BACKUP"
fi

# Copiar .env.production a .env (temporalmente)
cp "$ENV_PROD" "$ENV_TEMP"

# Moverse al directorio del frontend
cd "$FRONT_DIR" || exit

# Ejecutar el build
echo "📦 Instalando dependencias con Bun..."
bun install
if [ $? -ne 0 ]; then
  echo "❌ Error al instalar dependencias con Bun"
  exit 1
fi
echo "🏗️ Construyendo el proyecto con Bun + Vite..."
bun vite build

# Volver al directorio raíz
cd ..

# Restaurar el .env original si existía
if [ -f "$ENV_BACKUP" ]; then
  echo "♻️ Restaurando .env original..."
  mv "$ENV_BACKUP" "$ENV_TEMP"
else
  echo "🧹 Eliminando .env temporal..."
  rm "$ENV_TEMP"
fi

# Crear carpeta 'dist' en el servidor remoto
echo "📁 Subiendo la carpeta 'dist' al servidor remoto"
scp -i "$PEM_PATH" -r "$FRONT_DIR/dist" "$REMOTE_USER@$REMOTE_HOST:/home/ubuntu/PrototipoArquitectura/frontend" \
  && echo "✅ Despliegue exitoso" \
  || echo "❌ Error al subir los archivos al servidor (revise si el servidor está prendido)"


# Ejecutar el script de despliegue en el servidor remoto
echo "🚀 Ejecutando script de despliegue en el servidor remoto..."
ssh -t -i "$PEM_PATH" "$REMOTE_USER@$REMOTE_HOST" 'bash ~/PrototipoArquitectura/deploy.sh'
