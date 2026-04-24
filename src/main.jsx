import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from './Layouts/MainLayout.jsx';
import Home from './components/Home.jsx';
import AddCoffee from './components/AddCoffee.jsx';
import UpdateCoffee from './components/UpdateCoffee.jsx';
import Signup from './components/Signup.jsx';
import Login from './components/Login.jsx';
import AuthProvider from './Contexts/AuthProvider.jsx';
import User from './components/User.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        loader: () => fetch("http://localhost:3000/coffees"),
        Component: Home,
      },
      {
        path: "addCoffee",
        Component: AddCoffee,
      },
      {
        path: "updateCoffee/:id",
        loader: ({ params }) =>
          fetch(
            `http://localhost:3000/coffees/${params.id}`,
          ),
        Component: UpdateCoffee,
      },
      {
        path: 'signup',
        Component: Signup
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path:'/users',
        loader:()=>fetch('http://localhost:3000/users'),
        Component:User
      }
    ],
  },
]);


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />,
    </AuthProvider>
  </StrictMode>,
);
