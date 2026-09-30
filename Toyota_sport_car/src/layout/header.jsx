import './header.css'

function Header() {
    return(
        <div className="header-wrapper">
            <header className='Header'>
                <div className="header-name">
                    <a href="" className="name">Toyota</a>
                </div>
                <div className="header-menu">
                    <a href="">о нас</a>
                    <a href="">каталог</a>
                    <a href="">история бренда</a>
                </div>
            </header>
        </div>
    )
}
export default Header;