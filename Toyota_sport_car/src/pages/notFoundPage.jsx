import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <main className="catalog">
            <h1>Страница не найдена</h1>
            <p><Link to="/catalog">Перейти в каталог</Link></p>
        </main>
    )
}
