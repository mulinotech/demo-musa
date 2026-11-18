#!/bin/sh
# Sobe o app e, SOMENTE com CRONS_ATIVOS=1, os agendamentos do /app/crontab (supercronic).
# Antes da virada a variavel fica ausente: os crons nao rodam (regua/lembretes apontam para producao).
# Na virada: definir CRONS_ATIVOS=1 no Coolify e reiniciar o app; conferir "[crons] ativos" no log.
node app.js &
APP=$!
trap 'kill -TERM $APP 2>/dev/null' TERM INT
if [ "$CRONS_ATIVOS" = "1" ] && [ -f /app/crontab ] && [ -x /usr/local/bin/supercronic ]; then
  /usr/local/bin/supercronic /app/crontab &
  echo "[crons] ativos (supercronic pid $!)"
else
  echo "[crons] desativados (CRONS_ATIVOS!=1) - ligar na virada"
fi
wait $APP
