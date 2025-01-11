
import React, {useContext, useState } from 'react';
import './ProfilePage.css';
import { AuthContext } from '../AuthContext';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Importa le icone





function ProfilePage() {

    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const [passwordVisible, setPasswordVisible] = useState(false);


    const togglePasswordVisibility = () => {
      setPasswordVisible(!passwordVisible); // Cambia lo stato della visibilità
    };

    const goHome = () => {
      navigate('/home');
  }


    const handleLogout = () => {
        logout(); // Resetta il contesto
        alert("Logout effettuato con successo!");
        navigate('/registerlogin');
      };

   
    
const { username,password } = user || location.state || {}; // Ottieni i dati


  return (

  <div>

<div className="top-barp">
  <img src="./Images/open-mind.png" alt="HiveMind Logo" className="logo" onClick={goHome} />
  </div>
  <div className="main-content">
  <img src="./Images/user.png" alt="Profile Icon" className="profile-image" />
      <h8>Profilo utente</h8>
      <div className="profile-details">
        <p><strong>Username: </strong> {username}</p>
        <p><strong>Password: </strong>
        <span style={{ display: 'flex', alignItems: 'center' }}>
            {passwordVisible ? password : '********'} 
            <span onClick={togglePasswordVisibility} style={{ cursor: 'pointer', marginLeft:'0px' }}>
              {passwordVisible ? <FaEyeSlash /> : <FaEye />} 
            </span>
          </span>
        </p>
      </div>
      <button className="logout-button" onClick={handleLogout}>Logout</button>
    </div>
    </div>




   
  );


}

export default ProfilePage;