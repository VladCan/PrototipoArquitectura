#!/bin/bash
set -e

TFSTATE_FILE="terraform/terraform.tfstate"

extract_tf_output() {
  local key="$1"
  jq -r ".outputs[\"$key\"].value" "$TFSTATE_FILE"
}

echo "📦 Leyendo valores desde $TFSTATE_FILE..."
SSH_KEY=$(extract_tf_output ssh_private_key)
DB_HOST=$(extract_tf_output db_endpoint | cut -d ':' -f1)
S3_BUCKET=$(extract_tf_output s3_bucket_name)

DEFAULT_IP="34.206.69.5"
read -p "❓ ¿Quieres usar una IP diferente a la predeterminada ($DEFAULT_IP)? [y/N]: " usar_otra_ip
if [[ "$usar_otra_ip" =~ ^[Yy]$ ]]; then
  read -p "🌐 Ingresa la nueva IP pública de la instancia EC2: " INSTANCE_IP
else
  INSTANCE_IP="$DEFAULT_IP"
fi

if [[ -z "$AWS_ACCESS_KEY_ID" || -z "$AWS_SECRET_ACCESS_KEY" || -z "$AWS_SESSION_TOKEN" ]]; then
  echo "❌ Las variables AWS_* no están exportadas. Por favor ejecuta primero tu script de exportación de credenciales temporales."
  exit 1
fi

if [[ -f terraform-deployer.pem ]]; then
  echo "🧹 Eliminando archivo terraform-deployer.pem anterior..."
  rm -f terraform-deployer.pem
fi

echo "🔐 Generando archivo terraform-deployer.pem..."
echo "$SSH_KEY" > terraform-deployer.pem
chmod 400 terraform-deployer.pem

echo "🛠️ Preparando backend/.env..."
cp backend/.env.prod envs_temp_backend.env
sed -i "s|^DB_HOST=.*|DB_HOST=$DB_HOST|" envs_temp_backend.env
sed -i "s|^AWS_BUCKET_NAME=.*|AWS_BUCKET_NAME=$S3_BUCKET|" envs_temp_backend.env
sed -i "s|^AWS_ACCESS_KEY=.*|AWS_ACCESS_KEY='$AWS_ACCESS_KEY_ID'|" envs_temp_backend.env
sed -i "s|^AWS_SECRET_ACCESS_KEY=.*|AWS_SECRET_ACCESS_KEY='$AWS_SECRET_ACCESS_KEY'|" envs_temp_backend.env
sed -i "s|^AWS_SESSION_TOKEN=.*|AWS_SESSION_TOKEN='$AWS_SESSION_TOKEN'|" envs_temp_backend.env

echo "📤 Subiendo archivos a $INSTANCE_IP..."
scp -i terraform-deployer.pem frontend/.env.prod ubuntu@$INSTANCE_IP:/home/ubuntu/frontend.env
scp -i terraform-deployer.pem envs_temp_backend.env ubuntu@$INSTANCE_IP:/home/ubuntu/backend.env
scp -i terraform-deployer.pem ../ingesoftkey ubuntu@$INSTANCE_IP:/home/ubuntu/id_deploy_git
scp -i terraform-deployer.pem -r upload ubuntu@$INSTANCE_IP:/home/ubuntu/

echo "🚀 Ejecutando configuración remota en EC2..."
ssh -i terraform-deployer.pem ubuntu@$INSTANCE_IP << EOF
set -e

echo "🔐 Configurando acceso SSH a GitHub..."
mkdir -p ~/.ssh
chmod 700 ~/.ssh
mv /home/ubuntu/id_deploy_git ~/.ssh/id_deploy_git
chmod 600 ~/.ssh/id_deploy_git

cat << CONFIG > ~/.ssh/config
Host github.com
  IdentityFile ~/.ssh/id_deploy_git
  StrictHostKeyChecking no
CONFIG

echo "🐙 Clonando repositorio privado..."
if [ ! -d "PrototipoArquitectura/.git" ]; then
  git clone git@github.com:VladCan/PrototipoArquitectura.git
else
  echo "⚠️ Ya existe el repositorio. No se volverá a clonar."
fi

echo "📁 Moviendo archivos .env a sus ubicaciones correctas..."
mv ~/frontend.env ~/PrototipoArquitectura/frontend/.env
mv ~/backend.env ~/PrototipoArquitectura/backend/.env

echo "🚀 Ejecutando script seeEC2.sh dentro del repositorio..."
cd ~/PrototipoArquitectura
chmod +x seeEC2.sh
./seeEC2.sh

echo "📦 Instalando Docker y Docker Compose v2..."
sudo apt-get remove -y docker docker-engine docker.io containerd runc || true
sudo apt-get update -y
sudo apt-get install -y ca-certificates curl gnupg lsb-release unzip git

# Añadir la clave GPG oficial de Docker
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | \
  sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# Agregar el repositorio Docker para Ubuntu 24.04 (noble)
echo \
  "deb [arch=\$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
  https://download.docker.com/linux/ubuntu noble stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Instalar Docker Engine y Compose plugin
sudo apt-get update -y
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Iniciar y habilitar Docker
sudo systemctl enable docker
sudo systemctl start docker
sudo usermod -aG docker ubuntu

# Verificar instalación de Docker y Compose
docker --version
docker compose version

echo "✅ EC2 completamente configurada."
EOF

echo "🎉 seed.sh finalizado con éxito."
