# Bisame Test API

A Node.js RESTful API for user, vendor, and product management, built with Express, Mongoose, and JWT authentication.

## Features

- User registration and authentication (JWT)
- Vendor and vendor staff management
- Product CRUD operations
- Role-based permissions
- Request validation with Celebrate
- Centralized error handling
- Logging with Pino

## Getting Started

### Prerequisites

- Node.js >= 20
- MongoDB

### Installation

```sh
npm install
```

### create an env file with these secrets

```sh
PORT=
DB_URI=""
JWT_SECRET=""
```

### run this command to start the app locally

```sh
npm run dev
```
