# Local Setup & Deployment Guide

This application is a student portal built with **React**, **TypeScript**, **Tailwind CSS**, and **Firebase**. To run this locally after exporting, follow these steps.

## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## 1. Installation
Extract the zip file and open your terminal in the project root:
```bash
npm install
```

## 2. Backend Setup (Firebase)
The application is pre-configured to use the Firebase project created during development. However, for a production environment or your own project:

### Option A: Use existing config
The `firebase-applet-config.json` file contains the credentials for the staging database. If you just want to run it, keep this file as is.

### Option B: Use your own Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a new project.
3. **Authentication**: Enable Google Sign-In in the "Authentication" -> "Sign-in method" tab.
4. **Firestore**: Create a "Cloud Firestore" database.
5. **Security Rules**: Copy the content of the `firestore.rules` file from this project and paste it into the "Rules" tab of your Firestore dashboard. Click "Publish".
6. **Web App**: Register a new Web App in your Firebase project settings to get your configuration object.
7. **Update Config**: Replace the contents of `firebase-applet-config.json` with your new project's configuration.

## 3. Running the App
Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## 4. Initializing Data
Once the app is running and you've signed in with Google:
1. Since your new database will be empty, you need to seed initial data (Courses, Terms).
2. Navigate to the **Registrar Portal** (if you've set your role to 'registrar' in Firestore) or use the temporary "Seed Data" button.
3. Currently, the "Seed Data" button is located in the **System Settings** page of the Registrar role.
4. If you are a student and can't access settings, you can manually add a document to the `users` collection in the Firebase console for your UID with the field `role: "registrar"`.

## 5. Deployment

### Deploying to Vercel (Recommended)
Vercel is the easiest way to host this app.
1. Push your code to a **GitHub** repository.
2. Connect your GitHub account to [Vercel](https://vercel.com).
3. Import the project. Vercel will auto-detect the Vite build settings.
4. **Crucial**: The included `vercel.json` ensures that refreshing the page on routes like `/dashboard` doesn't result in a 404.

### Deploying to Firebase Hosting
If you want to keep everything in the Firebase ecosystem:
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase init hosting`
3. Choose your project and set the public directory to `dist`.
4. Configure as a single-page app (rewrite all URLs to /index.html).
5. Run `npm run build && firebase deploy`

---
Created with ❤️ using Google AI Studio.
