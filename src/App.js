
import './App.css';
import RegisterLogin from './Components/RegisterLogin';
import Home from './Components/Home'
import { BrowserRouter,Routes,Route } from "react-router-dom";


function App() {
  return (
    <div>
      <BrowserRouter>
            <Routes>
              <Route path="/home" element= { <Home/>} />
              <Route path="/registerlogin" element= { <RegisterLogin/>} />
              <Route path="/" element= { <RegisterLogin/>} />
            </Routes>
        </BrowserRouter>
      
    </div>
  );
}

export default App;
