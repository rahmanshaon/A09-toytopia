# ToyNest – A Local Kids Toy Store Platform

ToyNest is a vibrant and playful online marketplace designed for families to discover and support local toy sellers. This single-page application, built with React and Firebase, allows users to browse a wide variety of toys, view detailed information, create accounts, and manage their profiles.

**Live Site:** [Visit ToyNest](https://toy-nest.netlify.app/)

---

![ToyNest Screenshot](https://i.ibb.co.com/FkQM0cSK/toynest.png)

---

## Main Features

- **Firebase Authentication** - Email/Password and Google Sign-In
- **Protected Routes** - Secure access to Toy Details, Profile, and Orders
- **Dynamic Homepage** - Swiper slider, Popular Toys, animated gallery, and newsletter
- **Browse & Filter** - All Toys page with category filtering and detailed toy views
- **Profile Management** - Update display name and photo
- **Responsive Design** - Optimized for all devices with scroll animations
- **Toast Notifications** - Real-time user feedback
- **Additional Pages** - My Orders, Terms & Conditions, Privacy Policy, 404 page

---

## Technology Stack

- **Vite + React** - Development framework
- **Tailwind CSS + DaisyUI** - Styling
- **React Router DOM** - Routing
- **Firebase** - Authentication & backend
- **Swiper.js** - Banner slider
- **AOS** - Scroll animations
- **React Icons** - Icon library
- **React Toastify** - Notifications

---

## Dependencies

### Production Dependencies

```json
{
  "@tailwindcss/vite": "^4.1.15",
  "aos": "^2.3.4",
  "firebase": "^12.4.0",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-icons": "^5.5.0",
  "react-router": "^7.9.4",
  "react-toastify": "^11.0.5",
  "swiper": "^12.0.2",
  "tailwindcss": "^4.1.15"
}
```

### Dev Dependencies

```json
{
  "@eslint/js": "^9.36.0",
  "@types/react": "^19.1.16",
  "@types/react-dom": "^19.1.9",
  "@vitejs/plugin-react": "^5.0.4",
  "daisyui": "^5.3.7",
  "eslint": "^9.36.0",
  "eslint-plugin-react-hooks": "^5.2.0",
  "eslint-plugin-react-refresh": "^0.4.22",
  "globals": "^16.4.0",
  "vite": "^7.1.7"
}
```

---

## Running Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/rahmanshaon/A09-toytopia.git
   cd A09-toytopia
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory:

   ```env
   VITE_apiKey=your_firebase_api_key
   VITE_authDomain=your_firebase_auth_domain
   VITE_projectId=your_firebase_project_id
   VITE_storageBucket=your_firebase_storage_bucket
   VITE_messagingSenderId=your_firebase_messaging_sender_id
   VITE_appId=your_firebase_app_id
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open browser** at `http://localhost:5173`

---

## Links

- **Live Site:** [ToyNest Live](https://toy-nest.netlify.app/)
- **Repository:** [GitHub](https://github.com/rahmanshaon/A09-toytopia)
- **Documentation:** [React](https://react.dev/) | [Firebase](https://firebase.google.com/docs) | [Tailwind CSS](https://tailwindcss.com/)
