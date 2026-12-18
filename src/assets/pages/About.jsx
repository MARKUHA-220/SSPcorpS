import Window from '../components/Window/Window'
import TWindow from '../components/TWindow/TWindow'

function About() {
    return (
        <div className="Page">

            <TWindow title="ОБО МНЕЕЕеЕееЕее">
                <h2>ПРИВЕТ</h2>
                <p>
                    Я человек!!!
                </p>
                <p>
                </p>
                <p>
                </p>
            </TWindow>

            <Window title="ОБ ЭТОМ САЙТЕ">
                <p>
                    PROGRESS.NET — персональный сайт.
                </p>
                <p>
                    Кроме того, это мой персональный центр распространения программного обеспечения.
                </p>
            </Window>

            {/* <Window title=">)">
                <p>Developer: Consul</p>
                <p>Technology: [redacted]</p>
                <p>Version: 1.0.0</p>
            </Window> */}

        </div>
    )
}

export default About