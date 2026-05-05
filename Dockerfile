FROM node:22-alpine

WORKDIR /app

COPY ./package.json ./package.json
COPY ./package-lock.json ./package-lock.json

RUN npm install

COPY . .

ENV DATABASE_URL=postgresql://postgres:shine@postgres_db:5432/Week27


RUN npx prisma generate
RUN npm run build

CMD [ "npm" , "run" , "start" ]