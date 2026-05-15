import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const carsData = [
  { id: 1, title: "Toyota Crown 2023", priceStarting: "$ 39900", priceMonthly: "$650/mo", image: "/images/card-1.jpg" },
  { id: 2, title: "Prius Prime 2023", priceStarting: "$ 39900", priceMonthly: "$450/mo", image: "/images/card-2.jpg" },
  { id: 3, title: "Toyota Prius 2023", priceStarting: "$ 39900", priceMonthly: "$400/mo", image: "/images/card-3.jpg" },
  { id: 4, title: "Hyundai Kona 2023", priceStarting: "$ 39900", priceMonthly: "$510/mo", image: "/images/card-4.jpg" },
  { id: 5, title: "Chevrolet Silverado", priceStarting: "$ 39900", priceMonthly: "$1,032/mo", image: "/images/card-8.jpg" },
  { id: 6, title: "Honda CR-V 2023", priceStarting: "$ 39900", priceMonthly: "$591/mo", image: "/images/card-9.jpg" },
  { id: 7, title: "Hyundai Tucson", priceStarting: "$ 39900", priceMonthly: "$528/mo", image: "/images/card-10.jpg" }
];

const CarDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('specs');

  // Find the car in the array by ID (useParams gives a string, so we convert it)
  const car = carsData.find(c => c.id === parseInt(id));

  if (!car) {
    return (
      <main className="main" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2 className="section-title">Car details not found</h2>
        <Link to="/new-cars" className="form__btn" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '20px' }}>
          RETURN TO INVENTORY
        </Link>
      </main>
    );
  }

  return (
    <main className="main">
      <section className="car-details" style={{ padding: '50px 0', paddingBottom: '100px' }}>
        <div className="container">
          <Link to="/new-cars" style={{ display: 'inline-block', marginBottom: '30px', color: '#151515', textDecoration: 'none', fontWeight: 'bold' }}>
            &larr; Back to Inventory
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px' }}>
            
            {/* Left Column: Image */}
            <div style={{ flex: '1 1 500px' }}>
              <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                <img src={car.image} alt={car.title} style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
              </div>
            </div>

            {/* Right Column: Info & Tabs */}
            <div style={{ flex: '1 1 400px' }}>
              <h1 className="section-title" style={{ paddingBottom: '10px', margin: '0' }}>{car.title}</h1>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '20px', marginBottom: '40px' }}>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#151515', margin: 0 }}>{car.priceStarting}</p>
                <p style={{ fontSize: '18px', color: '#0066FF', fontWeight: 'bold', margin: 0 }}>{car.priceMonthly}</p>
              </div>

              {/* Tabs Navigation */}
              <div style={{ display: 'flex', borderBottom: '2px solid #E5E5E5', marginBottom: '30px' }}>
                <button 
                  onClick={() => setActiveTab('specs')}
                  style={{
                    padding: '10px 20px',
                    background: 'none',
                    border: 'none',
                    borderBottom: activeTab === 'specs' ? '2px solid #0066FF' : '2px solid transparent',
                    color: activeTab === 'specs' ? '#0066FF' : '#555',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    marginBottom: '-2px',
                    transition: 'all 0.3s'
                  }}
                >
                  Specifications
                </button>
                <button 
                  onClick={() => setActiveTab('features')}
                  style={{
                    padding: '10px 20px',
                    background: 'none',
                    border: 'none',
                    borderBottom: activeTab === 'features' ? '2px solid #0066FF' : '2px solid transparent',
                    color: activeTab === 'features' ? '#0066FF' : '#555',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    marginBottom: '-2px',
                    transition: 'all 0.3s'
                  }}
                >
                  Features
                </button>
                <button 
                  onClick={() => setActiveTab('terms')}
                  style={{
                    padding: '10px 20px',
                    background: 'none',
                    border: 'none',
                    borderBottom: activeTab === 'terms' ? '2px solid #0066FF' : '2px solid transparent',
                    color: activeTab === 'terms' ? '#0066FF' : '#555',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    marginBottom: '-2px',
                    transition: 'all 0.3s'
                  }}
                >
                  Lease Terms
                </button>
              </div>

              {/* Tabs Content Area */}
              <div style={{ minHeight: '200px' }}>
                {activeTab === 'specs' && (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    <li style={{ padding: '15px 0', borderBottom: '1px solid #EEE', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#555' }}>Engine</span>
                      <strong style={{ color: '#151515', textAlign: 'right' }}>2.5L</strong>
                    </li>
                    <li style={{ padding: '15px 0', borderBottom: '1px solid #EEE', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#555' }}>Horsepower</span>
                      <strong style={{ color: '#151515', textAlign: 'right' }}>236 hp</strong>
                    </li>
                    <li style={{ padding: '15px 0', borderBottom: '1px solid #EEE', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#555' }}>Fuel Economy</span>
                      <strong style={{ color: '#151515', textAlign: 'right' }}>41 MPG</strong>
                    </li>
                  </ul>
                )}

                {activeTab === 'features' && (
                  <ul style={{ listStyleType: 'disc', paddingLeft: '20px', lineHeight: '2.2', color: '#151515' }}>
                    <li>Premium Leather Seats</li>
                    <li>Panoramic Sunroof</li>
                    <li>Advanced Driver Assist System</li>
                    <li>12.3-inch Touchscreen Display</li>
                    <li>Wireless Apple CarPlay & Android Auto</li>
                  </ul>
                )}

                {activeTab === 'terms' && (
                  <div style={{ backgroundColor: '#F9F9F9', padding: '30px', borderRadius: '8px', borderLeft: '4px solid #0066FF' }}>
                    <p style={{ color: '#333', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                      Lease this {car.title} for {car.priceMonthly} for 36 months with $2,999 due at signing. 
                      Offer includes 10,000 miles per year. Taxes, title, and license fees are extra. 
                      Subject to credit approval.
                    </p>
                    <Link to="/contacts" className="form__btn" style={{ display: 'inline-block', textDecoration: 'none', padding: '10px 30px' }}>
                      APPLY FOR LEASE
                    </Link>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CarDetails;
