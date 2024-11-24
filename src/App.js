
import './App.css';
import React from 'react';
import RegisterLogin from './Components/RegisterLogin';
import Home from './Components/Home';
import { BrowserRouter,Routes,Route } from "react-router-dom";
import ForgotPass from './Components/ForgotPass';
import AddIdea from './Components/AddIdea';
import CommentPage from './Components/CommentPage';
import ProfilePage from './Components/ProfilePage';
import { AuthProvider } from './AuthContext';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
            <Routes>
              <Route path="/home" element= { <Home/>} />
              <Route path="/registerlogin" element= { <RegisterLogin/>} />
              <Route path="/forgotpass" element= { <ForgotPass/>} />
              <Route path="/addidea" element= { <AddIdea/>} />
              <Route path="/commentpage" element= { <CommentPage/>} />
              <Route path="/profilepage" element= { <ProfilePage/>} />
              <Route path="/" element= { <RegisterLogin/>} />
            </Routes>
        </BrowserRouter>
      
    </AuthProvider>
  );
}

export default App;
