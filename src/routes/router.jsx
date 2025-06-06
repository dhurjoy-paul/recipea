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
import RecipeDetails from "../pages/RecipeDetails";
import UpdateRecipe from "../pages/UpdateRecipe";
import Loader from "../components/ui/Loader";
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
  {
    path: '/',
    Component: HomeLayout,
    children: [
      {
        index: true,
        hydrateFallbackElement: <Loader />,
        loader: () => fetch('https://ph-assignment-10-server-nu.vercel.app/top-recipes'),
        Component: Home,
      },
      {
        path: '/all-recipes',
        hydrateFallbackElement: <Loader />,
        loader: () => fetch('https://ph-assignment-10-server-nu.vercel.app/recipes'),
        Component: AllRecipes,
      },
      {
        path: '/add-recipe',
        element: <PrivateRoute><AddRecipe /></PrivateRoute>
      },
      {
        path: '/recipe-details/:id',
        hydrateFallbackElement: <Loader />,
        loader: ({ params }) => fetch(`https://ph-assignment-10-server-nu.vercel.app/recipes/${params.id}`),
        element: <PrivateRoute><RecipeDetails /></PrivateRoute>
      },
      {
        path: '/my-recipes',
        hydrateFallbackElement: <Loader />,
        loader: () => fetch('https://ph-assignment-10-server-nu.vercel.app/recipes'),
        element: <PrivateRoute><MyRecipes /></PrivateRoute>
      }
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
    path: '/update-recipe/:id',
    hydrateFallbackElement: <Loader />,
    loader: ({ params }) => fetch(`https://ph-assignment-10-server-nu.vercel.app/recipes/${params.id}`),
    element: <PrivateRoute><UpdateRecipe /></PrivateRoute>
  },
  {
    path: '/*',
    element: <NotFoundPage />
  }
])

export default router;