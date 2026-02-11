import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Services } from "./components/Services";
import { Doctors } from "./components/Doctors";
import { Appointments } from "./components/Appointments";
import { Contact } from "./components/Contact";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "services", Component: Services },
      { path: "doctors", Component: Doctors },
      { path: "appointments", Component: Appointments },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
