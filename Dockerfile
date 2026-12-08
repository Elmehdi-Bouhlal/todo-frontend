FROM node:24-slim AS build

WORKDIR /app

ARG BACKEND_API

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

COPY . .

RUN test -n "$BACKEND_API" && \
    yarn build --configuration production \
    --define "BACKEND_API='$BACKEND_API'"

FROM nginx:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist/PROJECT_NAME/browser/ /usr/share/nginx/html/

EXPOSE 80