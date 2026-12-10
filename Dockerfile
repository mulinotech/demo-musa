# Dra. Musa Estetica: Express + mysql2 em server/, front React/Vite em dist/. Entrada: app.js -> server/index.js.
# Crons internos (supercronic): lembretes */15 e pontos 03:20, via curl com .musa-cron.conf.
FROM node:22-bookworm-slim
RUN apt-get update -qq && apt-get install -y -qq curl ca-certificates tzdata >/dev/null && rm -rf /var/lib/apt/lists/* \
 && curl -fsSL -o /usr/local/bin/supercronic https://github.com/aptible/supercronic/releases/download/v0.2.33/supercronic-linux-amd64 \
 && chmod +x /usr/local/bin/supercronic
WORKDIR /app
ENV NODE_ENV=production TZ=America/Sao_Paulo TRUST_PROXY="loopback,uniquelocal"
COPY package*.json ./
# --include=dev: com NODE_ENV=production o npm pula vite/tailwind e o build do front nao roda.
RUN npm ci --include=dev --no-audit --no-fund
COPY . .
RUN npm run build
RUN npm prune --omit=dev --no-audit --no-fund && chmod +x /app/entrypoint-cron.sh
ENV PORT=3000
EXPOSE 3000
CMD ["/app/entrypoint-cron.sh"]
