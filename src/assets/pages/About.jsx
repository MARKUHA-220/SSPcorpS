import Window from '../components/Window/Window'

function About() {
    return (
        <div className="Page">

            <Window title="ABOUT MEEEeEeeeEee">
                <h2>HI</h2>
                <p>
                    I am a human!!!
                </p>
                <p>
                    And i 18 years old
                </p>
                <p>
                    And i love play games o algo.
                </p>
            </Window>

            <Window title="ABOUT THIS WEBSITE">
                <p>
                    PROGRESS.NET is a personal website inspiredby the early days of the Web.
                </p>
                <p>
                    Also its my personal software distribution site.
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