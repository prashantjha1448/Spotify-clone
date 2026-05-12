import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout";
import PublicLayout from "../Layouts/PublicLayout";
import Home from "../Pages/Home";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";
import SongDetailPage from "../Pages/SongDetailPage";  // ← naya import

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "player",          // ← /player route — bada player page
                element: <SongDetailPage />,
            },
        ],
    },
    {
        path: "/auth",
        element: <PublicLayout />,
        children: [
            {
                path: "login",
                element: <LoginPage />,
            },
            {
                path: "register",
                element: <RegisterPage />,
            },
        ],
    },
]);