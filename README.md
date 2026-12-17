# CoSpace - Backend

API for CoSpace, a web app for listing coworking spaces in different cities. Built with AdonisJS, TypeScript, Lucid, and PostgreSQL.

## Requirements

- Node.js 24 or newer
- npm
- Docker with the Docker Compose plugin

## Installation

Run the commands below from the `backend` directory.

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env` before starting the project. The example file contains placeholders, not working values.

| Variable | Example value | Description |
| --- | --- | --- |
| `TZ` | `UTC` | Timezone used by the app |
| `PORT` | `3333` | Port the API listens on |
| `HOST` | `localhost` | Host the API listens on |
| `LOG_LEVEL` | `info` | Log level |
| `APP_KEY` | generated | Key used to sign and encrypt data |
| `NODE_ENV` | `development` | App environment |
| `DB_HOST` | `127.0.0.1` | Database host, from the machine running the API |
| `DB_PORT` | `5433` | Host port mapped to PostgreSQL's `5432` port inside the container |
| `DB_USER` | `username` | PostgreSQL user created by the container |
| `DB_PASSWORD` | your password | PostgreSQL password created by the container |
| `DB_DATABASE` | `adonisdb` | Main database created by the container |

Generate an application key after filling in `.env`:

```bash
node ace generate:key
```

Start PostgreSQL, run the migrations, optionally seed demo data, and start the development server:

```bash
docker compose up -d
node ace migration:run
node ace db:seed
npm run dev
```

`node ace db:seed` is optional. It inserts the base roles, an admin account, cities, tags, and coworking spaces for local development.

The API runs at `http://localhost:3333` with the values shown above.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Compile the app and copy the production files into `build/` |
| `npm start` | Run the compiled server with `node bin/server.js` |
| `npm test` | Run the test suite with Japa |
| `npm test -- --watch` | Run tests in watch mode |
| `npm run lint` | Check files with ESLint |
| `npm run typecheck` | Check TypeScript types with `tsc --noEmit` |
| `npm run format` | Format files with Prettier |

`npm start` runs `node bin/server.js`, which is generated inside `build/` by `npm run build`. To run the production build, build the app, install production dependencies in `build/`, copy `.env` there, and start it from that folder:

```bash
npm run build
cd build
npm install --omit=dev
cp ../.env .env
npm start
```

## PostgreSQL container

There is no custom Dockerfile. The database container is created from `docker-compose.yml`, which defines one service named `db` based on the official `postgres:latest` image.

Docker Compose reads the variables in `backend/.env` and uses them as follows:

| Compose setting | Source | Result |
| --- | --- | --- |
| `image` | `postgres:latest` | Image pulled from Docker Hub |
| `ports` | `${DB_PORT}:5432` | Exposes PostgreSQL on the host port from `.env` |
| `POSTGRES_USER` | `${DB_USER}` | Creates the database user |
| `POSTGRES_PASSWORD` | `${DB_PASSWORD}` | Sets the user's password |
| `POSTGRES_DB` | `${DB_DATABASE}` | Creates the main database |
| `volumes` | `../db-data/:/var/lib/postgresql/data/` | Stores database files in `CoSpace-app/db-data/` |

Running `docker compose up -d` pulls the image, creates the container, creates the user and database on first start, and publishes the port. The three `POSTGRES_*` values are only used when the data folder is empty. Changing them later does not rename or create databases in an existing data folder.

Useful Docker commands, run from `backend`:

```bash
docker compose up -d
docker compose ps
docker compose logs -f db
docker compose stop
docker compose down
docker compose exec db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

`docker compose down` stops and removes the container and network, but keeps the data in `db-data/`. Running `docker compose up -d` again reuses that data. Deleting `CoSpace-app/db-data/` removes all databases.

The data folder is a bind mount, not a named Docker volume. Docker creates `db-data/` automatically, next to `backend/`, and it is not meant to be edited by hand. On Linux it is usually owned by the PostgreSQL user inside the container, so the host account may not be able to read it. Use the `docker compose exec db` command above to inspect the database.

## Test database

Tests use a separate PostgreSQL database so they do not touch development data. Create `.env.test` in `backend/` with:

```dotenv
DB_DATABASE=adonisdb_test
```

`.env.test` is ignored by Git, so every new clone needs to create it. Only `DB_DATABASE` is defined there. The other settings, such as host, port, user, and password, come from `.env`.

The test runner sets `NODE_ENV=test`, and AdonisJS loads `.env.test` before `.env` in that environment. Running `npm test` therefore uses `adonisdb_test` automatically. There is no need to change `DB_DATABASE` in `.env` to run tests.

Create the test database once after starting PostgreSQL:

```bash
docker compose exec db sh -c 'createdb -U "$POSTGRES_USER" adonisdb_test'
```

If the command reports that the database already exists, skip it. The name in `.env.test` and the name passed to `createdb` must match.

Tests do not create the database or run migrations. Apply migrations to the test database before running tests, and again whenever migrations change:

```bash
NODE_ENV=test node ace migration:run
npm test
```

Prefixing a command with `NODE_ENV=test` makes AdonisJS use the test database for that command only. For example, `NODE_ENV=test node ace migration:status` shows the migration state of `adonisdb_test`.

Do not seed the test database. Test helpers and factories create the roles and records they need, and the functional tests roll their changes back after each test.
