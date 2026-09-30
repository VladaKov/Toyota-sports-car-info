import './footer.css'
import starIcon from '../assets/star.svg'

function Footer(){
    return(
        <div className="container-footer">
            <footer>
                <div className="bloc-1-footer">
                    <div className="star-and-text">
                        <h2 className="name">TOYOTA GAZOO RACING</h2>
                        <img src={starIcon} alt="" className="star-footer" />
                    </div>
                    <img src={starIcon} alt="" className="star-footer" />
                </div>
                <div className="bloc-2-footer">
                    <div className="gruop-1">
                        <h3 className="name-group">Модели</h3>
                        <p className="text-gruop">Supra A90</p>
                        <p className="text-gruop">GR86</p>
                        <p className="text-gruop">GR Corolla</p>
                        <p className="text-gruop">GR GT</p>
                    </div>
                    <div className="group-2">
                        <h3 className="name-group">Контакты</h3>
                        <p className="text-group">info@toyota-demo.com</p>
                        <p className="text-gorup">+7 (000) 000-00-00</p>
                        <p className="text-group">Амстердам, Нидерланды</p>
                    </div>
                </div>
                <div className="bloc-3-footer">
                    <h3 className="social-media">Соцсети: [Instagram] [YouTube]</h3>
                    <p className="end-text">© 2026 Toyota. Учебный проект. Все права на бренд принадлежат Toyota Motor Corporation.</p>
                </div>
            </footer>
        </div>
    )
}

export default Footer