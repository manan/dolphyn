FROM node:18.7 as build-stage
WORKDIR /app
COPY package*.json ./

ARG NPM_TOKEN

RUN npm config set "@tiptap-pro:registry" "https://registry.tiptap.dev/"
RUN npm config set "//registry.tiptap.dev/:_authToken" $NPM_TOKEN

# COPY .npmrc ./

RUN yarn install

# RUN rm ./.npmrc

COPY ./ .
RUN yarn run build-only

RUN ls -lh /app/dist/*

FROM nginx as production-stage
RUN mkdir /app
COPY --from=build-stage /app/dist /app
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;" ]