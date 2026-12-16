import Window from '../components/Window/Window'

function Home() {
    return (
        <div className="Page">

            <Window title="ДОБРО ПОЖАЛОВАТЬ НА RETRO.NET">
                <h2>Добро пожаловать, посетитель (или нет)!</h2>
                <p>
                    &gt; Мам, это Roblox?
                </p>
                <p>
                    &lt; Нет
                </p>
            </Window>

            <Window title="ПОСЛЕДНИЕ НОВОСТИ">
                <h3>Не знаю</h3>
                <p>Посетите мой GitHub</p>
                <hr />
                <h3>Аффывипаываываываыв</h3>
                <p>Кал</p>
            </Window>

            <Window title="ИНФОРМАЦИЯ">
                <p>Посетителей сегодня: не знаю</p>
                <p>Рекомендуемое разрешение: 1024x768</p>
                <p>Лучше всего смотреть в Internet Explorer 5.0+</p>
                <p>Truns right is hu a-A-ACK!</p>
            </Window>

        </div>
    )
}

export default Home