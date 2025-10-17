import { useState } from 'react';
import './Models.css';

const Models = ({ cars, onCarSelect }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const filteredCars = cars.filter(car => {
    if (filter === 'all') return true;
    return car.type === filter;
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'price') {
      const priceA = parseInt(a.price.replace(/[₹,]/g, ''));
      const priceB = parseInt(b.price.replace(/[₹,]/g, ''));
      return priceB - priceA;
    }
    if (sortBy === 'horsepower') {
      const hpA = parseInt(a.specs.horsepower);
      const hpB = parseInt(b.specs.horsepower);
      return hpB - hpA;
    }
    return 0;
  });

  return (
    <div className="models-page">
      <div className="models-hero full-width">
        <div className="container">
          <h1 className="page-title fade-in-up">Premium Car Collection</h1>
          <p className="page-subtitle fade-in-up">
            Discover our exclusive range of high-performance vehicles
          </p>
        </div>
      </div>

      <div className="models-content full-width">
        <div className="container">
          {/* Filters and Sorting */}
          <div className="filters-section slide-in-left">
            <div className="filter-group">
              <label>Filter by:</label>
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="all">All Cars</option>
                <option value="supercar">Supercars</option>
                <option value="hypercar">Hypercars</option>
                <option value="sports">Sports Cars</option>
                <option value="luxury">Luxury Cars</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Sort by:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="horsepower">Horsepower</option>
              </select>
            </div>
          </div>

          {/* Cars Grid */}
          <div className="models-grid">
            {sortedCars.map((car, index) => (
              <div 
                key={car.id}
                className="model-card zoom-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => onCarSelect(car)}
              >
                <div className="model-image">
                  <img src={car.image} alt={car.name} />
                  <div className="model-overlay">
                    <button className="btn-quick-view">
                      <i className="fas fa-eye"></i>
                      Quick View
                    </button>
                  </div>
                </div>
                
                <div className="model-info">
                  <h3 className="model-name">{car.name}</h3>
                  <div className="model-price">{car.price}</div>
                  
                  <div className="model-specs">
                    <div className="spec-item">
                      <i className="fas fa-horse-head"></i>
                      <span>{car.specs.horsepower}</span>
                    </div>
                    <div className="spec-item">
                      <i className="fas fa-tachometer-alt"></i>
                      <span>{car.specs.topSpeed}</span>
                    </div>
                    <div className="spec-item">
                      <i className="fas fa-bolt"></i>
                      <span>{car.specs.acceleration}</span>
                    </div>
                  </div>
                  
                  <div className="model-actions">
                    <button className="btn-details">
                      View Details <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Models;