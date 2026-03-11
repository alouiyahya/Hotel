import { Link } from "react-router-dom"
import "./Menu.css"
export default function Menu() {
    return (
        <nav className="navbar">

            <h2 className="logo">Hotel Safari</h2>

            <ul className="nav-links">
                <li>
                    <Link to="/">Home</Link>
                </li>

                <li>
                    <Link to="/Services">Services</Link>
                </li>

                 <li>
                    <Link to="/Form">Join Uss</Link>
                </li>
                <li>
                    <Link to="/Comments">about us</Link>
                </li>
            </ul>

        </nav>
    )
}