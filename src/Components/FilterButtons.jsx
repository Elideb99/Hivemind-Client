import { useState } from 'react';
import React from 'react';


function FilterButtons({ onFilterChange }) {
    const [dropdownVisible, setDropdownVisible] = useState(false);

    const toggleDropdown = () => {
        setDropdownVisible(!dropdownVisible);
    };

    const handleFilter = (filterType) => {
        setDropdownVisible(false); // Nasconde il dropdown dopo aver selezionato
        onFilterChange(filterType); // Chiama la funzione per filtrare
    };

    return (
        <div className="filter-buttons">
            <button className="filter-button" onClick={toggleDropdown}>
                Filtra
            </button>
            <div className={`filter-dropdown ${dropdownVisible ? 'show' : ''}`}>
                <button onClick={() => handleFilter('popular')}>Popular</button>
                <button onClick={() => handleFilter('unpopular')}>Unpopular</button>
            </div>
        </div>
    );
}

export default FilterButtons;
