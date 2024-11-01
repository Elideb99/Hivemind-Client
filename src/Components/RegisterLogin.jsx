
import React, { useState } from 'react';
import axios from "axios";
import './RegisterLogin.css';
import { FaUser, FaLock} from 'react-icons/fa';
import { MdAlternateEmail } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function RegisterLogin() {
    const [isRegistering, setIsRegistering] = useState(false);

    const toggleForm = () => {
        setIsRegistering(!isRegistering);
    };

    const[email,setEmail] = useState("");
    const[username,setUsername] = useState("");
    const[password,setPassword] = useState("");

    const[usernamelogin,setUsernameLogin] =useState("");
    const[passwordlogin,setPasswordLogin] =useState("");
    const navigate = useNavigate();

    

    async function save(event)
    {
        event.preventDefault();
        try{
            await axios.put("http://localhost:8080/utente/add",
            {
                email : email,
                username: username,
                password: password,
            });

            alert(" Utente registrato correttamente! ");
        } catch(err)
        {
            alert(err);
        }
    }

    async function login(event)
    {
        event.preventDefault();
        try{
            await axios.post("http://localhost:8080/utente/login",
        {
            username: usernamelogin,
            password: passwordlogin,

        }).then((res) =>
    {
        console.log(res.data);

        if(res.data.message == "Email non esistente!")
        {
            alert("Email non esistente");
        }
        else if(res.data.message == "Login effettuato con successo!")
        {
            alert("Login effettuato con successo!");
            navigate('/home');

        }
        else
        {
            alert("Email e Password non sono corretti!");
        }
    }, fail => {
        console.error(fail);
    });
        
    }
    catch(err)
    {
        alert(err);
    }
}


    return (
        <div className='wrapper'>
            <div className='form-box login'>
                {isRegistering ? (
                    <form action="">
                        <h1>Sign up!</h1>
                        <div className="input-box">
                            <input type="email" id="email" placeholder='Inserisci email'
                            value={email} onChange={(event) => { setEmail(event.target.value);
                            }} required />
                            <MdAlternateEmail className='icon' />
                            
                        </div>
                        <div className="input-box">
                            <input type="text" id="username" placeholder='Inserisci username'
                            value={username} onChange={(event) => {setUsername(event.target.value);
                            }} required />
                            <FaUser className='icon' />
                        </div>
                        <div className="input-box">
                            <input type="password" id="password" placeholder='Inserisci password'
                            value={password} onChange={(event) => { setPassword(event.target.value);
                            }} required />
                            <FaLock className='icon' />
                        </div>
                        <button type="submit" onClick={save}>SIGN UP</button>
                        <div className='register-link'>
                            <p>Hai già un account?<a href="#" onClick={toggleForm}> Accedi.</a></p>
                        </div>
                    </form>
                ) : (
                    <form action="">
                        <h1>Welcome to HiveMind!</h1>
                        <div className='login-image'>
                            <img src="./Images/open-mind.png" alt="" />
                        </div>
                        <div className="input-box">
                            <input type="text" id='usernamelogin' placeholder='Username'
                            value={usernamelogin} onChange={(event)=> {setUsernameLogin(event.target.value);
                            }} required />
                            <FaUser className='icon' />
                        </div>
                        <div className="input-box">
                            <input type="password" id="passwordlogin" placeholder='Password' 
                            value={passwordlogin} onChange={(event)=> {setPasswordLogin(event.target.value);
                            }}required />
                            <FaLock className='icon' />
                        </div>
                        <button type="submit" onClick={login}>LOGIN</button>
                        <div className="remember-forgot">
                            <a href="#">Password dimenticata? Clicca qui.</a>
                        </div>
                        <div className='register-link'>
                            <p>Non hai un account?<a href="#" onClick={toggleForm}> Registrati.</a></p>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default RegisterLogin;
