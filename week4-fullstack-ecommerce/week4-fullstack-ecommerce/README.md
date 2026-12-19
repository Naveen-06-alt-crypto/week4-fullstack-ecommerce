# Week 4 – Full Stack & Deployment

Mini e-commerce app: React frontend, Express API, MongoDB, login/signup, product listing and cart.

## Backend
1. Open terminal in `backend`
2. Run `npm install`
3. Copy `.env.example` to `.env` and enter your MongoDB URI and a private JWT secret.
4. Run `npm run seed`
5. Run `npm run dev` (API: http://localhost:5000)

## Frontend
1. Open another terminal in `frontend`
2. Run `npm install`
3. Copy `.env.example` to `.env`
4. Run `npm run dev` (normally http://localhost:5173)

## Deployment
- Render: create a Web Service, root directory `backend`, build `npm install`, start `npm start`. Add variables from `backend/.env.example`.
- Vercel: import the repository, root directory `frontend`, set `VITE_API_URL` to the Render backend URL.
- Update Render's `CLIENT_ORIGIN` to your Vercel URL.
Never upload `.env`, passwords, database credentials, or JWT secrets.
