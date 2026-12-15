import { useLayoutEffect } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router-dom'
import Header from './header'
import Footer from './footer'
import NotFoundPage from '../pages/notFoundPage'
import data from '../data/cars.json'

// Vite собирает все PNG из папки карточек. По пути к файлу можно получить адрес картинки.
const images = import.meta.glob('../assets/cards/*.png', {
    eager: true,
    import: 'default',
})

// Копируем данные машины из JSON и добавляем ссылки на изображение и страницу.
function prepareCar(car) {
    const imagePath = '../assets/cards/' + car.image

    return {
        ...car,
        image: images[imagePath],
        path: '/catalog/' + car.id,
    }
}

// sort ставит первую машину раньше второй, если результат меньше нуля.
// Сначала идут машины с ценой, внутри каждой группы — от новых к старым.
function compareCars(first, second) {
    if (first.price == null && second.price != null) {
        return 1
    }
    if (first.price != null && second.price == null) {
        return -1
    }

    return second.yearStart - first.yearStart
}

// Готовим общий список один раз при загрузке файла.
const cars = data.map(prepareCar)
cars.sort(compareCars)

// Ищем модель по части адреса после /catalog/.
function findCarById(id) {
    for (const car of cars) {
        if (car.id === id) {
            return car
        }
    }

    return null
}

// Переходим к разделу по ссылке вроде /#about или к началу страницы.
function scrollToSection(hash) {
    const sectionId = hash.slice(1)
    const section = document.getElementById(sectionId)

    if (section) {
        section.scrollIntoView()
    } else {
        window.scrollTo(0, 0)
    }
}

// Общая часть страниц. На месте Outlet React Router показывает выбранную страницу.
export default function Layout() {
    const { hash, pathname } = useLocation()
    const detailRoute = useMatch('/catalog/:carId')

    // Прокручиваем страницу до показа нового экрана. Изменение фильтров прокрутку не сбрасывает.
    useLayoutEffect(function handleNavigation() {
        scrollToSection(hash)
    }, [hash, pathname])

    let car = null
    if (detailRoute) {
        car = findCarById(detailRoute.params.carId)
        if (!car) {
            return <NotFoundPage />
        }
    }

    return (
        <>
            <Header />
            {/* Страницы получают список и выбранную машину через useOutletContext(). */}
            <Outlet context={{ cars, car }} />
            {!detailRoute && <Footer models={cars} />}
        </>
    )
}
