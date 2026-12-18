import { Link } from 'react-router-dom'
// import Window from '../components/Window/Window'
import TWindow from '../components/TWindow/TWindow'

function Archive() {
    return (
        <div className="Page">

            <TWindow title="АРХИВ ФАЙЛОВ">
                <h2>Доступные игры</h2>

                {/* <ul>
                    <li><a href="">📁 Wiki</a></li>
                    <li><a href="">📁 Games</a></li>
                    <li><a href="">📁 Art</a></li>
                </ul> */}

                <ul>
                    <li><Link to="/archive/wiki">Вики</Link></li>
                    <li><Link to="/archive/games">Игры</Link></li>
                    <li><Link to="/archive/art">Арт</Link></li>
                </ul>

            </TWindow>

            {/* <Window title="ARCHIVE INFORMATION">
                <p>Archive status: ONLINE</p>
                <p>Total categories: 3</p>
                <p>Last update: 16.12.2026</p>
            </Window> */}

        </div>
    )
}

export default Archive