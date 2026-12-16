import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./assets/components/Header/Header";
import Navigation from "./assets/components/Navigation/Navigation";
import Footer from "./assets/components/Footer/Footer";

import Home from "./assets/pages/Home";
import Archive from "./assets/pages/Archive";
import About from "./assets/pages/About";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header
          title="PROGRESS.NET"
          subtitle="Your personal corner of the progress"
        />

        <div className="MainLayout">
          <Navigation />

          <main className="Content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
        </div>

        <Footer text="Connected to PROGRESSAI.NET mainframe" />
      </div>
    </BrowserRouter>
  );
}

export default App;