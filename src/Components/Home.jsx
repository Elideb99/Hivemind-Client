import { useEffect, useState, useContext } from 'react';
import './Home.css';
import { FaThumbsUp, FaThumbsDown, FaComment,FaCog } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import React from 'react';

import { marked } from 'marked';

const renderMarkdown = (markdown) => {
  return { __html: marked(markdown) };
};



function Home() {
  
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]); 
  const [currentPage, setCurrentPage] = useState(1); // Stato per la pagina corrente
  const itemsPerPage = 10; // Numero massimo di elementi per pagina

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = ideas.slice(indexOfFirstItem, indexOfLastItem);
  const { user } = useContext(AuthContext);

  const [menuVisible, setMenuVisible] = useState(false); 
  const toggleMenu = () => setMenuVisible((prev) => !prev);




  
  const nextPage = () => {
    if (currentPage < Math.ceil(ideas.length / itemsPerPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToAggiungiIdea = () => {
    navigate('/addidea');
}


const goToProfile=() =>
{

  if (user) {
    navigate('/profilepage', {
      state: user,
    });
}
}

const handleComment=(idea) => {

  navigate(`/commentpage`, {
    state: { titolo:idea.titolo,descrizione: idea.descrizione, username: idea.username },
  });
}

const handleFilterChange = (filterType) => {
 
  let url = '';
    if (filterType === 'popular') {
      url = 'http://localhost:8080/popular'; 
    } else if (filterType === 'unpopular') {
      url = 'http://localhost:8080/unpopular'; 
    }

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Errore nel recupero delle idee');
        }
        return response.json();
      })
      .then((data) => setIdeas(data)) 
      .catch((error) => console.error('Errore:', error));

  setMenuVisible(false);
  



};

const handleLike = (titolo) => {
  fetch(`http://localhost:8080/like/${titolo}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Errore durante il like');
      }
      return response.json();
    })
    .then((updatedIdea) => {
      setIdeas((prevIdeas) =>
        prevIdeas.map((idea) =>
          idea.titolo === titolo ? { ...idea, likes: updatedIdea.likes } 
          : idea
        )
      );
    })
    .catch((error) => console.error('Errore:', error));
};

const handleDislike = (titolo) => {
  fetch(`http://localhost:8080/dislike/${titolo}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Errore durante il dislike');
      }
      return response.json();
    })
    .then((updatedIdea) => {
      setIdeas((prevIdeas) =>
        prevIdeas.map((idea) =>
          idea.titolo === titolo ? { ...idea, dislikes: updatedIdea.dislikes } 
          : idea
        )
      );
    })
    .catch((error) => console.error('Errore:', error));
};



useEffect(() => {
  fetch('http://localhost:8080/ideadto/get-all') 
    .then((response) => {
      if (!response.ok) {
        throw new Error('Errore nel recupero delle idee');
      }
      return response.json();
    })
    .then((data) => setIdeas(data)) 
    .catch((error) => console.error('Errore:', error));
}, []);





return (
<div>
{/* Barra superiore */}
<div className="top-bar">
  <img src="./Images/open-mind.png" alt="HiveMind Logo" className="logo" onClick={() => window.location.reload()}/>
  <div className="filter-container">
    <FaCog className="filter-icon" onClick={toggleMenu} />
    {menuVisible && (
  <div className={`filter-dropdown ${menuVisible ? 'show' : ''}`}>
    <button onClick={() => handleFilterChange('popular')}>Filtra Popolari</button>
    <button onClick={() => handleFilterChange('unpopular')}>Filtra Impopolari</button>
    <button onClick={goToProfile}>Profilo</button>
    <button onClick={goToAggiungiIdea}>Aggiungi Idea</button>
  </div>
)}
  </div>
</div>


{/* Contenuto principale */}
<div className="main-content">
  {currentItems.map((idea, index) => (
    <div key={index} className="idea-item">
      <img
        src="./Images/user.png" // Immagine di default
        alt="Default"
        className="idea-image"
      />
      <div className="idea-content">
        <h3 className="idea-title">{idea.titolo}</h3>
        <p className="idea-description" dangerouslySetInnerHTML={renderMarkdown(idea.descrizione)}></p>
        <p className="idea-username">By: {idea.username}</p>

        
        <div className="idea-actions">
          <button className="like-button" onClick={() => handleLike(idea.titolo)}>
            <FaThumbsUp /> Like ({idea.likes})
          </button>
          <button className="dislike-button" onClick={() => handleDislike(idea.titolo)}>
            <FaThumbsDown /> Dislike ({idea.dislikes})
          </button>
          <button className="comment-button" onClick={() => handleComment(idea)}>
            <FaComment /> Commento
          </button>
        </div>
      </div>
    </div>
  ))}

<div className="pagination-controls">
        <button onClick={prevPage} disabled={currentPage === 1}>
          Precedente
        </button>
        <span>
          Pagina {currentPage} di {Math.ceil(ideas.length / itemsPerPage)}
        </span>
        <button
          onClick={nextPage}
          disabled={currentPage === Math.ceil(ideas.length / itemsPerPage)}
        >
          Successiva
        </button>
      </div>
       </div>
        </div> 
   
    );
  };
  export default Home;