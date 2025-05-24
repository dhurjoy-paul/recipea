import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AllRecipes from "../pages/AllRecipes";
import AddRecipe from "../pages/AddRecipe";
import AuthLayout from "../layouts/AuthLayout";
import Home from "../pages/Home";
import MyRecipes from "../pages/MyRecipes";

const router = createBrowserRouter([
  {
    path: '/',
    Component: HomeLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/all-recipes',
        Component: AllRecipes,
      },
      {
        path: '/add-recipe',
        Component: AddRecipe,
      },
      {
        path: '/my-recipes',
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
    element: <h1 className="text-center text-2xl font-fondamento italic">Make your dish magical</h1>
  }
])

export default router;