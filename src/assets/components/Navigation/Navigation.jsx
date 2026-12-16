import { Link } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
    return (
        <aside className="Navigation">

            <div className="NavTitle">
                NAVIGATION
            </div>

            <Link to="/">01. Home</Link>
            <Link to="/archive">02. Archive</Link>
            <Link to="/about">03. About</Link>

            <div className="NavTitle">
                SYSTEM
            </div>

            <p>Connection: ONLINE</p>
            <p>Version: 1.0.0</p>

        </aside>
    )
}

export default Navigation