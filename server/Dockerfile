FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --production || true
COPY . .
EXPOSE 5000
CMD ["node","src/index.js"]
