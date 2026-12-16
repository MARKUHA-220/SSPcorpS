import { Link } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
    return (
        <aside className="Navigation">

            <div className="NavTitle">
                НАВИГАЦИЯ
            </div>

            <Link to="/">01. Главная</Link>
            <Link to="/archive">02. Архив</Link>
            <Link to="/about">03. О сайте</Link>

            <div className="NavTitle">
                СИСТЕМА
            </div>

            <p>Соединение: OK</p>
            <p>Версия: 1.0.0</p>

        </aside>
    )
}

export default Navigation