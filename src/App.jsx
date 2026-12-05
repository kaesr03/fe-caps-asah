import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AppLayout from "./ui/AppLayout";

import Dashboard from "./pages/Dashboard";
import TicketsPage from "./pages/TicketsPage";
import TicketDetailPage from "./pages/TicketDetailPage";
import ErrorPage from "./pages/Error"; 

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />, 
    children: [
      {
        path: '',
        element: <Dashboard />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
        errorElement: <ErrorPage />, 
      },
      {
        path: "tickets",
        element: <TicketsPage />,
        errorElement: <ErrorPage />, 
      },
      {
        path: "tickets/:id",
        element: <TicketDetailPage />,
        errorElement: <ErrorPage />, 
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
