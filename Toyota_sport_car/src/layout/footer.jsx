import { Link } from 'react-router-dom'
import star from '../assets/star.svg'
import './footer.css'

// В списке моделей убираем повторяющееся название марки.
function renderModelLink(car) {
    const shortName = car.name.replace('Toyota ', '')
    return <Link key={car.id} to={car.path}>{shortName}</Link>
}

// Подвал получает модели из Layout и показывает их рядом с контактами.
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
                    {models.map(renderModelLink)}
                </nav>
                <div>
                    <h2>Контакты</h2>
                    <p>info@toyota-demo.com</p>
                    <p>+7 (000) 000-00-00</p>
                    <p>Амстердам, Нидерланды</p>
                </div>
            </div>
            <small>© 2026 Toyota. Учебный проект. Все права на бренд принадлежат Toyota Motor Corporation.</small>
        </footer>
    )
}
