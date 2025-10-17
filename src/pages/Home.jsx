import  { useState, useEffect } from 'react';
import './Home.css';

const Home = ({ cars, onCarSelect }) => {
  const featuredCars = cars.slice(0, 3);

  const [src1, setSrc1] = useState(featuredCars[0]?.image); // initial image
  const [ran, setRan] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const newRan = Math.floor(Math.random() * cars.length); // random index
      setRan(newRan);
      setSrc1(cars[newRan].image);
    }, 5000);

    return () => clearInterval(interval); // cleanup
  }, [cars]);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero full-width">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text fade-in-up">
              <h1>Discover Ultimate Driving Excellence</h1>
              <p>Experience the world's most luxurious and high-performance vehicles.</p>
              <div className="hero-buttons">
                <button className="btn-primary" onClick={() => onCarSelect(featuredCars[0])}>
                  Explore Models
                </button>
                <button className="btn-secondary">
                  Book Test Drive
                </button>
              </div>
            </div>
            <div className="hero-visual zoom-in">
              <img 
                src={src1} 
                alt="Luxury Car" 
                className="hero-car-image" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="featured-cars full-width">
        <div className="container">
          <h2 className="section-title">Featured Supercars</h2>
          <div className="cars-grid">
            {featuredCars.map((car, index) => (
              <div 
                key={car.id} 
                className="car-card slide-in-left"
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={() => onCarSelect(car)}
              >
                <div className="car-image">
                  <img src={car.image} alt={car.name} />
                  <div className="car-overlay">
                    <button className="btn-quick-view">
                      <i className="fas fa-eye"></i>
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="car-info">
                  <h3 className="car-name">{car.name}</h3>
                  <div className="car-price">{car.price}</div>
                  <div className="car-specs">
                    <div className="spec">
                      <i className="fas fa-tachometer-alt"></i>
                      <span>{car.specs.horsepower}</span>
                    </div>
                    <div className="spec">
                      <i className="fas fa-rocket"></i>
                      <span>{car.specs.acceleration}</span>
                    </div>
                  </div>
                  <button className="btn-view-details">
                    View Details <i className="fas fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features full-width">
        <div className="container">
          <h2 className="section-title">Why Choose Ram Motors</h2>
          <div className="features-grid">
            <div className="feature-card slide-in-right">
              <i className="fas fa-shield-alt"></i>
              <h3>Premium Warranty</h3>
              <p>Comprehensive coverage for complete peace of mind</p>
            </div>
            <div className="feature-card slide-in-right" style={{ animationDelay: '0.2s' }}>
              <i className="fas fa-tools"></i>
              <h3>Expert Service</h3>
              <p>Factory-trained technicians and genuine parts</p>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;