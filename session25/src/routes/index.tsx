import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Defaultlayout from "../layouts/Defaultlayout";
import Profile from "../pages/Profile";
import Oder from "../pages/Oder";
import Changpaswork from "../pages/Changpaswork";
import Notfount from "../pages/Notfount";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Product from "../pages/Product";
import Delit from "../pages/Delit";
import HomePage from "../pages/HomePage ";
import CustomLink from "../pages/CustomLink";
import ListUser from "../pages/ListUser";
import Bai8 from "../layouts/bai8";
import UserDetail from "../pages/UserDetail";

const routers = createBrowserRouter([
    {
        path: '/',
        element: <Defaultlayout />,
        children: [
            {
                index: true,
                element: <>home</>
            },
            {
                path: "product",
                element: <Product />
            },
            {
                path: "delit",
                element: <Delit />
            },

        ],
    },
    {
        path: 'about',
        element: <About />
    },
    {
        path: 'contact',
        element: <Contact />
    },
    {

        path: '/login',
        element: <Login />
    },
    {

        path: '/register',
        element: <Register />
    },
    {
        path: "*",
        element: <Notfount />

    },
    {
        path: '/customlink',
        element: <Defaultlayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "homepage",
                element: <HomePage />
            },
            {
                path: "notfount",
                element: <Notfount />
            },

        ]
    },


    {
        path: "/user",
        element: <Defaultlayout />,
        children: [
            {
                index: true,
                path: "profile",
                element: <Profile />

            },
            {
                path: "oder",
                element: <Oder />
            },
            {
                path: "changpas",
                element: <Changpaswork />
            },
        ],
    },
    {
        path: "/user",
        element: <Defaultlayout />,
        children: [
            { path: "profile", element: <Profile /> },
            { path: "oder", element: <Oder /> },
            { path: "changpas", element: <Changpaswork /> },
            { path: "listuser", element: <ListUser /> }
        ],
    },
    { path: "bai8", element: <Bai8 /> },
    { path: "users/:id", element: <UserDetail /> },

    // 404 cuối
    { path: "*", element: <Notfount /> },
]);



export default routers;