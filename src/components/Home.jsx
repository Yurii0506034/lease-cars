import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const Home = () => {
  return (
    <main className="main">
      {/* Секція TOP зі слайдером */}
      <section className="top" style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <h1 className="title">
            Leasing From D&M
          </h1>
          <Link to="/new-cars" className="top__link">
            FIND A CAR
          </Link>
        </div>

        <div className="slider" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            style={{ width: '100%', height: '100%' }}
          >
            <SwiperSlide>
              <img src="/images/slide-1.jpg" alt="Slide 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/images/slide-2.jpg" alt="Slide 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/images/slide-3.jpg" alt="Slide 3" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </SwiperSlide>
            <SwiperSlide>
              <img src="/images/slide-4.1.jpg" alt="Slide 4" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </SwiperSlide>
          </Swiper>
        </div>
        
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.3)', zIndex: 1 }}></div>
      </section>

      {/* Секція Why Lease */}
      <section className="why-lease">
        <div className="container">
          <h2 className="section-title">
            Why Lease with D&M?
          </h2>
          <ul className="why-lease__list">
            <li className="why-lease__item">
              <img className="why-lease__item-img" src="/images/why-lease-1.svg" alt="" />
              <h3 className="why-lease__item-title">Top Dealers</h3>
              <p className="why-lease__item-text">
                TrueCar Certified Dealers compete for your business by providing discounted pricing on in-stock inventory.
              </p>
            </li>
            <li className="why-lease__item">
              <img className="why-lease__item-img" src="/images/why-lease-2.svg" alt="" />
              <h3 className="why-lease__item-title">Discounted Pricing</h3>
              <p className="why-lease__item-text">
                View local inventory from the comfort of home and get access to guaranteed savings on the car of your choice.
              </p>
            </li>
            <li className="why-lease__item">
              <img className="why-lease__item-img" src="/images/why-lease-3.svg" alt="" />
              <h3 className="why-lease__item-title">Lower Payments</h3>
              <p className="why-lease__item-text">
                Get discounted pricing when you shop for a car or truck using TrueCar and save on your lease payment.
              </p>
            </li>
            <li className="why-lease__item">
              <img className="why-lease__item-img" src="/images/why-lease-4.svg" alt="" />
              <h3 className="why-lease__item-title">Easy Upgrade</h3>
              <p className="why-lease__item-text">
                Easy to upgrade to the newest vehicle model every few years if you would like to be modern and comfortable
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Секція How Does Leasing Work */}
      <section className="how-does">
        <div className="container">
          <div className="how-does__inner">
            <h2 className="section-title">How Does Leasing Work?</h2>
            <p className="how-does__text">
              Leasing a vehicle is essentially entering into a long term rental agreement for that vehicle. Unlike a traditional car purchase, you don’t actually own the vehicle. Instead, a leasing company purchases the vehicle from the dealer on your behalf and then you make monthly payments to the leasing company for the duration of your lease. Some leases however, do provide the option to purchase the vehicle at the end of the lease.
            </p>
            <h4 className="how__does-title">Similar to a short term car rental, there are rules that define:</h4>
            <ol className="how__does-list">
              <li className="how__does-item">How much you can drive, stated as annual miles (excess miles are charged at a specified rate)</li>
              <li className="how__does-item">Types of damage that you may be liable for at the end of your lease</li>
              <li className="how__does-item">The procedures and costs when you return the vehicle at the end of your lease</li>
            </ol>
            <p className="how-does__text">
              Lease contracts are a commitment and ending them early can be difficult and expensive so it is important to consider your circumstances carefully before you decide.
            </p>
          </div>
        </div>
      </section>

      {/* Секція VIDEO - ТУТ МИ ВСЕ ВИПРАВИЛИ */}
      <section className="video" style={{ padding: '80px 0' }}>
        <div className="container">
          <h2 className="section-title video__title" style={{ marginBottom: '20px' }}>WELCOME TO D&M LEASING</h2>
          <p className="video__text" style={{ marginBottom: '40px', textAlign: 'center' }}>Find out how easy it is to lease from D&M</p>
          
          {/* Гарна обгортка для відео */}
          <div style={{ 
            maxWidth: '1000px', 
            margin: '0 auto', 
            borderRadius: '24px', 
            overflow: 'hidden', 
            boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
            backgroundColor: '#000',
            aspectRatio: '16 / 9' 
          }}>
            <iframe 
              width="100%" 
              height="100%"
              src="https://www.youtube.com/embed/UeTvuyRnU94?rel=0" // ВИПРАВЛЕНЕ ПОСИЛАННЯ
              title="YouTube video player" 
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ display: 'block' }}
            ></iframe>
          </div>
        </div>
      </section>

      {/* Секція Important */}
      <section className="important">
        <div className="container">
          <h2 className="section-title important__title">Important Things to Consider</h2>
          <p className="important__text">
            Depending on your circumstances and what is important to you, a lease could be a great option for your next vehicle. Below are some important factors that may influence your decision.
          </p>
          <ul className="important__list">
            <li className="important__item">
              <img className="important__item-img" src="/images/imp-1.jpg" alt="" />
              <p className="important__item-text">Monthly payments on leases are generally 20% - 30% cheaper than loans</p>
            </li>
            <li className="important__item">
              <img className="important__item-img" src="/images/imp-2.jpg" alt="" />
              <p className="important__item-text">You may be eligible for a tax break if you use the leased vehicle for business purposes</p>
            </li>
            <li className="important__item">
              <img className="important__item-img" src="/images/imp-3.jpg" alt="" />
              <p className="important__item-text">Easy to upgrade to the newest vehicle model every few years</p>
            </li>
            <li className="important__item">
              <img className="important__item-img" src="/images/imp-4.jpg" alt="" />
              <p className="important__item-text">There are often fees charged if you drive more than your lease's mileage allowance</p>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
};

export default Home;