
import "./CSS/App.css"
import Home from './pages/homePage';
import Favorites from './pages/Favorites';
import{Routes,Route} from "react-router-dom";
import NavBar from "./Componenets/NavBar"
import { MovieProvider } from "./Context/MovieContext";

function App() {
return(
   <MovieProvider>
      <NavBar />
 <main className="main-content">
   <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/favorites" element={<Favorites/>}/>
      </Routes>
   </main>
   </MovieProvider>
);

}

export default App;
