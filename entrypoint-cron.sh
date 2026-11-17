#!/bin/sh
# Sobe o supercronic (crons do app, arquivo /app/crontab) em segundo plano e o app em primeiro plano.
set -e
if [ -f /app/crontab ] && [ -x /usr/local/bin/supercronic ]; then
  /usr/local/bin/supercronic -quiet /app/crontab &
fi
exec node app.js
