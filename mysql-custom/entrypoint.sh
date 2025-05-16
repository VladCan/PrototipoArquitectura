#!/bin/sh

echo "[Entrypoint Custom] Ajustando permisos en /var/lib/mysql"
chown -R mysql:mysql /var/lib/mysql

export $(cat /etc/mysql/conf.d/.env | xargs)

# Verificar si la base de datos ya fue inicializada
if [ ! -d "/var/lib/mysql/mysql" ]; then
  echo "[Entrypoint Custom] Primera inicialización detectada"
  echo "[Entrypoint Custom] Sustituyendo variables en init.sql.template"
  envsubst < /docker-entrypoint-initdb.d/init.sql.template > /docker-entrypoint-initdb.d/init.sql
else
  echo "[Entrypoint Custom] Base de datos ya inicializada, omitiendo init.sql"
  rm -f /docker-entrypoint-initdb.d/init.sql  # Evita que se ejecute de nuevo
fi

exec /usr/local/bin/docker-entrypoint.sh "$@"