# Phase 1.3C: Environment Setup & E2E Testing Plan

To actually connect and test the Login flow between the Frontend and Backend, we need to initialize the Node.js environments and spin up our databases. Since we currently only have the raw generated source code files, here is the step-by-step plan to make the project fully runnable.

## 1. Local Infrastructure (Docker)
To run the backend, we require PostgreSQL and Redis.
- I will create a `docker-compose.yml` at the root of the project to instantly spin up local instances of PostgreSQL and Redis.
- *Requirement:* You will need Docker running on your machine.

## 2. Backend Initialization
- Create the fundamental `package.json`, `tsconfig.json`, and `nest-cli.json` files in the `backend/` directory.
- Run `npm install` for all NestJS, Prisma, Argon2, and Redis dependencies.
- Create a local `.env` file with the Database connection string.
- Run `npx prisma db push` to generate the Client and create the tables in PostgreSQL.
- Start the NestJS server natively on `http://localhost:3000`.

## 3. Frontend Initialization
- Create the required `package.json`, `app.json`, and `tsconfig.json` files in the `frontend-mobile/` directory.
- Run `npm install` for Expo, React Native, NativeWind, Redux, Zod, and TanStack dependencies.
- Create a `.env` file pointing `EXPO_PUBLIC_API_URL` to `http://localhost:3000`.
- Start the Expo development server with Web support enabled (`npx expo start -w`).

## 4. End-to-End Test Execution
Once both servers are running, I will use my automated Browser Subagent to perform the test:
1. Open the Expo Web app (`http://localhost:8081`).
2. Type a test phone number into the Login Screen and click "Send OTP".
3. Verify the NestJS Backend OTP API processes the request.
4. Enter the generated OTP into the verification screen.
5. Verify successful session storage and automated routing to the Patient Dashboard `/(main)`.

## Open Questions & Review
> [!IMPORTANT]
> **Prerequisites Check:** 
> 1. Do you have **Docker** and **Node.js** installed on your Windows machine? 
> 2. Are you comfortable with me running `npm install` in both directories, which might take a few minutes?
>
> If yes, please approve this plan and we will boot up the entire architecture and test the flow!
