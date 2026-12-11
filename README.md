# Mohamed Abdelrhman Portfolio

The portfolio is a React application built with Vite, React Router, and the existing Firebase project.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview the production build:

```sh
npm run build
npm run preview
```

The application supports both extensionless routes (`/about`) and the existing page URLs (`/about.html`). Root HTML files are Vite entry shells that mount the React application; page content is implemented in React.

## Project layout

- `src/pages/` contains one React component per route.
- `src/components/` contains shared site layout, navigation, blog content, section headings, and auth/toast components.
- `src/styles/` contains the existing site, dashboard, skills, and education stylesheets.
- `src/assets/images.js` references the original images in the root `assets/` folder without duplicating them.
- `src/firebase/firebase.js` initializes the existing Firebase project.

## Firebase owner setup

The existing Firebase web configuration and `portfolioOwnerUid` local-storage behavior are preserved in `src/firebase/firebase.js`. Replace `YOUR_OWNER_UID` in `firebase/firestore.rules` with the portfolio owner's Firebase Authentication UID and deploy the rules to the existing Firebase project. Do not put service-account keys or other private credentials in client files.

The dashboard requires authentication. The existing UI restricts blog management and the message inbox to the configured owner. Existing Firestore rules allow authenticated users to read messages and only the owner to update or delete them; those rules are unchanged by this frontend migration. The public contact form creates message documents in the existing `messages` collection, and the dashboard reads and manages those documents. Email/password and Google sign-in use Firebase Authentication.

Blog subscription currently displays the same client-side confirmation as the original site; no subscription service or backend integration existed in the original project.
