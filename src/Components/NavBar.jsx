import { Link } from "react-router-dom"
import '../assets/style.css' 


export default function NavBar() {
    return(
        <nav className="navbar">
           <Link to={'/home'} className="navLink">Home</Link>
           <Link to={'/about'} className="navLink">About</Link>
           <Link to={'/contact'} className="navLink">Contact</Link>
        </nav>
    )
}