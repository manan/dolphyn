FROM node:18.7 as build-stage
WORKDIR /app
COPY package*.json ./

ARG NPM_TOKEN

RUN npm config set "@tiptap-pro:registry" https://registry.tiptap.dev/
RUN npm config set "//registry.tiptap.dev/:_authToken" $NPM_TOKEN

COPY .npmrc ./

RUN yarn install

RUN rm ./.npmrc
COPY . .
CMD ["yarn", "run", "dev"]
