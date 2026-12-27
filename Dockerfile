# Static site (no build step) served by nginx. Komodo clones the repo and builds this on main-public.
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
WORKDIR /usr/share/nginx/html
COPY index.html manifest.webmanifest *.js ./
COPY icons/ icons/
COPY art/ art/
COPY scenes/ scenes/
COPY audio/ audio/
EXPOSE 80
