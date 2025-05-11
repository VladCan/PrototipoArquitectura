FROM mysql:latest

# Instalar gettext para usar envsubst
RUN microdnf install -y gettext && microdnf clean all
# Copiar el init script de plantilla y el entrypoint
COPY init.sql.template /docker-entrypoint-initdb.d/init.sql.template
COPY entrypoint.sh /entrypoint.sh
COPY .env /etc/mysql/conf.d/variables.cnf
COPY .env /etc/mysql/conf.d/.env
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]
CMD ["mysqld"]
