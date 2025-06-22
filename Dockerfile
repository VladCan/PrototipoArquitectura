# Imagen base ligera con bun
FROM oven/bun:1

# Directorio de trabajo
WORKDIR /app

# Copia la carpeta dist ya construida (de tu EC2)
COPY ./frontend/dist ./dist

# Instala serve para servir archivos estáticos (solo la primera vez)
RUN bun add serve

# Expone el puerto donde se servirá el frontend
EXPOSE 5173

# Comando para servir la carpeta dist estática en el puerto 5173
CMD ["serve", "-l", "5173", "-s", "./dist"]
