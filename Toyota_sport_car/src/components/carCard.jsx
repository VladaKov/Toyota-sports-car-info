import './carCard.css'
import { Link } from 'react-router-dom'

export default function CarCard({ car }) {
    return (
        <Link className="car-card" to={car.path}>
            {car.image && <img src={car.image} alt="" />}
            <h2>{car.name}</h2>
            <div className="car-meta">
                <span>{car.price == null ? 'Цена не указана' : car.price.toLocaleString('ru-RU') + ' $'}</span>
                <span>{car.catalogYear ?? car.yearStart}</span>
            </div>
        </Link>
    )
}
