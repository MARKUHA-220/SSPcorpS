import Window from '../components/Window/Window'

function About() {
    return (
        <div className="Page">

            <Window title="">
                <h2>ПРИВЕТ</h2>
                <p>
                    Я человек!!!
                </p>
                <p>
                </p>
                <p>
                </p>
            </Window>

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