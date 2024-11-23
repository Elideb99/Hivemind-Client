import { useEffect, useState, useContext } from 'react';
import './Home.css';
import { FaPlus,FaHome,FaUser,FaThumbsUp, FaThumbsDown, FaComment,FaCog } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import FilterButtons from './FilterButtons';
import { AuthContext } from '../AuthContext';




function Home() {
  
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]); 
  const [currentPage, setCurrentPage] = useState(1); // Stato per la pagina corrente
  const itemsPerPage = 10; // Numero massimo di elementi per pagina

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = ideas.slice(indexOfFirstItem, indexOfLastItem);
  const [setFilteredIdeas] = useState([]);
  const { user } = useContext(AuthContext);

  const [menuVisible, setMenuVisible] = useState(false); // Stato per il menu a tendina
  const toggleMenu = () => setMenuVisible((prev) => !prev);




  // Funzioni per cambiare pagina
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
      state: user, // Passa i dati del contesto
    });
} /*else {
  alert('Devi essere loggato per accedere al profilo.');
  navigate('/login'); // Reindirizza al login se non autenticato
}*/
}

const handleComment=(idea) => {

  navigate(`/commentpage`, {
    state: { titolo:idea.titolo,descrizione: idea.descrizione, username: idea.username },
  });
}

const handleFilterChange = (filterType) => {
  /*if (filterType === 'popular') {
      setFilteredIdeas(ideas.sort((a, b) => b.likes - a.likes));
  } else if (filterType === 'unpopular') {
      setFilteredIdeas(ideas.sort((a, b) => a.likes - b.likes));
  }*/
  
  let url = '';
    if (filterType === 'popular') {
      url = 'http://localhost:8080/popular'; // URL per ottenere le idee popolari
    } else if (filterType === 'unpopular') {
      url = 'http://localhost:8080/unpopular'; // URL per ottenere le idee impopolari
    }

    // Chiamata al backend per ottenere le idee filtrate
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Errore nel recupero delle idee');
        }
        return response.json();
      })
      .then((data) => setIdeas(data)) // Aggiorna lo stato con i dati ricevuti
      .catch((error) => console.error('Errore:', error));

  setMenuVisible(false); // Nascondi il menu dopo il clic
  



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
      // Aggiorna lo stato delle idee
      setIdeas((prevIdeas) =>
        prevIdeas.map((idea) =>
          idea.titolo === titolo ? { ...idea, likes: updatedIdea.likes } // Aggiorna solo il campo necessario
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
      // Aggiorna lo stato delle idee
      setIdeas((prevIdeas) =>
        prevIdeas.map((idea) =>
          idea.titolo === titolo ? { ...idea, dislikes: updatedIdea.dislikes } // Aggiorna solo il campo necessario
          : idea
        )
      );
    })
    .catch((error) => console.error('Errore:', error));
};



useEffect(() => {
  fetch('http://localhost:8080/ideadto/get-all') // Cambia con l'URL del tuo backend
    .then((response) => {
      if (!response.ok) {
        throw new Error('Errore nel recupero delle idee');
      }
      return response.json();
    })
    .then((data) => setIdeas(data)) // Imposta lo stato con i dati ricevuti
    .catch((error) => console.error('Errore:', error));
}, []);






    return (
      <div className="wrapper home">
        <p className="title">HiveMind</p> 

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

      {currentItems.map((idea, index) => (
  <div key={index} className="idea-item">
    <img
      src="./Images/user.png" // Immagine di default
      alt="Default"
      className="idea-image"
    />
    <div className="idea-content">
      <h3 className="idea-title">{idea.titolo}</h3>
      <p className="idea-description">{idea.descrizione}</p>
      <p className="idea-username">By: {idea.username}</p>


      <div className="idea-actions">
        <button className="like-button"  onClick={() => handleLike(idea.titolo)}>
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
   
    );
  }
  export default Home;