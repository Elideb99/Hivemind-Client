
import './App.css';
import RegisterLogin from './Components/RegisterLogin';
import Home from './Components/Home';
import { BrowserRouter,Routes,Route } from "react-router-dom";
import ForgotPass from './Components/ForgotPass';
import AddIdea from './Components/AddIdea';


function App() {
  return (
    <div>
      <BrowserRouter>
            <Routes>
              <Route path="/home" element= { <Home/>} />
              <Route path="/registerlogin" element= { <RegisterLogin/>} />
              <Route path="/forgotpass" element= { <ForgotPass/>} />
              <Route path="/addidea" element= { <AddIdea/>} />
              <Route path="/" element= { <RegisterLogin/>} />
            </Routes>
        </BrowserRouter>
      
    </div>
  );
}

export default App;
