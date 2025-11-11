import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Main } from "./pages/Main.tsx";
import { Products } from "./pages/Products.tsx";
import { Product } from "./pages/Product.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Main,
      },
      {
        path: "products/:productId",
        Component: Product,
      },
      {
        path: "products",
        Component: Products,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
