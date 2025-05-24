import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AllRecipes from "../pages/AllRecipes";
import AddRecipe from "../pages/AddRecipe";
import AuthLayout from "../layouts/AuthLayout";
import Home from "../pages/Home";
import MyRecipes from "../pages/MyRecipes";
import NotFoundPage from "../pages/NotFoundPage";
import { h1 } from "motion/react-client";
import RecipeDetails from "../pages/RecipeDetails";

const router = createBrowserRouter([
  {
    path: '/',
    Component: HomeLayout,
    children: [
      {
        index: true,
        hydrateFallbackElement: <h1>loading</h1>,
        loader: () => fetch('http://localhost:3000/recipes'),
        Component: Home,
      },
      {
        path: '/all-recipes',
        hydrateFallbackElement: <h1>loading</h1>,
        loader: () => fetch('http://localhost:3000/recipes'),
        Component: AllRecipes,
      },
      {
        path: '/add-recipe',
        Component: AddRecipe,
      },
      {
        path: '/recipe-details',
        hydrateFallbackElement: <h1>loading</h1>,
        loader: () => fetch('http://localhost:3000/recipes'),
        Component: RecipeDetails,
      },
      {
        path: '/my-recipes',
        hydrateFallbackElement: <h1>loading</h1>,
        loader: () => fetch('http://localhost:3000/recipes'),
        Component: MyRecipes,
      },
    ]
  },
  {
    path: '/auth',
    Component: AuthLayout,
    children: [
      {
        path: '/auth/login',
        Component: Login,
      },
      {
        path: '/auth/register',
        Component: Register,
      }
    ]
  },
  {
    path: '/*',
    element: <NotFoundPage />
  }
])

export default router;