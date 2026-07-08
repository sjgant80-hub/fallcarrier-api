FROM node:20-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY src ./src
ENV PORT=4319
EXPOSE 4319
CMD ["node", "src/index.js"]
