import './notFoundPage.css'
import errorImage from '../assets/404.png'

// Для неизвестного адреса или модели показываем только изображение ошибки.
export default function NotFoundPage() {
    return (
        <main className="not-found">
            <img src={errorImage} alt="404 — Страница не найдена" />
        </main>
    )
}
