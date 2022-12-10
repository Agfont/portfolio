import { useContext } from "react";
import About from "./components/about/About";
import Contact from "./components/contact/Contact";
import Intro from "./components/intro/Intro";
import ProductsList from "./components/productsList/ProductsList";
import Toogle from "./components/toggle/Toogle";
import { ThemeContext } from "./context/DarkMode";

const App = () => {
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;

  return (
    <div
    style={{
      backgroundColor: darkMode ? "#222" : "white", 
      color: darkMode && "white"}}>
      <Toogle/>
      <Intro/>
      <About/>
      <ProductsList/>
      <Contact/>
    </div>
  );
};

export default App;