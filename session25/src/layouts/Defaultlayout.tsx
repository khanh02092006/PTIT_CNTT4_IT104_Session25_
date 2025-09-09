import React from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

export default function Defaultlayout() {
    return (
        <div>
            <header>header</header>
            <nav style={{ display: "flex", gap: 12 }}>
                <Link to="/">trang chủ </Link>
                <Link to="/about"> giới thiệu </Link>
                <Link to="/contact"> liên hệ </Link>
            </nav>
            <nav>
                <h1>bài 6</h1>

                <NavLink
                    to="/" end
                >
                    Home
                </NavLink>

                <NavLink
                    to="/product"

                >
                    Product
                </NavLink>

                <NavLink
                    to="/delit"

                >
                    Detail
                </NavLink>

            </nav>



            <Outlet />
            <footer> footer</footer>
        </div>
    )
}
