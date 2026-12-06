import { NavLink } from "react-router-dom"
import './Header.css'
import axios from "axios"

export default function Header({ user, setUser }: any) {

    const logout = async () => {
        try {
            await axios.post("http://localhost:5000/api/auth/logout");
        } finally {
            setUser(null);
        }
    }

    return (
        <>
            <header>
                <nav>
                    <NavLink to="/">Browse</NavLink>
                    {/* <NavLink to="/groups">Groups</NavLink> */}
                    <NavLink to="/news">News</NavLink>
                </nav>
                { !user ? (
                    <div className="auth">
                        <NavLink to="/login">Login</NavLink>
                        <NavLink to="/register">Sign Up</NavLink>
                    </div>
                ) : (
                    <div className="logged-in">
                        <NavLink to="/profile">{user.name}</NavLink>
                        <button onClick={logout}>Logout</button>
                    </div>
                )}
            </header>
        </>
    )
}