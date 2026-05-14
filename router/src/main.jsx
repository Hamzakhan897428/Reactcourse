import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import Home from "./components/Home/Home.jsx";
import Layout from "./components/Layout.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Service from "./components/Service/Service.jsx";
import User from "./components/User/User.jsx";
import Github from "./components/Github/Github.jsx";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="contact" element={<Contact />} />
      <Route path="service" element={<Service />} />
      <Route path="user/:userid" element={<User />} />
            <Route path="github" element={<Github />} />

    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
