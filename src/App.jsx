import React, { useState } from 'react';
import Navbar from './pages/Navbar';
import Home from './pages/Home';
import Models from './pages/Models';
import Login from './pages/login';
import Contact from './pages/Contact';
import CarDetail from './pages/Cardetail';
import { carsData } from './data/carsData';
import './App.css';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCar, setSelectedCar] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleCarSelect = (car) => {
    setSelectedCar(car);
    setCurrentPage('car-detail');
  };

  const handleLogin = (credentials) => {
    if (credentials.email && credentials.password) {
      setIsLoggedIn(true);
      setCurrentPage('home');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home cars={carsData} onCarSelect={handleCarSelect} />;
      case 'models':
        return <Models cars={carsData} onCarSelect={handleCarSelect} />;
      case 'login':
        return <Login onLogin={handleLogin} isLoggedIn={isLoggedIn} />;
      case 'contact':
        return <Contact />;
      case 'car-detail':
        return <CarDetail car={selectedCar} onBack={() => setCurrentPage('models')} />;
      default:
        return <Home cars={carsData} onCarSelect={handleCarSelect} />;
    }
  };

  return (
    <div className="app">
      <Navbar 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />
  {renderPage()}
    </div>
  );
};

export default App;