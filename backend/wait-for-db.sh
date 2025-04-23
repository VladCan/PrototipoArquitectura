#!/bin/bash

echo "Esperando a que la base de datos esté lista en $1:$2..."
until nc -z "$1" "$2"; do
  echo "Esperando a que la base de datos esté disponible en $1:$2..."
  sleep 2
done

echo "✅ Base de datos lista"

# LOG de prueba
echo "🚀 Ejecutando: bun drizzle-kit push"
bun drizzle-kit push

echo "✅ Migraciones completadas"

echo "🔧 Ejecutando comando del backend: ${@:3}"
exec "${@:3}"
