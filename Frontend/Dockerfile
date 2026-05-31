FROM node:20-alpine

WORKDIR /app


COPY package*.json ./

RUN npm install --legacy-peer-deps

RUN npm list --depth=0

COPY . .

RUN ls -a \
    && ls -a node_modules

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
