
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LearningWorlds from "./components/LearningWorlds";
import "./App.css";
import Characters from "./components/Characters";
import Stories from "./components/Stories";
import ParentZone from "./components/ParentZone";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
  <Hero />
  <LearningWorlds />
  <Characters />
  <Stories />
  <ParentZone />
</main>
<Footer />
    </>
  );
}

export default App;
