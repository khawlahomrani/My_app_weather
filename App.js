import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import NavBar from './components/NavBar'; 
import About from './pages/About';
import Home from './pages/Home';
import Weather from './pages/Weather';
import Search from './components/Search';
import Login from './pages/Login';



import './style/App.css';
import './style/card.css';
import './style/Weather.css';
import './style/Header.css';
import './style/NavBar.css';
import './style/Search.css';
import'./style/Login.css';

function App(){

  return(
    <Router>
      <div className='App'>
        
        <Header /> 
        <NavBar />


        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/weather" element={<Weather/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/login" element={<Login/>} /> 

        </Routes>

      </div>
    </Router>
  )

}
export default App;