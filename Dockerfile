FROM node:20-alpine

WORKDIR /app

ENV CHOKIDAR_USEPOLLING=true

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5500

CMD ["sh", "-c", "npx tsc --watch --preserveWatchOutput --watchFile fixedPollingInterval --watchDirectory fixedPollingInterval & npx live-server --port=5500 --host=0.0.0.0"]