import { Link, NavLink } from 'react-router-dom'
import './header.css'

export default function Header() {
    return (
        <header className="site-header">
            <Link to="/" className="brand">Toyota</Link>
            <nav aria-label="Основное меню">
                <Link to="/#about">о нас</Link>
                <NavLink to="/catalog">каталог</NavLink>
                <Link to="/#history">история</Link>
            </nav>
        </header>
    )
}
