# Stage 1: build the static site
FROM node:24-alpine AS build
# git lets npm fetch dependencies installed from GitHub (e.g. @gxorge/gweb)
RUN apk add --no-cache git
WORKDIR /app
COPY . .
RUN npm ci && npm run build

# Stage 2: serve the built files with nginx
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
