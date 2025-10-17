
import './CarDetail.css';

const CarDetail = ({ car, onBack }) => {
  if (!car) {
    return (
      <div className="car-detail full-width">
        <div className="container">
          <button onClick={onBack} className="back-btn">
            <i className="fas fa-arrow-left"></i>
            Back to Models
          </button>
          <div className="error-message">
            <h2>Car not found</h2>
            <p>Please select a valid car from the models page.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="center">
    <div className="car-detail full-width">
      <div className="container">
        <button onClick={onBack} className="back-btn">
          <i className="fas fa-arrow-left"></i>
          Back to Models
        </button>

        <div className="detail-content zoom-in">
          <div className="car-visual">
            <div className="car-image-large">
              <img src={car.image} alt={car.name} />
            </div>
            
          </div>

          <div className="car-info-detail">
            <h1 className="car-title">{car.name}</h1>
            <div className="car-price-large">{car.price}</div>
            
            <div className="car-description">
              <p>{car.description}</p>
            </div>

            <div className="specifications">
              <h3>Technical Specifications</h3>
              <div className="specs-grid">
                <div className="spec-detail">
                  <i className="fas fa-cog"></i>
                  <div>
                    <span className="spec-label">Engine</span>
                    <span className="spec-value">{car.specs.engine}</span>
                  </div>
                </div>
                <div className="spec-detail">
                  <i className="fas fa-horse-head"></i>
                  <div>
                    <span className="spec-label">Horsepower</span>
                    <span className="spec-value">{car.specs.horsepower}</span>
                  </div>
                </div>
                <div className="spec-detail">
                  <i className="fas fa-tachometer-alt"></i>
                  <div>
                    <span className="spec-label">Top Speed</span>
                    <span className="spec-value">{car.specs.topSpeed}</span>
                  </div>
                </div>
                <div className="spec-detail">
                  <i className="fas fa-bolt"></i>
                  <div>
                    <span className="spec-label">Acceleration</span>
                    <span className="spec-value">{car.specs.acceleration}</span>
                  </div>
                </div>
                <div className="spec-detail">
                  <i className="fas fa-cogs"></i>
                  <div>
                    <span className="spec-label">Transmission</span>
                    <span className="spec-value">{car.specs.transmission}</span>
                  </div>
                </div>
                <div className="spec-detail">
                  <i className="fas fa-gas-pump"></i>
                  <div>
                    <span className="spec-label">Fuel Type</span>
                    <span className="spec-value">{car.specs.fuelType}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="features-list">
              <h3>Key Features</h3>
              <div className="features-grid">
                {car.features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <i className="fas fa-check"></i>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-primary btn-large">
                <i className="fas fa-calendar-check"></i>
                Schedule Test Drive
              </button>
              <button className="btn-secondary btn-large">
                <i className="fas fa-file-invoice-dollar"></i>
                Request Quote
              </button>
              <button className="btn-outline btn-large">
                <i className="fas fa-heart"></i>
                Add to Favorites
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default CarDetail;