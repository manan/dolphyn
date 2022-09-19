FROM node:18.7 as build-stage
WORKDIR /app
COPY package*.json ./

COPY .npmrc ./
RUN yarn install
RUN rm ./.npmrc
COPY . .

CMD ["yarn", "run", "dev"]
