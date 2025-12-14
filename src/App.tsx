import "./App.css";
import { About } from "./components/about/about";
import { Benefits } from "./components/benefits/benefits";
import { Contact } from "./components/contact/contact";
import { Footer } from "./components/footer/footer";
import { Header } from "./components/header/header";
import { Hero } from "./components/hero/hero";
import { Services } from "./components/services/services";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Benefits />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
