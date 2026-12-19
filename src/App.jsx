import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./assets/components/Header/Header";
import Navigation from "./assets/components/Navigation/Navigation";
import Footer from "./assets/components/Footer/Footer";

import Home from "./assets/pages/Home";
import Archive from "./assets/pages/Archive";
import About from "./assets/pages/About";

import Games from "./assets/pages/Games/Games";
import ThemeEffects from "./assets/themes/ThemeEffects";
import { useTheme } from "./assets/themes/useTheme";

import "./App.css";
import "./assets/themes/themes.css";

function App() {
  const { theme, themeMode, automaticTheme, setThemeMode } = useTheme();

  return (
    <BrowserRouter>
      <div className={`Theme Theme--${theme}`}>
        <ThemeEffects theme={theme} />
        <div className="App">
          <Header
            title="PROGRESS.NET"
            subtitle="Your personal corner of the progress"
            themeMode={themeMode}
            activeTheme={theme}
            automaticTheme={automaticTheme}
            onThemeChange={setThemeMode}
          />

          <div className="MainLayout">
            <Navigation />

            <main className="Content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/archive" element={<Archive />} />
                <Route path="/about" element={<About />} />
                {/* <Route path="/archive/wiki" element={<Wiki />} /> */}
                <Route path="/archive/games" element={<Games />} />
                {/* <Route path="/archive/art" element={<Art />} /> */}
              </Routes>
            </main>
          </div>

          <Footer text="Connected to PROGRESSAI.NET mainframe" />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
