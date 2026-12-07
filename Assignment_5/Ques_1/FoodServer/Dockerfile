FROM node

WORKDIR /app

COPY . .

RUN npm install

ENV DB_HOST=food-db-c
ENV DB_USER=root
ENV DB_PASSWORD=manager
ENV DB_NAME=store

ENTRYPOINT [ "node", "server.js" ]

