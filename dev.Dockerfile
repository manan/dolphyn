FROM node:14.17-alpine
LABEL maintainer="me@argv.io"

ENV PORT=3000

# Add dependencies
RUN apk update && apk add --no-cache \
    bash \
    git

# Add build deps for native libraries
RUN apk --no-cache add --virtual \
    native-deps \
    g++ \
    gcc \
    libgcc \
    libstdc++ \
    linux-headers \
    make python && npm install --quiet node-gyp -g


# Set working directory
WORKDIR /code/app

# Copy package.json
COPY package.json .
COPY yarn.lock .
COPY api/package.json ./api/

# Install dependencies
RUN yarn install

# Copy all source files
COPY ./api ./api
COPY tsconfig.json .
COPY wait.sh .

# Run process as docker user
RUN ln -s /usr/local/bin/node /usr/sbin/node
RUN addgroup -S dockergroup && adduser -S docker -G dockergroup
RUN chown -R docker: /code/app
USER docker

# Port
EXPOSE 3000

# Start Application
ENV NODE_ENV=development
CMD ["npx", "tsc-watch", "--onSuccess", "\"node ./out/api/main.js\""]
