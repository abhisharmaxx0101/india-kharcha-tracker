# India Kharcha Tracker

A full stack expense tracker I built and use daily during my stay in India.

Live app: https://india-kharcha-tracker.onrender.com

## Why I built this

I order many things online in India. Some are delivered and paid,
some are still coming and money is still due. I could not remember
the total. This app keeps the list and shows both totals.

## What it does

- Add an expense with name and amount
- Mark an expense as Ho Gaya (done) or Aane Wala (coming)
- Delete an expense
- Search expenses by name, amount or status
- Show totals in rupees and dollars
- Private PIN lock, checked by the backend on every request
- Responsive design for phone and laptop

## How it is built

- Angular 22 frontend, split into components: header, summary,
  expense form and expense list
- Signals for state, computed for totals and search filtering
- ExpenseService for all API calls
- Java 17 and Spring Boot REST API
- PostgreSQL database on Neon
- Deployed on Render, frontend as a static site and backend
  as a Docker web service

Backend code: https://github.com/abhisharmaxx0101/kharcha-backend

## Run it locally

npm install
ng serve

Then open http://localhost:4200
