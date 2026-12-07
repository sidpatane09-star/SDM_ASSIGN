FROM node

WORKDIR /app

COPY . .

RUN npm install

ENV DB_HOST=food-db
ENV DB_USER=root
ENV DB_PASSWORD=manager
ENV DB_NAME=foodordering_db

ENTRYPOINT [ "node", "server.js" ]

