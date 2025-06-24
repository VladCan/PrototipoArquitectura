### Etapa 1: Build con Bun
FROM oven/bun:1 AS builder
WORKDIR /app

# Solo copiar archivos de dependencias para aprovechar la caché
COPY ./frontend/package.json ./frontend/bun.lockb ./

# Instalar dependencias
RUN bun install

# Ahora copiar el resto del código fuente
COPY ./frontend ./

# Compilar el proyecto
RUN bun vite build

### Etapa 2: Imagen final con Caddy
FROM caddy:2-alpine

# Copiar solo la carpeta compilada al directorio de Caddy
COPY --from=builder /app/dist /usr/share/caddy
