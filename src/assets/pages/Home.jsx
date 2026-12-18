import Window from "../components/Window/Window";
import TWindow from '../components/TWindow/TWindow'

function Home() {
  return (
    <div className="Page">
      <TWindow title="ДОБРО ПОЖАЛОВАТЬ НА PROGRESS.NET">
        <h2>Добро пожаловать, посетитель (или нет)!</h2>
        <p>&gt; Мам, это Roblox?</p>
        <p>&lt; Нет</p>
      </TWindow>

      <Window title="ПОСЛЕДНИЕ НОВОСТИ">
        <h3>Не знаю</h3>
        <p>Посетите мой GitHub</p>
        <hr />
        <h3>Аффывипаываываываыв</h3>
        <p>Кал</p>
      </Window>

      <Window title="ИНФОРМАЦИЯ">
        <p>Посетителей сегодня: не знаю</p>
        <p>Trans right is hu a-A-ACK!</p>
      </Window>
    </div>
  );
}

export default Home;
