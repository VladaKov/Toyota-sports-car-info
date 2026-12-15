import './catalogPage.css'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import CarCard from '../components/carCard'

// Если производство продолжается, учитываем все годы до текущего включительно.
function getLastYear(car, currentYear) {
    if (car.yearEnd == null) {
        return currentYear
    }

    return car.yearEnd
}

// Находим границы списка и заполняем его от новых годов к старым.
function getYears(cars, currentYear) {
    let firstYear = currentYear
    let lastYear = currentYear

    for (const car of cars) {
        const end = getLastYear(car, currentYear)

        if (car.yearStart < firstYear) {
            firstYear = car.yearStart
        }
        if (end > lastYear) {
            lastYear = end
        }
    }

    const years = []
    for (let year = lastYear; year >= firstYear; year--) {
        years.push(year)
    }

    return years
}

// Сравниваем названия без учёта регистра и лишних пробелов по краям запроса.
function matchesName(car, query) {
    const name = car.name.toLowerCase()
    const search = query.trim().toLowerCase()
    return name.includes(search)
}

// Пустой выбор означает «Все годы». Из адреса год приходит строкой.
function matchesYear(car, selectedYear, currentYear) {
    if (selectedYear === '') {
        return true
    }

    const year = Number(selectedYear)
    const lastYear = getLastYear(car, currentYear)
    return year >= car.yearStart && year <= lastYear
}

// Для каждой машины проверяем оба условия. filter сохраняет исходный порядок.
function filterCars(cars, query, selectedYear, currentYear) {
    // filter оставляет машину в списке, если эта функция вернула true.
    function matchesFilters(car) {
        return matchesName(car, query) && matchesYear(car, selectedYear, currentYear)
    }

    return cars.filter(matchesFilters)
}

// Создаём один вариант для выпадающего списка.
function renderYear(year) {
    return <option key={year}>{year}</option>
}

// Фильтры хранятся в адресе, например /catalog?year=2007&q=Supra.
function CatalogFilters({ years, selectedYear, query, onFilterChange }) {
    // При выборе года сохраняем поиск по названию.
    function handleYearChange(event) {
        onFilterChange('year', event.target.value)
    }

    // Кнопка сбрасывает только год.
    function resetYear() {
        onFilterChange('year', '')
    }

    // Обновляем результаты после каждого изменения текста.
    function handleSearchChange(event) {
        onFilterChange('q', event.target.value)
    }

    return (
        <div className="year-filter">
            <label htmlFor="year">Год выпуска</label>
            <select id="year" value={selectedYear} onChange={handleYearChange}>
                <option value="">Все годы</option>
                {years.map(renderYear)}
            </select>
            {selectedYear && <button onClick={resetYear}>Сбросить</button>}
            <input
                type="search"
                aria-label="Поиск по названию машины"
                placeholder="Поиск по названию"
                defaultValue={query}
                onChange={handleSearchChange}
            />
        </div>
    )
}

// Передаём данные одной машины в карточку. По ключу React различает карточки.
function renderCard(car) {
    return <CarCard key={car.id} car={car} />
}

// Получаем машины из Layout, читаем фильтры из адреса и показываем результат.
export default function CatalogPage() {
    const { cars } = useOutletContext()
    const [params, setParams] = useSearchParams()
    const selectedYear = params.get('year') || ''
    const query = params.get('q') || ''
    const currentYear = new Date().getFullYear()
    const years = getYears(cars, currentYear)
    const visibleCars = filterCars(cars, query, selectedYear, currentYear)

    // Меняем один параметр в копии адреса. replace не добавляет каждую букву в историю браузера.
    function updateFilter(key, value) {
        const nextParams = new URLSearchParams(params)

        if (value === '') {
            nextParams.delete(key)
        } else {
            nextParams.set(key, value)
        }

        setParams(nextParams, { replace: true })
    }

    return (
        <main className="catalog">
            <title>Каталог | Toyota</title>
            <h1>Каталог</h1>
            <CatalogFilters
                years={years}
                selectedYear={selectedYear}
                query={query}
                onFilterChange={updateFilter}
            />
            {visibleCars.length === 0 && <p role="status">По заданным условиям машин не найдено.</p>}
            <div className="car-grid">
                {visibleCars.map(renderCard)}
            </div>
        </main>
    )
}
