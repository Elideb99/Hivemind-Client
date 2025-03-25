import React, { useState,useContext } from 'react';
import axios from "axios";
import './RegisterLogin.css';
import './ForgotPass.css';
import { FaUser, FaLock } from 'react-icons/fa';
import { MdAlternateEmail } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';


function RegisterLogin() {
    const [isRegistering, setIsRegistering] = useState(false);
    const [email, setEmail] = useState("");
    const [username, setUsernameLocal] = useState("");
    const [password, setPassword] = useState("");
    const [usernamelogin, setUsernameLogin] = useState("");
    const [passwordlogin, setPasswordLogin] = useState("");
    const navigate = useNavigate();
    const { login } = useContext(AuthContext); 

    const toggleForm = () => {
        setIsRegistering(!isRegistering);
    };

    const goToForgotPass = () => {
        navigate('/forgotpass');
    };

    const save = async (event) => {
        event.preventDefault();
        try {
            await axios.put("http://localhost:8080/utente/add", {
                email: email,
                username: username,
                password: password,
            });
            alert("Utente registrato correttamente!");
            setIsRegistering(false);
            
        } catch (err) {
            if (err.response) {
                if (err.response.status === 409) {
                    alert("Utente già registrato. Prova con un'altra email.");
                } else if (err.response.status === 400) {
                    alert("Email, password e username sono obbligatori!");
                } else {
                    alert("Errore durante la registrazione. Riprova più tardi.");
                }
            } else {
                console.error(err);
                alert("Errore di connessione al server.");
            }
        }
    };

    const loginHandler = async (event) => {
        event.preventDefault();
        try {
            const res = await axios.post("http://localhost:8080/utente/login", {
                username: usernamelogin,
                password: passwordlogin,
            });

            if (res.data.message === "Login effettuato con successo!") {
                alert("Login effettuato con successo!");
                login(usernamelogin,  passwordlogin); // Usa login per salvare lo stato dell'utente
                navigate('/home');
            }
        } catch (err) {
            if (err.response && err.response.status === 401) {
                alert("Username e Password non sono corretti!");
            } else if (err.response && err.response.status === 400) {
                alert("Inserisci Username o Password!");
            } else {
                console.error(err);
                alert("Errore nel login, riprova più tardi.");
            }
        }
    };

    return (
        
            <div className='wrapper-login'>
                {isRegistering ? (
                    <form onSubmit={save}>
                        <h7>Sign up!</h7>
                        <div className="input-boxsign">
                            <input
                                type="email"
                                placeholder='Inserisci email'
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                            />
                            <MdAlternateEmail className='icon' />
                        </div>
                        <div className="input-boxsign">
                            <input
                                type="text"
                                placeholder='Inserisci username'
                                value={username}
                                onChange={(event) => setUsernameLocal(event.target.value)}
                                required
                            />
                            <FaUser className='icon' />

                        </div>
                        <div className="input-boxsign">
                            <input
                                type="password"
                                placeholder='Inserisci password'
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                required
                            />
                            <FaLock className='icon' />
                        </div>
                        <button type="submit">SIGN UP</button>
                        <div className='login-link'>
                            <p>Hai già un account?<a href="#" onClick={toggleForm}> Accedi.</a></p>
                        </div>
                    </form>
                ) : (
                    
                    <form onSubmit={loginHandler}>
                        <div className='login-image'>
                            <img src="./Images/open-mind.png" alt="" />
                        </div>
                        <h1>HiveMind</h1>
                        <div className="input-box">
                            <input
                                type="text"
                                placeholder='Username'
                                value={usernamelogin}
                                onChange={(event) => setUsernameLogin(event.target.value)}
                                required
                            />
                            <FaUser className='icon' />
                        </div>
                        <div className="input-box">
                            <input
                                type="password"
                                placeholder='Password'
                                value={passwordlogin}
                                onChange={(event) => setPasswordLogin(event.target.value)}
                                required
                            />
                            <FaLock className='icon' />
                        </div>
                        <button type="submit">LOGIN</button>
                        <div className="remember-forgot">
                            <a href="#" onClick={goToForgotPass}>Password dimenticata? Clicca qui.</a>
                        </div>
                        <div className='register-link'>
                            <p>Non hai un account?<a href="#" onClick={toggleForm}> Registrati.</a></p>
                        </div>
                    </form>
                )}
            </div>
        
    );
}

export default RegisterLogin;
