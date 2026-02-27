import React from 'react'
import {Link} from "react-router";

const Navbar = () => {
    return (
        <div className="navbar">
            <Link to="/">
                <p className="text-2xl font-bold text-gradient">Resumid</p>
            </Link>
            <Link className="primary-button w-fit" to="/upload"> Upload Resume </Link>
        </div>
    )
}
export default Navbar
