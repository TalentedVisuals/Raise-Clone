
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Company from "./pages/Company";
import Resources from "./pages/Resources";
import SuccessStories from "./pages/SuccessStories";
import "./index.css";
import Demo from "./Pages/Demo";
import ScaleUp from "./Pages/ScaleUp";
import StartUp from "./Pages/StartUp";
import Enterprise from "./Pages/Enterprise";
import Quote from "./Pages/Quote";
import Why from "./Pages/Why";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
        
        async action({ request }) {
          const formData = await request.formData();
          const firstName = (formData.get("firstName") || "").trim();
          const email = (formData.get("email") || "").trim();
          const agree = formData.get("agree");

          const errors = {};
          if (!firstName) errors.firstName = "First name is required.";
          if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
            errors.email = "Valid email is required.";
          if (!agree) errors.agree = "You must agree to continue.";

          if (Object.keys(errors).length) return { ok: false, errors };

          
          return { ok: true, message: `Thanks, ${firstName}! We’ll reach out soon.` };
        },
      },
      { path: "product", element: <Product /> },
      { path: "company", element: <Company /> },
      { path: "resources", element: <Resources /> },
      { path: "success-stories", element: <SuccessStories /> },
      { path: "demo", element: <Demo />},
      { path: "start-up", element: <StartUp />},
      { path: "scale-up", element: <ScaleUp />},
      { path: "enterprise", element: <Enterprise />},
      { path: "quote", element: <Quote />},
      { path: "why", element: <Why />}
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
