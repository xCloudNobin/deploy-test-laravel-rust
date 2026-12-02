# Laravel for Rust todo app (xCloud deploy test)

A minimal todo app on [Laravel for Rust](https://laravel.com/rust) (`laravel-rust` 0.1, Axum + Inertia/React), used as a deploy test target for xCloud. It is the stock `laravel/rust` skeleton with a `todos` table, model, handlers, routes and an Inertia page, switched to MySQL.

## Run

Needs Rust 1.99+ and Node 22.

```bash
cp .env.example .env            # set APP_URL and DATABASE_URL
npm ci && npm run build         # assets to public/build
cargo build --release           # binary: target/release/todo
./target/release/todo migrate --force
SERVER_HOST=127.0.0.1 SERVER_PORT=3100 ./target/release/todo
```

The app only answers requests for the `APP_URL` host. Health check: `/up`.

## On xCloud today

There is no first-party Rust site type yet. Git deploy detects this repo as a static Vite site, which does not work. The workaround that ran on a lab server: a Node.js site, the bundle (binary, `public/`, `.env`) copied in, and the start command set to `SERVER_HOST=127.0.0.1 SERVER_PORT=$PORT ./todo`. See `apps/laravel-rust.md` in xCloudNobin/app-compatibility.

## Files added to the skeleton

- `src/models/todo.rs`, `src/models/mod.rs`
- `src/http/handlers/todos.rs`, `src/http/handlers/mod.rs`
- `src/routes/web.rs`, `src/config/database.rs`
- `database/migrations/2026_12_01_000000_create_todos_table.rs`
- `resources/js/pages/Todos.tsx`

The original skeleton README is in `README.skeleton.md`. Laravel for Rust is MIT licensed (`LICENSE.md`).
