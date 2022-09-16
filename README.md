# Dolphyn Monorepo

Welcome to the Dolphyn Monorepo.

This repo hosts our code for frontend and backend. Trying to keep things simple but effective.

We have these main folders

- ui (for frontend)
- api (for backend)
- infra (for infrastructure config)
- helm (helm charts)

## For new users

Welcome! You will need to add these files to get started - these are env/config files and have been gitignored.

- .env
- .npmrc
- ui/.env
- ui/.env.development
- ui/.npmrc

Please contact Omkar Deshmukh for access to these files.

## How to run

Run this command from the root of the Monorepo

```(sh)
./fin up
```

This will start both the frontend and the backend servers.

Frontend is at http://localhost:8080

Backend is at http://localhost:3000

No local installation required. We use docker compose to make the magic happen.
