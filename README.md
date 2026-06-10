# Azodha Onboarding Application

This project is a multi-step onboarding flow built using React, TypeScript and Redux.

## Features

* Login page with username and password validation
* Personal Profile step
* Favorite Songs step with dynamic song fields using Formik
* Payment Information step
* Success page after onboarding completion
* Home page for onboarded users
* Redux state management
* localStorage persistence
* Resume onboarding from the last completed step after refresh
* Forward and backward navigation between steps
* Profile picture upload with preview

## Demo Credentials

Username: user123

Password: password123

## Run Locally

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Create production build:

```bash
npm run build
```

## Notes

* No backend or API integration is used.
* Login validation is handled on the client side.
* User progress is stored in localStorage.
* Completed users are redirected directly to the Home page on subsequent visits.
