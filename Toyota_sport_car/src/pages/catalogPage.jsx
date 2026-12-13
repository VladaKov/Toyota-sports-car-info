import './catalogPage.css'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import CarCard from '../components/carCard'

export default function CatalogPage() {
    const { cars } = useOutletContext()
    const [params, setParams] = useSearchParams()
    const year = params.get('year') || ''
    const currentYear = new Date().getFullYear()
    const first = Math.min(...cars.map(car => car.yearStart), currentYear)
    const last = Math.max(...cars.map(car => car.yearEnd ?? currentYear), currentYear)
    const years = Array.from({ length: last - first + 1 }, (_, index) => last - index)
    const visible = cars.filter(car =>
        !year || (car.yearStart <= Number(year) && Number(year) <= (car.yearEnd ?? currentYear))
    )

    return (
        <main className="catalog">
            <title>Каталог | Toyota</title>
            <h1>Каталог</h1>
            <div className="year-filter">
                <label htmlFor="year">Год выпуска</label>
                <select id="year" value={year} onChange={event => {
                    const value = event.target.value
                    setParams(value ? { year: value } : {}, { replace: true })
                }}>
                    <option value="">Все годы</option>
                    {years.map(value => <option key={value}>{value}</option>)}
                </select>
                {year && <button onClick={() => setParams({}, { replace: true })}>Сбросить</button>}
            </div>
            {!visible.length && <p role="status">За этот год машин в каталоге нет.</p>}
            <div className="car-grid">
                {visible.map(car => <CarCard key={car.id} car={car} />)}
            </div>
        </main>
    )
}
