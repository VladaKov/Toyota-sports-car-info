import './App.css'
import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import HomePage from './pages/homePage'
import CatalogPage from './pages/catalogPage'
import InfoCarPage from './pages/infoCarPage'
import NotFoundPage from './pages/notFoundPage'

// Здесь адреса связаны со страницами. :carId обозначает переменную часть адреса.
// Маршрут * показывает 404 за пределами Layout, поэтому у него нет шапки и подвала.
function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="catalog" element={<CatalogPage />} />
                <Route path="catalog/:carId" element={<InfoCarPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}

export default App
