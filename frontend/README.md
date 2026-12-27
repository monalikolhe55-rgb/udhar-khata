# Udhaar Khata

A digital credit ledger for small shops. A shopkeeper records items given on credit and payments received, sees what each customer owes, and sends a WhatsApp reminder in one tap.

**Live demo:** https://udhar-khata-theta.vercel.app
**Backend API:** https://udhar-khata.onrender.com/

> The backend runs on a free plan, so the first request after a break can take up to a minute to wake up.

## Screenshots

| Dashboard | Customers |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Customers](screenshots/customerlist.png) |

| Customer detail | Login |
|---|---|
| ![Customer detail](screenshots/customerdetail.png) | ![Login](screenshots/login.png) |
| Signup | addcustomer|
|---|---|
| ![Signup page](screenshots/signup.png) | ![addcustomer](screenshots/addcustomer.png) |

## Features

- Shopkeeper signup and login with JWT authentication
- Add, edit, delete and search customers
- Record credit (items given) and payments (money received)
- Customer balance calculated from the transaction history
- Dashboard: total pending, this month's credit and payments, top pending customers, recent activity
- WhatsApp reminder button with a pre-filled message
- Each shopkeeper can only see their own data

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas with Mongoose
- **Auth and validation:** JWT, bcrypt, Joi
- **Deployment:** Vercel (frontend), Render (backend)

## API overview

| Method | Route | Purpose |
|---|---|---|
| POST | /auth/signup | Register a shopkeeper |
| POST | /auth/login | Log in and receive a token |
| GET, POST | /customers | List (with balances) and add customers |
| GET, PUT, DELETE | /customers/:id | View, edit and delete a customer |
| POST | /transactions | Add a credit or payment |
| GET | /transactions/customer/:customerId | Customer history and balance |
| PUT, DELETE | /transactions/:id | Edit or delete a transaction |
| GET | /dashboard | Dashboard summary |

All routes except signup and login need a valid token.

## Design decisions
## Design decisions

- **Balance is calculated, not stored.** It is computed from the transaction history, so the history is the single source of truth and the balance can never go out of sync.
- **Customers don't log in.** The shopkeeper already reaches customers on WhatsApp, so a single user type keeps the app simple and easy to use.
- **Data is scoped per shopkeeper.** Every query filters by the logged-in shopkeeper's id (from the JWT), so one shop can never read another shop's data.
- **Validation on the backend.** Joi checks every request, because the API can be called directly, not only through the React forms.
- **Deleting a customer deletes their transactions,** so no orphan records are left in the database.


## Run locally

```bash
# backend
cd backend
npm install
# create backend/.env with: PORT, MONGO_URI, JWT_SECRET
npm run dev

# frontend (new terminal)
cd frontend
npm install
# create frontend/.env with: VITE_API_URL=http://localhost:5000
npm run dev
```

## Future improvements

- Automatic reminders with the WhatsApp Business API
- PDF statement for each customer
- Charts for monthly credit and collections

## Author
Monali Kolhe · [GitHub](https://github.com/monalikolhe55-rgb)