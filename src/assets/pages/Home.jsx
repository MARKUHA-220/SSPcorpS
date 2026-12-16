import Window from '../components/Window/Window'

function Home() {
    return (
        <div className="Page">

            <Window title="WELCOME TO RETRO.NET">
                <h2>Welcome, visitor (or not)!</h2>
                <p>
                    &gt; Mama is dat roblox?
                </p>
                <p>
                    &lt; No
                </p>
            </Window>

            <Window title="LATEST NEWS">
                <h3>Idk</h3>
                <p>Go to my github</p>
                <hr />
                <h3>Or or or</h3>
                <p>Nothing</p>
            </Window>

            <Window title="INFORMATION">
                <p>Visitors today: idk</p>
                <p>Recommended resolution: 1024x768</p>
                <p>Best viewed in Internet Explorer 5.0+</p>
                <p>Trans live are A-a-ACK!</p>
            </Window>

        </div>
    )
}

export default Home