import React, { useContext, useState } from 'react';
import './AddIdea.css';
import { FaHome,FaUser } from 'react-icons/fa';
import './Home.css';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import axios from "axios";




function AddIdea()
{
    const navigate = useNavigate();
    const [titolo,setTitolo]=useState('');
    const[descrizione,setDescrizione]=useState('');

    const { username } = useContext(AuthContext);
  

    const handleInputChange=(event) => 
    {
        const inputText=event.target.value;
        if (inputText.length <= 400) {
            setDescrizione(inputText);
        } else {
            alert("Hai raggiunto il limite massimo di 400 caratteri!");
        }
    };

    const handleReset=() => {
        setTitolo('');
        setDescrizione('');
    }


    const goHome = () => {
        navigate('/home');
    }

    async function addidea(event)
    {
        event.preventDefault();

            // Controlla se lo username è presente
            if (!username) {
                alert("Devi essere loggato per aggiungere un'idea.");
                return;
            }

        try{
            await axios.put('http://localhost:8080/idea/add/${username}',
            {
                titolo: titolo,
                descrizione: descrizione,
                username: username,

            });
            alert("Idea aggiunta correttamente!");
            setTitolo('');
            setDescrizione('');

        }
        catch(err)
        {
            alert("Si è verificato un errore durante l'aggiunta dell'idea.");
            console.error(err);
        }

    }


       return (
           <div className='wrapper'>
            <p className="title-idea">Aggiungi la tua idea</p>

            <header className="header">
            <div className="profile">
            <img src="./Images/user.png" alt="User Icon" className="addidea-image" />
           <p className="username">{username || "Ospite"}</p>
           </div>
          </header>
            
            <div className="input-idea">
            <input type="text" id="titolo" placeholder='Inserisci titolo'
             value={titolo} onChange={(event) => { setTitolo(event.target.value);
             }} required />
              </div>

            <div className='input-idea'>
                <textarea
                id="descrizione"
                placeholder="Inserisci descrizione"
                value={descrizione}
                onChange={handleInputChange}
                style={{ height: `${Math.min(100 + descrizione.length / 10, 300)}px` }}
                required />
                <p className="char-counter">{descrizione.length}/400</p> {}
            </div>
            <div className='button-container'>
            <button type="button" class="reset-button" onClick={handleReset}>RESET</button>
            <button type="submit" class="confirm-button" onClick={addidea} >CONFERMA</button>
            </div>
            

            

            <div className="bottom-bar">
          <FaHome className="bottom-icon" onClick={goHome} />
          <FaUser className="bottom-icon" />
        </div>
       
           </div>

          );
    

}

export default AddIdea;

