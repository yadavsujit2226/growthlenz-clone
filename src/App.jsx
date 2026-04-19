import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./components/layouts/Layout";
import { Home } from "./pages/Home/Home";
import { About } from "./pages/About";

 const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
    ]
  },
  
]);


function App() {

  return  <RouterProvider router={router}/>
}

export default App
