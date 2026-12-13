import './infoCarPage.css'
import { useOutletContext, useParams } from 'react-router-dom'
import star from '../assets/star.svg'
import NotFoundPage from './notFoundPage'

function CarSection({ section }) {
    return (
        <section>
            <h2>{section.title}</h2>
            {section.paragraphs?.map(({ label, text }) => (
                <p key={text}>{label && label + '. '}{text}</p>
            ))}
            {section.items && (
                <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>
            )}
        </section>
    )
}

export default function InfoCarPage() {
    const { carId } = useParams()
    const { cars } = useOutletContext()
    const car = cars.find(model => model.id === carId)
    if (!car) return <NotFoundPage />

    const { name, sections, yearStart, yearEnd } = car
    const years = yearStart === yearEnd ? yearStart : yearStart + '–' + (yearEnd ?? 'н. в.')

    return (
        <main>
            <title>{name}</title>
            <div className="car-hero">
                {car.image && <img src={car.image} alt={name} />}
                <h1>{name} · {years}</h1>
            </div>
            <article className="car-story">
                {Object.values(sections).map(section => (
                    <CarSection key={section.title} section={section} />
                ))}
                <div className="story-end">
                    <img src={star} alt="" />
                    <img src={star} alt="" />
                </div>
            </article>
        </main>
    )
}
