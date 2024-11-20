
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
    const [logoutMessage] = useState("");
    const [passwordVisible, setPasswordVisible] = useState(false);


    const togglePasswordVisibility = () => {
      setPasswordVisible(!passwordVisible); // Cambia lo stato della visibilità
    };

    const handleLogout = () => {
        logout(); // Resetta il contesto
        alert("Logout effettuato con successo!");
        navigate('/registerlogin');
      };
    
const { username,password } = user || location.state || {}; // Ottieni i dati


  return (
    <div className="profile-page">

      <h1>Il tuo profilo</h1>
      {logoutMessage && <div className="logout-success-message">{logoutMessage}</div>} 

      <div className="profile-details">
        <p><strong>Username:</strong> {username}</p>
        <p><strong>Password:</strong>
        <span style={{ display: 'flex', alignItems: 'center' }}>
            {passwordVisible ? password : '********'} {/* Mostra o nascondi la password */}
            <span onClick={togglePasswordVisibility} style={{ cursor: 'pointer', marginLeft:'0px' }}>
              {passwordVisible ? <FaEyeSlash /> : <FaEye />} {/* Mostra l'icona giusta */}
            </span>
          </span>
        </p>
      </div>
      <button className="logout-button" onClick={handleLogout}>Logout</button>
    </div>
  );


}

export default ProfilePage;