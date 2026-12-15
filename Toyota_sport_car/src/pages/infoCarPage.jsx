import './infoCarPage.css'
import { useOutletContext } from 'react-router-dom'
import star from '../assets/star.svg'

// Показываем один год, диапазон лет или пометку о продолжающемся выпуске.
function formatYears(car) {
    if (car.yearStart === car.yearEnd) {
        return car.yearStart
    }

    if (car.yearEnd == null) {
        return car.yearStart + '–н. в.'
    }

    return car.yearStart + '–' + car.yearEnd
}

// Верхняя часть страницы с фотографией, названием и годами выпуска.
function CarHero({ car }) {
    return (
        <div className="car-hero">
            {car.image && <img src={car.image} alt={car.name} />}
            <h1>{car.name} · {formatYears(car)}</h1>
        </div>
    )
}

// У абзаца может быть короткая подпись, например «Двигатель».
function renderParagraph(paragraph) {
    let label = ''

    if (paragraph.label) {
        label = paragraph.label + '. '
    }

    return <p key={paragraph.text}>{label}{paragraph.text}</p>
}

// Превращаем одну строку из массива достижений в пункт списка.
function renderItem(item) {
    return <li key={item}>{item}</li>
}

// В зависимости от данных раздел содержит абзацы, список или оба вида текста.
function CarSection({ section }) {
    const paragraphs = section.paragraphs || []

    return (
        <section>
            <h2>{section.title}</h2>
            {paragraphs.map(renderParagraph)}
            {section.items && <ul>{section.items.map(renderItem)}</ul>}
        </section>
    )
}

// Передаём один раздел из JSON в компонент CarSection.
function renderSection(section) {
    return <CarSection key={section.title} section={section} />
}

// Layout уже нашёл машину по адресу. Object.values собирает её разделы в массив для map.
export default function InfoCarPage() {
    const { car } = useOutletContext()
    const sections = Object.values(car.sections)

    return (
        <main>
            <title>{car.name}</title>
            <CarHero car={car} />
            <article className="car-story">
                {sections.map(renderSection)}
                <div className="story-end">
                    <img src={star} alt="" />
                    <img src={star} alt="" />
                </div>
            </article>
        </main>
    )
}
