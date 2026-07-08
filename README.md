# tector-ai-backend

NestJS + PostgreSQL (TypeORM) backend following a modular layered architecture
(Controller → Service → Repository), sliced by feature domain.

## Getting started

```bash
cp .env.example .env          # then set JWT_SECRET and DB_* values
npm install
npm run migrate:run           # apply migrations to the configured database
npm run seed                  # create the initial admin account (SEED_ADMIN_*)
npm run start:dev             # http://localhost:3000/v1
```

## Layout

```
src/
├── config/           # configuration.ts — env → typed config, read via ConfigService
├── common/           # constants, middlewares (auth, access-control), interceptors, utils, validators
├── accessControl/    # Casbin RBAC enforcer (model.conf + policy.csv)
├── auth/             # JWT register/login
├── user/             # base user domain (controller/service/dto/entities/interfaces)
├── migrations/       # TypeORM migrations
└── seeders/          # DI-based seeder (seed.ts + SeedModule + SeedService)
ormconfig.ts          # TypeORM CLI datasource (migrate:generate/run/revert)
```

Each feature domain owns `controller/`, `service/`, `dto/`, `entities/`, and
`interfaces/`. Add new domains (e.g. `project`, `employee`) by mirroring `user/`.

## Scripts

- `start:dev` / `start:prod` — run with reload / run compiled `dist`
- `migrate:generate -- src/migrations/<Name>` / `migrate:run` / `migrate:revert`
- `seed` — run the seeder (`SeedService`) in `src/seeders/`
- `lint` / `format` — ESLint (`.eslintrc.js`) / Prettier

## Auth & access control

`AuthMiddleware` verifies the Bearer JWT and attaches `req.user`;
`AccessControlMiddleware` maps the HTTP method to a Casbin action and checks the
user's role against the policy. Both apply to all routes except those in
`common/constants/public-paths.constant.ts`.
