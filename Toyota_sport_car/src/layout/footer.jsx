import { Link } from 'react-router-dom'
import star from '../assets/star.svg'
import './footer.css'

export default function Footer({ models }) {
    return (
        <footer className="site-footer">
            <div className="footer-brand">
                TOYOTA GAZOO RACING
                <img src={star} alt="" />
                <img src={star} alt="" />
            </div>
            <div className="footer-columns">
                <nav aria-label="Модели">
                    <h2>Модели</h2>
                    {models.map(car => (
                        <Link key={car.id} to={car.path}>{car.name.replace('Toyota ', '')}</Link>
                    ))}
                </nav>
                <div>
                    <h2>Контакты</h2>
                    <a href="mailto:info@toyota-demo.com">info@toyota-demo.com</a>
                    <a href="tel:+70000000000">+7 (000) 000-00-00</a>
                    <p>Амстердам, Нидерланды</p>
                </div>
            </div>
            <p>Соцсети: <a href="https://www.instagram.com/toyotagazooracing/">[Instagram]</a> <a href="https://www.youtube.com/@TOYOTAGAZOORACING">[YouTube]</a></p>
            <small>© 2026 Toyota. Учебный проект. Все права на бренд принадлежат Toyota Motor Corporation.</small>
        </footer>
    )
}
