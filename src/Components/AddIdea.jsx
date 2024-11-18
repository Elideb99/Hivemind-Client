import React, { useState } from 'react';
import './AddIdea.css';
import { FaHome,FaUser } from 'react-icons/fa';
import './Home.css';
import { useNavigate } from 'react-router-dom';



function AddIdea()
{
    const navigate = useNavigate();
    const [titolo,setTitolo]=useState('');
    const[descrizione,setDescrizione]=useState('');

    const handleInputChange=(event) => 
    {
        const inputText=event.target.value;
        if (inputText.length <= 400) {
            setDescrizione(inputText);
        } else {
            alert("Hai raggiunto il limite massimo di 400 caratteri!");
        }
    };


    const goHome = () => {
        navigate('/home');
    }


       return (
           <div className='wrapper'>
            <p className="title-idea">Aggiungi la tua idea</p>
            <img
            src="./Images/user.png" 
            alt="Add Idea"
            className="addidea-image"
             />
  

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
            <button type="button" class="reset-button">RESET</button>
            <button type="submit" class="confirm-button" >CONFERMA</button>
            </div>
            

            

            <div className="bottom-bar">
          <FaHome className="bottom-icon" onClick={goHome} />
          <FaUser className="bottom-icon" />
        </div>
       
           </div>

          );
    

}

export default AddIdea;

