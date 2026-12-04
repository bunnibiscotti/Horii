import { NavLink } from "react-router-dom"
import './Header.css'

export default function Header() {
    return (
        <>
            <header>
                <nav>
                    <NavLink to="/">Browse</NavLink>
                    <NavLink to="/groups">Groups</NavLink>
                    <NavLink to="/news">News</NavLink>
                </nav>

                <div className="auth">
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/register">Sign Up</NavLink>
                </div>
            </header>
        </>
    )
}