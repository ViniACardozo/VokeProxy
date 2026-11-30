FROM node:22-slim

WORKDIR /app

COPY server.cjs ./
COPY package.json ./
COPY admin/ ./admin/
COPY public/ ./public/

ENV NODE_ENV=production

EXPOSE 8899

CMD ["node", "server.cjs"]
