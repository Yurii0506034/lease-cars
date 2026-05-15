import React from 'react';
import { Link } from 'react-router-dom';

const Finance = () => {
  return (
    <main className="main">
      <section className="contacts" style={{ paddingBottom: '50px' }}>
        <div className="container">
          <h2 className="section-title contacts__title">Finance Your Lease</h2>
          <p className="contacts__text">
            We make it easy to get behind the wheel. Learn about our flexible financing options.
          </p>
        </div>
      </section>

      <section className="why-lease" style={{ paddingTop: '50px' }}>
        <div className="container">
          <ul className="why-lease__list">
            <li className="why-lease__item">
              <h3 className="why-lease__item-title">Competitive Rates</h3>
              <p className="why-lease__item-text">
                Our close relationships with top lenders allow us to offer highly competitive lease rates.
              </p>
            </li>
            <li className="why-lease__item">
              <h3 className="why-lease__item-title">Flexible Terms</h3>
              <p className="why-lease__item-text">
                Choose the lease term and mileage allowance that best fits your lifestyle and budget.
              </p>
            </li>
            <li className="why-lease__item">
              <h3 className="why-lease__item-title">Quick Approvals</h3>
              <p className="why-lease__item-text">
                Our streamlined credit application process means you can get approved in minutes.
              </p>
            </li>
            <li className="why-lease__item">
              <h3 className="why-lease__item-title">All Credit Types</h3>
              <p className="why-lease__item-text">
                Whether you have perfect credit or are rebuilding, we work hard to find a solution for you.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="contacts" style={{ paddingTop: '50px' }}>
        <div className="container">
          <h2 className="section-title contacts__title">Contact Our Finance Team</h2>
          <p className="contacts__text" style={{ paddingBottom: '30px' }}>
            Have questions about your credit or lease options? Reach out to us directly.
          </p>
          <div style={{ textAlign: 'center' }}>
            <Link to="/contacts" className="form__btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
              GET IN TOUCH
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Finance;
