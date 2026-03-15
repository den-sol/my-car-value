# My Car Value API

`my-car-value` is a backend API for estimating car prices from community-submitted listings.
Users can create accounts, sign in with session-based authentication, submit car reports, and request a price estimate based on similar approved reports in nearby locations.

## What The Project Is About

This project solves a practical problem: "How much is my car worth?"
Instead of relying on a static price list, the API uses submitted report data and computes an average price from relevant comparable cars.

The estimation query filters by:
- same `make` and `model`
- nearby coordinates (`lat` and `lng`)
- close production year
- approved reports only
- nearest mileage matches (top 3)

## Features

- User authentication with `signup`, `signin`, `signout`, and `current-user`
- Session-based auth using `cookie-session`
- Password hashing with salted `scrypt`
- Role-based authorization (`admin` users can approve reports)
- Create car reports with request validation
- Public price estimation endpoint based on report averages
- DTO serialization to control response payloads
- Global validation pipe with whitelist mode
- Unit and e2e test setup with Jest

## Main API Endpoints

- `POST /auth/signup` - register user
- `POST /auth/signin` - login user
- `POST /auth/signout` - logout user
- `GET /auth/current-user` - get authenticated user
- `GET /auth` - list users
- `GET /auth/:id` - get user by id
- `PATCH /auth/:id` - update user
- `DELETE /auth/:id` - delete user
- `POST /reports` - create report (authenticated)
- `GET /reports` - list reports (authenticated)
- `PATCH /reports/:id` - approve/unapprove report (admin only)
- `GET /reports/estimate` - get estimated price

## Technologies

- [NestJS](https://nestjs.com/) (TypeScript backend framework)
- [TypeORM](https://typeorm.io/) (ORM and query builder)
- [SQLite](https://www.sqlite.org/index.html) (development/test database)
- `class-validator` and `class-transformer` (validation and DTO transforms)
- `cookie-session` (session auth)
- Node.js `crypto` (`scrypt`) for password hashing
- Jest + Supertest (testing)
- ESLint + Prettier (linting and formatting)
- PNPM (package manager)

## Setup

```bash
pnpm install
```

## Environment

The app reads environment variables from `.env.<NODE_ENV>`.
At minimum, define:

```env
COOKIE_KEY=your_cookie_secret
```

## Running The App

```bash
# development
pnpm run start

# watch mode
pnpm run start:dev

# production build
pnpm run build
pnpm run start:prod
```

The server starts on port `3000`.

## Testing

```bash
pnpm run test
pnpm run test:e2e
pnpm run test:cov
```
