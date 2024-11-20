import React from 'react';
import { useLocation } from 'react-router-dom';
import './CommentPage.css';

function CommentPage()
{
    const location = useLocation();
    const { titolo, descrizione, username } = location.state; 

    return (
        <div className="comment-page">
          <titoloc>Cosa ne pensi?</titoloc>
          <div className="idea-details">
            <p>Titolo: {titolo}</p>
            <p>Descrizione: {descrizione}</p>
            <p>By: {username}</p>
          </div>
          <textarea className="comment-box" placeholder="Scrivi un commento..."></textarea>

          <div className='buttoninvia-container'>
          <button type="submit" class="annulla-button">ANNULLA</button>
         <button type="button" class="conferma-button" >CONFERMA</button>
        </div>
                        
        </div>
      );
}


export default CommentPage;