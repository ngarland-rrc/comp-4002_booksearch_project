# Frontend Development Booksearch Project

## The Booksearch Development Team

**Lukas Steer**, **Nick Garland**, **Wei Xu**

## Booksearch Description With User Stories

- As an avid reader I want a platform where I can **browse information on books and see user reviews on each title**
- As someone who looks to connect with other readers I want a **personal account page** where others can see my favorite titles, reviews, and leave comments on a personal bulletin.
- As someone who prioritizes online security I would like to have **user authentication** options and know that my information is safe behind **strong security features**

## **Application Deployment and Usage Guide**

## 1. Install dependencies (also runs prisma generate via postinstall)

npm install

## 2. Create apps/backend/.env with the Docker URL, Clerk secret key, and clerk publishable key. Create apps/frontend/.env with the Vite public clerk publishable key (create a clerk account to get these keys)

Copy this into a .env file --> DATABASE_URL="postgresql://booksearch:booksearchdevteam@localhost:5433/booksearch"

## 3. Start Postgres (from the folder with docker-compose.yml, or any subfolder of the repo)

docker-compose up -d

## 4. Generate the client

1. **cd apps/backend**
2. npx prisma generate

## 5. Create the tables

npx prisma migrate dev

## 6. Seed the data

npx prisma db seed

## 7. Start the backend

1. **change your directory to root (cd ../..)** so the concurrently script can run the frontend and backend simutaniously

2. npm run dev to start the vite frontend and the node backend.

## 8. (Optional) Verify Postgresql functionality by testing an endpoint or using pgadmin4, or view the schema

1. Start a new bash terminal since your other terminal is busy running the frontend and backend
2. **cd apps/backend** and enter npx prisma studio into the bash terminal
