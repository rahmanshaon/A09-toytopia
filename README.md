# ToyNest – A Local Kids Toy Store Platform

ToyNest is a vibrant and playful online marketplace designed for families to discover and support local toy sellers. This single-page application, built with React and Firebase, allows users to browse a wide variety of toys, view detailed information, create accounts, and manage their profiles.

### **Live URL**

**[Visit ToyNest Live Site](https://toy-nest.netlify.app/)**

---

## Key Features

- **Firebase Authentication:** Secure login/registration with Email/Password and Google Sign-In.
- **Protected Routes:** Toy Details, My Profile, and My Orders require login.
- **Dynamic Homepage:** Auto-playing Swiper slider, Popular Toys, animated Gallery, Features bar, and newsletter form.
- **All Toys Page & Toy Details:** Browse by category and view full toy info.
- **User Profile:** Update display name and photo in Firebase.
- **Extra Pages:** My Orders (mock data), Terms & Conditions, Privacy Policy, and NotFound page.
- **Environment Variables:** Secure API keys and configuration through `.env`.
- **User-Friendly Features:** Password reset, toast notifications, dynamic page titles, responsive design, and scroll animations.

---

## Technology Stack & NPM Packages Used

- **Core Framework:** Vite React
- **Styling:**
  - [Tailwind CSS](https://tailwindcss.com/)
  - [DaisyUI](https://daisyui.com/) (Component Library for Tailwind)
- **Routing:** [React Router DOM](https://reactrouter.com/)
- **Backend & Authentication:** [Firebase](https://firebase.google.com/)
- **UI & UX Libraries:**
  - [Swiper.js](https://swiperjs.com/) (for the banner slider)
  - [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/) (for scroll animations)
  - [React Icons](https://react-icons.github.io/react-icons/) (for icons)
  - [React Toastify](https://fkhadra.github.io/react-toastify/) (for notifications)
- **Data Fetching:** Custom React Hooks (`useToys`) with the native `fetch` API.

---
