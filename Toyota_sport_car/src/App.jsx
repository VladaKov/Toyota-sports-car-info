import './App.css'
import toyotaPreview from './assets/Toyota_preview.png'
import starIcon from './assets/star.svg'
import oldCar from './assets/Old_car.png'
import toyotaGrGt from './assets/Toyota_GR_GT.png'

function App() {
    return(
        <body>
            <div className="Container">
                <div className="bloc-1">
                    <img src={toyotaPreview} alt="" className="img-toyota-preview" />
                </div>

                <div className="bloc-2">
                    <img src={starIcon} alt="" className="star star-left" />
                    <h2 className="slogan">Мы создаём не просто автомобили — мы создаём эмоцию. Каждая деталь Toyota рождена страстью к скорости и совершенству.</h2>
                    <p className="slogan-min">Шесть десятилетий побед на трассе легли в основу каждой модели спортивной линейки. Мы не идём на компромиссы между управляемостью и характером — потому что настоящий драйв начинается там, где заканчиваются полумеры.</p>
                    <img src={starIcon} alt="" className="star star-right" />
                </div>

                <div className="bloc-3">
                    <div className="bloc-slogan">
                        <div className="bloc-slogan-min">
                            <h3 className="slogan-2">ФОРМА СЛЕДУЕТ ЗА СКОРОСТЬЮ</h3>
                            <p className="slogan-2-min">Каждая линия кузова — не украшение, а функция. Заниженная посадка, широкие арки, воздухозаборники — всё подчинено одной задаче: рассекать воздух, а не бороться с ним.</p>
                        </div>
                        <div className="bloc-slogan-min">
                            <h3 className="slogan-2">ЭТО НЕ ПРОСТО ЗВУК</h3>
                            <p className="slogan-2-min">Рык двигателя, отдающийся в груди. Вибрация руля на пределе сцепления. То, что нельзя измерить в лошадиных силах — можно только почувствовать.</p>
                        </div>
                        <div className="bloc-slogan-min">
                            <h3 className="slogan-2">75 ЛЕТ НА ТРАССЕ</h3>
                            <p className="slogan-2-min">От гаражного эксперимента до флагманского суперкара — путь Toyota в мотоспорте не отмечен победами на бумаге. Он отмечен упрямством не останавливаться.</p>
                        </div>
                    </div>
                </div>

                <div className="bloc-4">
                    <div className="info-1">
                        <h2 className="info-name">Toyopet Racer, 1951</h2>
                        <p className="info-text-1">Первый гоночный автомобиль Toyota. Собран основателем компании Киитиро Тойодой всего через шесть лет после войны — на шасси грузовика Toyopet SB, с мотором в 27 л.с. </p>
                        <img src={oldCar} alt="" className="img-info-1" />
                        <p className="info-text-min-1">Он не выиграл ни одной гонки, но именно с него началась философия Toyota: побеждать нужно не ради победы, а ради того, чтобы делать машины лучше.</p>
                    </div>
                    <div className="info-2">
                        <h2 className="info-name">Toyota GR GT, 2026</h2>
                        <p className="info-text-2">Первый суперкар под именем Gazoo Racing. Наследник Lexus LFA и духа трассы Ле-Ман, оснащён V8 twin-turbo и построен по принципу "рождён на треке — создан для дороги". </p>
                        <img src={toyotaGrGt} alt="" className="img-info-2" />
                        <p className="info-text-min-2">Спустя 75 лет после Toyopet Racer это высшая точка того же пути — от гаражного эксперимента до флагмана, вобравшего в себя весь опыт гонок.</p>
                    </div>
                </div>

            </div>
        </body>
    )
}

export default App;