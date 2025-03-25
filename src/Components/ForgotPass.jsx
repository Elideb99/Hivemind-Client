import React, { useState } from 'react';
import axios from "axios";
import './ForgotPass.css';
import './RegisterLogin.css';
import {FaLock} from 'react-icons/fa';
import { MdAlternateEmail } from "react-icons/md";
import { useNavigate } from 'react-router-dom';




function ForgotPass() {



    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const goRegisterLogin = () => {
        navigate('/registerlogin');
    }

    async function updatepass(event)
    {
        event.preventDefault();
        try{
            const response= await axios.put("http://localhost:8080/forgotpass",
            {
                email : email,
                password: password,
            });

            if (response.status === 200) {
                alert("Password modificata correttamente!");
                navigate('/registerlogin'); // Torna alla pagina di login
            }


        } catch(err)
        {
            if (err.response) {
                // Gestione degli errori restituiti dal backend
                if (err.response.status === 400) {
                    alert("Errore: Email e password sono obbligatorie.");
                } else if (err.response.status === 404) {
                    alert("Errore: Nessun account trovato con questa email.");
                } else {
                    alert("Si è verificato un errore. Riprova più tardi.");
                }
            } else {
                alert("Errore di connessione al server.");
            }
            console.error(err);
        }
        
    }
  

    return (
      <div className='wrapper-forgotpass'>
        <div className='form-box login'>
                    <form action="">
                        <h8>Password dimenticata?</h8>
                        <div className="input-boxforgot">
                            <input type="email" id="email" placeholder='Inserisci nuova email'
                            value={email} onChange={(event) => { setEmail(event.target.value);
                            }} required />
                            <MdAlternateEmail className='icon' />
                            
                        </div>
                        <div className="input-boxforgot">
                            <input type="password" id="password" placeholder='Inserisci nuova password'
                            value={password} onChange={(event) => { setPassword(event.target.value);
                            }} required />
                            <FaLock className='icon' />
                        </div>
                        <div className='buttonforgot-container'>
                        <button type="button" class="cancel-button" onClick={goRegisterLogin}>ANNULLA</button>
                        <button type="submit" class="confirm-button" onClick={updatepass}>CONFERMA</button>
                        </div>
                        


                    
                    </form>
               
            </div>
      </div>
    );
  }
  export default ForgotPass;