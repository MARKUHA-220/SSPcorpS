import Window from '../components/Window/Window'

function Archive() {
    return (
        <div className="Page">

            <Window title="FILE ARCHIVE">
                <h2>Available games</h2>

                <ul>
                    <li><a href="">📁 Wiki</a></li>
                    <li><a href="">📁 Games</a></li>
                    <li><a href="">📁 Art</a></li>
                </ul>
            </Window>

            {/* <Window title="ARCHIVE INFORMATION">
                <p>Archive status: ONLINE</p>
                <p>Total categories: 3</p>
                <p>Last update: 16.12.2026</p>
            </Window> */}

        </div>
    )
}

export default Archive