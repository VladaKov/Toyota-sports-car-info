import { Link } from 'react-router-dom'
import './homePage.css'
import toyotaPreview from '../assets/Toyota_preview.png'
import starIcon from '../assets/star.svg'
import oldCar from '../assets/Old_car.png'
import toyotaGrGt from '../assets/Toyota_GR_GT.png'

const philosophy = [
    {
        className: 'bloc-slogan-min one',
        title: 'ФОРМА СЛЕДУЕТ ЗА СКОРОСТЬЮ',
        text: 'Каждая линия кузова — не украшение, а функция. Заниженная посадка, широкие арки, воздухозаборники — всё подчинено одной задаче: рассекать воздух, а не бороться с ним.',
    },
    {
        className: 'bloc-slogan-min-two',
        title: 'ЭТО НЕ ПРОСТО ЗВУК',
        text: 'Рык двигателя, отдающийся в груди. Вибрация руля на пределе сцепления. То, что нельзя измерить в лошадиных силах — можно только почувствовать.',
    },
    {
        className: 'bloc-slogan-min three',
        title: '75 ЛЕТ НА ТРАССЕ',
        text: 'От гаражного эксперимента до флагманского суперкара — путь Toyota в мотоспорте не отмечен победами на бумаге. Он отмечен упрямством не останавливаться.',
    },
]

// Из одного элемента массива создаём статью со своим заголовком и текстом.
function renderPrinciple(item) {
    return (
        <article key={item.title} className={item.className}>
            <h2 className="slogan-2">{item.title}</h2>
            <p className="slogan-2-min">{item.text}</p>
        </article>
    )
}

// Показываем главное изображение на всю ширину страницы.
function HomeBanner() {
    return (
        <section className="bloc-1">
            <img
                src={toyotaPreview}
                alt="Спортивный автомобиль Toyota"
                width="2752" height="1536" className="img-toyota-preview"
            />
        </section>
    )
}

// Раздел «О нас». Ссылка из шапки ведёт к элементу с id="about".
function AboutSection() {
    return (
        <section className="bloc-2" id="about">
            <img src={starIcon} alt="" className="star star-left" />
            <h1 className="slogan">
                Мы создаём не просто автомобили — мы создаём эмоцию. Каждая деталь Toyota рождена страстью к скорости и совершенству.
            </h1>
            <p className="slogan-min">
                Шесть десятилетий побед на трассе легли в основу каждой модели спортивной линейки. Мы не идём на компромиссы между управляемостью и характером — потому что настоящий драйв начинается там, где заканчиваются полумеры.
            </p>
            <img src={starIcon} alt="" className="star star-right" />
        </section>
    )
}

// Выводим все принципы из массива philosophy в том же порядке.
function PhilosophySection() {
    return (
        <section className="bloc-3">
            <div className="bloc-slogan">
                {philosophy.map(renderPrinciple)}
            </div>
        </section>
    )
}

// Показываем историю бренда. Фотография GR GT ведёт на страницу модели.
function HistorySection() {
    return (
        <section className="bloc-4" id="history">
            <article className="info-1">
                <h2 className="info-name one">Toyopet Racer, 1951</h2>
                <p className="info-text-1">
                    Первый гоночный автомобиль Toyota. Собран основателем компании Киитиро Тойодой всего через шесть лет после войны — на шасси грузовика Toyopet SB, с мотором в 27 л.с.
                </p>
                <img src={oldCar} alt="Toyopet Racer 1951 года" className="img-info-1" />
                <p className="info-text-min-1">
                    Он не выиграл ни одной гонки, но именно с него началась философия Toyota: побеждать нужно не ради победы, а ради того, чтобы делать машины лучше.
                </p>
            </article>

            <article className="info-2">
                <h2 className="info-name two">Toyota GR GT, 2026</h2>
                <p className="info-text-2">
                    Первый суперкар под именем Gazoo Racing. Наследник Lexus LFA и духа трассы Ле-Ман, оснащён V8 twin-turbo и построен по принципу «рождён на треке — создан для дороги».
                </p>
                <Link to="/catalog/toyota-gr-gt">
                    <img src={toyotaGrGt} alt="Toyota GR GT" className="img-info-2" />
                </Link>
                <p className="info-text-min-2">
                    Спустя 75 лет после Toyopet Racer это высшая точка того же пути — от гаражного эксперимента до флагмана, вобравшего в себя весь опыт гонок.
                </p>
            </article>
        </section>
    )
}

// Здесь виден порядок всех четырёх блоков главной страницы.
export default function HomePage() {
    return (
        <main className="Container">
            <HomeBanner />
            <AboutSection />
            <PhilosophySection />
            <HistorySection />
        </main>
    )
}
