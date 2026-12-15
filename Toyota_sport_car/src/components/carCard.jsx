import './carCard.css'
import { Link } from 'react-router-dom'

// Добавляем разделители тысяч и знак доллара. Цена может отсутствовать в JSON.
function formatPrice(price) {
    if (price == null) {
        return 'Цена не указана'
    }

    return price.toLocaleString('ru-RU') + ' $'
}

// У некоторых моделей год на карточке отличается от начала производства.
function getCardYear(car) {
    if (car.catalogYear != null) {
        return car.catalogYear
    }

    return car.yearStart
}

// Вся карточка служит ссылкой на страницу этой машины.
export default function CarCard({ car }) {
    const price = formatPrice(car.price)
    const year = getCardYear(car)

    return (
        <Link className="car-card" to={car.path}>
            {car.image && <img src={car.image} alt="" />}
            <h2>{car.name}</h2>
            <div className="car-meta">
                <span>{price}</span>
                <span>{year}</span>
            </div>
        </Link>
    )
}
