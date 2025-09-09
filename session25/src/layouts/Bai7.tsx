import React from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

export default function Bai7() {
    return (
        <div>
            <nav>
                <NavLink to="/homepage">customlink</NavLink>
                <NavLink to="/">homepage</NavLink>

            </nav>


            <Outlet />
        </div>
    )
}
