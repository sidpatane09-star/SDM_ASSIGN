FROM nginx
COPY dist /usr/share/nginx/html/

RUN echo ' \
server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        try_files $uri /index.html; \
    } \
    location /api/ { \
        proxy_pass http://food-be-c:4001/; \
    } \
} \
' > /etc/nginx/conf.d/default.conf
