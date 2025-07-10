#!/bin/bash
set -e

echo "🔍 Leyendo variables del backend .env..."
source ~/PrototipoArquitectura/backend/.env

echo "🔐 Configurando ~/.aws/credentials..."
mkdir -p ~/.aws

cat <<EOF > ~/.aws/credentials
[default]
aws_access_key_id = $AWS_ACCESS_KEY
aws_secret_access_key = $AWS_SECRET_ACCESS_KEY
aws_session_token = $AWS_SESSION_TOKEN
EOF

chmod 600 ~/.aws/credentials

echo "☁️ Instalando unzip, curl y AWS CLI..."
sudo apt-get update -y
sudo apt-get install -y unzip curl

curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip -q awscliv2.zip
sudo ./aws/install  --update

echo "📤 Subiendo archivos de 'upload/' a S3 (bucket: club-bedrock-general-assets)..."
aws s3 cp /home/ubuntu/upload/ s3://club-bedrock-general-assets/ --recursive

echo "📂 Listando contenido del bucket:"
aws s3 ls s3://club-bedrock-general-assets/ --recursive --human-readable --summarize
