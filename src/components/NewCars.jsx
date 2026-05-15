import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const carsData = [
  { id: 1, title: "Toyota Crown 2023", priceStarting: "$ 39900", priceMonthly: "$650/mo", image: "/images/card-1.jpg", categoryId: "content-1" },
  { id: 2, title: "Prius Prime 2023", priceStarting: "$ 39900", priceMonthly: "$450/mo", image: "/images/card-2.jpg", categoryId: "content-1" },
  { id: 3, title: "Toyota Prius 2023", priceStarting: "$ 39900", priceMonthly: "$400/mo", image: "/images/card-3.jpg", categoryId: "content-1" },
  { id: 4, title: "Hyundai Kona 2023", priceStarting: "$ 39900", priceMonthly: "$510/mo", image: "/images/card-4.jpg", categoryId: "content-1" },
  { id: 5, title: "Chevrolet Silverado", priceStarting: "$ 39900", priceMonthly: "$1,032/mo", image: "/images/card-8.jpg", categoryId: "content-2" },
  { id: 6, title: "Honda CR-V 2023", priceStarting: "$ 39900", priceMonthly: "$591/mo", image: "/images/card-9.jpg", categoryId: "content-3" },
  { id: 7, title: "Hyundai Tucson", priceStarting: "$ 39900", priceMonthly: "$528/mo", image: "/images/card-10.jpg", categoryId: "content-3" },
];

const NewCars = () => {
  const [activeTab, setActiveTab] = useState('content-1');
  const filteredCars = carsData.filter(car => car.categoryId === activeTab);

  return (
    <main className="main">
      <section className="choose">
        <div className="container">
          <h2 className="section-title">Choose your car</h2>
          
          <div className="tabs">
            <div className="tabs__btn">
              {['Car and Minivan', 'Trucks', 'Crossovers & SUVs', 'Electrified'].map((label, index) => (
                <button 
                  key={index}
                  className={`tabs__btn-item ${activeTab === `content-${index + 1}` ? 'tabs__btn-item--active' : ''}`} 
                  onClick={() => setActiveTab(`content-${index + 1}`)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="tabs__content">
              {filteredCars.length > 0 ? (
                <div className="tabs__content-item tabs__content-item--active">
                  {filteredCars.map((car) => (
                    <div className="card" key={car.id}>
                      <img className="card__img" src={car.image} alt={car.title} />
                      <div className="card__content">
                        <h4 className="card__title">{car.title}</h4>
                        <p className="card__text">starting from {car.priceStarting}</p>
                        <p className="card__price">{car.priceMonthly}</p>
                      </div>
                      <Link to={`/car-details/${car.id}`} className="card__link">
                        see details
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ 
                  gridColumn: '1 / -1', 
                  width: '100%', 
                  padding: '80px 20px',
                  display: 'flex',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    maxWidth: '500px',
                    textAlign: 'center',
                    border: '1px solid #eee',
                    padding: '40px',
                    borderRadius: '20px',
                    backgroundColor: '#fafafa'
                  }}>
                    <h3 style={{ fontSize: '24px', marginBottom: '15px', color: '#151515' }}>Coming Soon</h3>
                    <p style={{ color: '#707070', lineHeight: '1.6', marginBottom: '25px' }}>
                      We are currently updating our {activeTab === 'content-4' ? 'Electrified' : 'inventory'} catalog. 
                    </p>
                    <button 
                      onClick={() => setActiveTab('content-1')}
                      style={{
                        padding: '12px 30px',
                        backgroundColor: '#151515',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        textTransform: 'uppercase',
                        fontSize: '12px',
                        letterSpacing: '1px'
                      }}
                    >
                      View All Cars
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      
      <section className="blog">
        <div className="container">
          <div className="blog__items">
            {/* Стаття 1 */}
            <div className="blog__item">
              <img className="blog__item-img" src="/images/blog-1.jpg" alt="" />
              <h4 className="blog__item-title">An easier way to buy your next Toyota</h4>
              <Link to="/article/toyota-guide" className="blog__item-link">more</Link>
            </div>
            
            {/* Стаття 2 */}
            <div className="blog__item">
              <img className="blog__item-img" src="/images/blog-2.jpg" alt="" />
              <h4 className="blog__item-title">A Guide to Road-Tripping With Pets</h4>
              <Link to="/article/pet-roadtrip" className="blog__item-link">more</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NewCars;