# Backend API

Modular monolith Express.js API with MongoDB.

## Setup

```bash
npm install
cp .env.example .env   # fill in MONGODB_URI and MONGODB_DB_NAME
npm run dev
```

## Structure

```
src/
├── app.js                    # Express app composition
├── index.js                  # Entry point + bootstrap
├── config/
│   ├── env.js                # Env variable loader
│   └── database.js           # Mongo connection lifecycle
├── middlewares/
│   ├── errorHandler.js
│   └── notFound.js
├── modules/                  # Feature modules (modular monolith)
│   ├── health/
│   │   └── health.routes.js
│   └── user/
│       ├── user.model.js
│       ├── user.service.js
│       ├── user.controller.js
│       └── user.routes.js
├── routes/
│   └── index.js              # Root router – mounts modules
└── utils/
    ├── ApiError.js
    ├── asyncHandler.js
    └── logger.js
```

Each module owns its model, service, controller, and routes. Add new
modules under `src/modules/<name>/` and mount them in `src/routes/index.js`.

## Endpoints

- `GET  /api/v1/health`
- `GET  /api/v1/users`
- `POST /api/v1/users`
- `GET  /api/v1/users/:id`
- `PATCH /api/v1/users/:id`
- `DELETE /api/v1/users/:id`
