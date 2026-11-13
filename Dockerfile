# The Zome website: Next.js builds plain static pages, nginx serves them.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# content/ already holds the legal texts (tools/sync-legal.mjs keeps them as committed
# when the zome repo isn't beside this one, as on Fly's builder).
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
