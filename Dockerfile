FROM node:18-alpine
WORKDIR /app
COPY server.js .
# Definimos puerto por variable de entorno o defecto 5000
ENV PORT=5000
EXPOSE 5000
CMD ["node", "server.js"]