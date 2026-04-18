import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Actions } from "./pages/Actions";
import { Training } from "./pages/Training";
import { Mediatheque } from "./pages/Mediatheque";
import { Donation } from "./pages/Donation";
import { Contact } from "./pages/Contact";
import { News } from "./pages/News";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "actions", Component: Actions },
      { path: "training", Component: Training },
      { path: "mediatheque", Component: Mediatheque },
      { path: "donation", Component: Donation },
      { path: "contact", Component: Contact },
      { path: "news", Component: News },
      { path: "*", Component: NotFound },
    ],
  },
]);
