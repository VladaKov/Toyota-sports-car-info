import { useLayoutEffect } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router-dom'
import Header from './header'
import Footer from './footer'

import data from '../data/cars.json'

const images = import.meta.glob('../assets/cards/*.png', { eager: true, import: 'default' })
const cars = data.map(car => ({
    ...car,
    image: images['../assets/cards/' + car.image],
    path: '/catalog/' + car.id,
})).sort((a, b) => Number(a.price == null) - Number(b.price == null) || b.yearStart - a.yearStart)

export default function Layout() {
    const { hash, key } = useLocation()
    const detail = useMatch('/catalog/:carId')

    useLayoutEffect(() => {
        const target = document.getElementById(hash.slice(1))
        if (target) target.scrollIntoView()
        else window.scrollTo(0, 0)
    }, [hash, key])

    return (
        <>
            <Header />
            <Outlet context={{ cars }} />
            {!detail && <Footer models={cars} />}
        </>
    )
}
