# Military Asset Management System (MERN)

## Overview
This is a full-stack Military Asset Management System built with the MERN stack.
It supports secure authentication, role-based access control, and lifecycle tracking for assets, transfers, and assignments/expenditure across military bases.

## Architecture Diagram
```mermaid
flowchart LR
  A[React + Vite Frontend] -->|Axios + JWT| B[Express API]
  B --> C[Auth Middleware]
  C --> D[Controllers]
  D --> E[Mongoose Models]
  E --> F[(MongoDB)]
```

## Project Structure
- `backend/`: Express API using MVC architecture
- `military-asset-management/`: React frontend using Vite and React Router

## Schema Explanation
- **User**
  - `name`, `email`, `password` (hashed), `role` (`Admin`, `Commander`, `Logistics`), `base`
- **Asset**
  - `assetName`, `category` (`Vehicle`, `Weapon`, `Ammo`), `quantity`, `base`, timestamps
- **Transfer**
  - `assetId`, `fromBase`, `toBase`, `quantity`, `date`
- **Assignment**
  - `assetId`, `assignedTo`, `quantity`, `type` (`assigned`, `expended`), `date`

## RBAC Logic
- **Admin**
  - Full access (auth, assets, transfers, assignments)
- **Commander**
  - Manage base assets (create/update assets), read system records
- **Logistics**
  - Perform and review transfers and assignments

Backend route protection is enforced via:
- `authMiddleware.js` (JWT verification)
- `roleMiddleware.js` (role checks per route)

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Assets
- `POST /api/assets`
- `GET /api/assets`
- `GET /api/assets/:id`
- `PUT /api/assets/:id`
- `DELETE /api/assets/:id`

### Transfers
- `POST /api/transfers`
- `GET /api/transfers`

### Assignments
- `POST /api/assignments`
- `GET /api/assignments`

## Setup Steps
1. Install dependencies
   - Backend:
     - `cd backend`
     - `npm install`
   - Frontend:
     - `cd military-asset-management`
     - `npm install`
2. Configure backend environment
   - Edit `backend/.env`:
     - `PORT=5000`
    - `MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<db-name>`
     - `JWT_SECRET=supersecretkey`
3. Run backend
   - `cd backend`
   - `npm run dev`
4. Run frontend
   - `cd military-asset-management`
   - `npm run dev`

## Frontend Features
- Login/Register with JWT storage in `localStorage`
- Protected routes with role-based page access
- Dashboard metrics, base/category filters, and movement details modal
- Purchases page for adding assets
- Transfers page for inter-base movement
- Assignments page for assign/expended records
- Error and loading states throughout

## Test Credentials
Register users from the Login page and assign role at signup.

Suggested test accounts:
- Admin: `admin@mil.local` / `Admin@123` / base `HQ`
- Commander: `commander@mil.local` / `Commander@123` / base `Alpha`
- Logistics: `logistics@mil.local` / `Logistics@123` / base `Bravo`

## Deployment
- Backend: deploy `backend` to Render
- Frontend: deploy `military-asset-management` to Vercel

Set frontend API base URL and backend environment variables appropriately in production.
