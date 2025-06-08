# 📜 recipea - A recipe museum for all people

### Discover, collect, and share the world’s best recipes — all in one beautifully organized space. Whether you're a home cook or a seasoned chef, Recipea helps you keep your kitchen creativity alive.

## 🔗 Live Site

#### 🌐 [Visit recipea live](https://ph-assignment-10-33664.web.app)

## ✨ Features

### 🌟 1. User Authentication (Email & Google Login)

- Secure login and registration system using Firebase.
- Supports `email/password` and `Google OAuth` login (User Data will be saved on `MongoDB`).

### 📚 2. Add, View, and Manage Recipes

- **Add Recipe**: Private form with rich input (image, title, ingredients, etc.), stored in MongoDB.
- **All Recipes**: View all submitted recipes in a responsive grid.
- **My Recipes**: Users can view, update, and delete only their own recipes.

### ❤️ 3. Like System with Restrictions

- Users can like recipes (except their own).
- Likes are stored and updated in real-time in the database.
- Top liked recipes appear in the **Top Recipes** section on the homepage (Dynamically fetched using MongoDB’s `sort` and `limit` operators).

### 🧠 4. Smart Filtering & Categories

- Filter recipes by **Cuisine Type** using a dropdown (e.g., Italian, Indian).
- Recipes also categorized by **meal type** (e.g., Breakfast, Vegan) via checkboxes in the Add form.

### 🎨 5. Custom Design & Theme Support

- Unique and **responsive design** for all screen sizes.
- **Dark/Light theme toggle** implemented across the entire site.
- **Toasts/SweetAlerts** used instead of default alerts for improved UX.

### 🧩 6. SPA-Friendly Routing with 404 & Protected Routes

- Uses **React Router** to manage all routes.
- **Protected routes**: Add Recipe, My Recipes, and Details pages require user login.
- Custom **404 page** with a food-themed design for invalid URLs.

### ✨ 7. Modern UI Libraries & Enhancements

- Integrated **Lottie React**, **React Awesome Reveal**, and **React Simple Typewriter** for animated visuals and text effects.

## 🛠️ Built With

- [⚛️ React 19](https://react.dev/)
- [⚡ Vite 6](https://vite.dev/)
- [🎨 TailwindCSS 4](https://tailwindcss.com/)
- [🌼 DaisyUI 5](https://daisyui.com/)
- [🔥 Firebase](https://firebase.google.com/)
- [🎞️ Animate.css](https://animate.style/)
- [🎇 Lottie React](https://lottiereact.com/)
- [🎢 Motion One](https://motion.dev/)
- [💫 React Awesome Reveal](https://react-awesome-reveal.morello.dev/)
- [🔁 React Fast Marquee](https://www.npmjs.com/package/react-fast-marquee)
- [🎛 React Icons](https://react-icons.github.io/react-icons/)
- [📦 React Toastify](https://www.npmjs.com/package/react-toastify)
- [🔄 React Spinners](https://www.npmjs.com/package/react-spinners)
- [⌨️ React Simple Typewriter](https://www.npmjs.com/package/react-simple-typewriter)
- [🧭 React Router 7](https://reactrouter.com/)
- [⚠️ SweetAlert2](https://sweetalert2.github.io/)




## 📁 Project Structure

```
recipea/
├── index.html                            # Base HTML template
├── src/
│    ├── main.jsx                         # App entry point
│    ├── index.css                        # Tailwind & custom styles
│    ├── components/                      # JSX Components
│    │    └──  ui/                        # Small UI components
│    │
│    ├── contexts/                        # The Authentication Context and Provider
│    ├── firebase/                        # Firebase Config File
│    ├── layouts/                         # The layout Folder
│    ├── pages/                           # Here are all Pages
│    ├── routes/                          # Routes Which are made with React-Router
│    └── utils/                           # Extra Utility JS files
│
├── public/
│    ├── Heading_banner.png               # Background of Logo
│    └── favicon.png                      # Favicon for site
│
├── package.json                          # Project dependencies & scripts
└── README.md                             # Project documentation
```

---

---

#### 🖋️ Designed & Developed by [Dhurjoy Paul](https://www.facebook.com/dhurjoy.dev/).
