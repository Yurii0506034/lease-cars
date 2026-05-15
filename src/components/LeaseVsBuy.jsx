import React from 'react';
import { Link } from 'react-router-dom';

const LeaseVsBuy = () => {
  return (
    <main className="main">
      <section className="contacts" style={{ paddingBottom: '50px' }}>
        <div className="container">
          <h2 className="section-title contacts__title">Lease vs Buy</h2>
          <p className="contacts__text">
            Make the right decision for your lifestyle. Here is a breakdown of the pros and cons of both options.
          </p>
        </div>
      </section>

      <section className="how-does" style={{ paddingTop: '50px', paddingBottom: '150px' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center' }}>
            
            <div style={{ flex: '1 1 400px', border: '1px solid #0066FF', padding: '40px', borderRadius: '8px' }}>
              <h3 className="how__does-title" style={{ paddingTop: 0, textAlign: 'center', color: '#0066FF', marginBottom: '30px' }}>Leasing</h3>
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', lineHeight: '1.8' }}>
                <li><strong>Lower Monthly Payments:</strong> You only pay for the depreciation of the vehicle during the lease term.</li>
                <li><strong>Always Drive a New Car:</strong> Upgrade to the latest model every 2-3 years.</li>
                <li><strong>Warranty Coverage:</strong> Most lease terms are covered by the manufacturer's bumper-to-bumper warranty.</li>
                <li><strong>Mileage Limits:</strong> You must stay within a pre-agreed annual mileage limit.</li>
                <li><strong>No Ownership:</strong> You return the vehicle at the end of the lease, building no equity.</li>
              </ul>
            </div>

            <div style={{ flex: '1 1 400px', border: '1px solid #151515', padding: '40px', borderRadius: '8px' }}>
              <h3 className="how__does-title" style={{ paddingTop: 0, textAlign: 'center', marginBottom: '30px' }}>Buying</h3>
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', lineHeight: '1.8' }}>
                <li><strong>Total Ownership:</strong> Once the loan is paid off, the car is 100% yours.</li>
                <li><strong>No Mileage Limits:</strong> Drive as much as you want without penalty fees.</li>
                <li><strong>Customization:</strong> Modify your car exactly how you want it.</li>
                <li><strong>Higher Monthly Payments:</strong> You are paying for the entire cost of the vehicle.</li>
                <li><strong>Maintenance Costs:</strong> You are responsible for all repairs once the warranty expires.</li>
              </ul>
            </div>

          </div>
          
          <div style={{ textAlign: 'center', marginTop: '70px' }}>
            <Link to="/new-cars" className="form__btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
              FIND A CAR
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LeaseVsBuy;
