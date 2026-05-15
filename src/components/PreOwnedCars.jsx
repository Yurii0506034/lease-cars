import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Додаємо Link для правильного переходу

const preOwnedCarsData = [
  { id: 1, title: "Toyota Camry 2020", priceStarting: "$ 22500", priceMonthly: "$350/mo", image: "/images/card-1.jpg", categoryId: "content-1" },
  { id: 2, title: "Honda Civic 2019", priceStarting: "$ 19900", priceMonthly: "$299/mo", image: "/images/card-2.jpg", categoryId: "content-1" },
  { id: 3, title: "Ford Escape 2021", priceStarting: "$ 24900", priceMonthly: "$380/mo", image: "/images/card-8.jpg", categoryId: "content-2" },
  { id: 4, title: "Nissan Rogue 2020", priceStarting: "$ 23900", priceMonthly: "$360/mo", image: "/images/card-9.jpg", categoryId: "content-3" },
  { id: 5, title: "Hyundai Elantra 2021", priceStarting: "$ 20500", priceMonthly: "$310/mo", image: "/images/card-4.jpg", categoryId: "content-1" },
  { id: 6, title: "Chevrolet Equinox 2019", priceStarting: "$ 21900", priceMonthly: "$340/mo", image: "/images/card-10.jpg", categoryId: "content-3" },
];

const PreOwnedCars = () => {
  const [activeTab, setActiveTab] = useState('content-1');

  const filteredCars = preOwnedCarsData.filter(car => car.categoryId === activeTab);

  return (
    <main className="main">
      <section className="choose">
        <div className="container">
          <h2 className="section-title">
            Pre-Owned Cars
          </h2>
          <div className="tabs">
            <div className="tabs__btn">
              <button 
                className={`tabs__btn-item ${activeTab === 'content-1' ? 'tabs__btn-item--active' : ''}`} 
                onClick={() => setActiveTab('content-1')}
              >
                Sedans
              </button>
              <button 
                className={`tabs__btn-item ${activeTab === 'content-2' ? 'tabs__btn-item--active' : ''}`} 
                onClick={() => setActiveTab('content-2')}
              >
                Trucks
              </button>
              <button 
                className={`tabs__btn-item ${activeTab === 'content-3' ? 'tabs__btn-item--active' : ''}`} 
                onClick={() => setActiveTab('content-3')}
              >
                SUVs
              </button>
            </div>
            <div className="tabs__content">
              <div className="tabs__content-item tabs__content-item--active">
                {filteredCars.length > 0 ? (
                  filteredCars.map((car) => (
                    // 1. Робимо картку Flex-контейнером і задаємо їй 100% висоти
                    <div 
                      className="card" 
                      key={car.id} 
                      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                    >
                      {/* 2. Фіксуємо висоту фото, щоб різні пропорції картинок не ламали дизайн */}
                      <img 
                        className="card__img" 
                        src={car.image} 
                        alt={car.title} 
                        style={{ height: '200px', width: '100%', objectFit: 'cover' }} 
                      />
                      
                      {/* 3. Додаємо flexGrow: 1, щоб цей блок займав весь вільний простір, штовхаючи кнопку вниз */}
                      <div className="card__content" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <h4 className="card__title">{car.title}</h4>
                        <p className="card__text">starting from {car.priceStarting}</p>
                        
                        {/* marginTop: 'auto' притискає ціну до низу контентного блоку */}
                        <p className="card__price" style={{ marginTop: 'auto' }}>{car.priceMonthly}</p>
                      </div>
                      
                      {/* Замінили <a> на <Link> */}
                      <Link to={`/car-details/${car.id}`} className="card__link">
                        see details
                      </Link>
                    </div>
                  ))
                ) : (
                  <p style={{ textAlign: 'center', width: '100%', padding: '50px 0' }}>No cars found in this category.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PreOwnedCars;