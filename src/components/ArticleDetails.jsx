import React from 'react';
import { useParams, Link } from 'react-router-dom';

const articlesData = {
  'toyota-guide': {
    title: 'An easier way to buy your next Toyota',
    image: '/images/blog-1.jpg',
    intro: 'The car buying process has evolved. No longer do you need to spend countless hours haggling at a dealership. With modern online tools and D&M Leasing, acquiring your next Toyota is as simple as clicking a button from the comfort of your home.',
    tips: [
      'Research Online: Use our digital showroom to compare models, trims, and prices.',
      'Evaluate Your Trade-in: Get an instant online estimate for your current vehicle.',
      'Flexible Financing: Explore lease terms tailored to your monthly budget.',
      'Home Delivery: Have your new Toyota delivered straight to your driveway.'
    ],
    conclusion: 'Embrace the future of car shopping. By taking advantage of our seamless online process, you save time, avoid stress, and get exactly the car you want at a price you love. Start your journey with D&M Leasing today.'
  },
  'pet-roadtrip': {
    title: 'A Guide to Road-Tripping With Pets',
    image: '/images/blog-2.jpg',
    intro: 'There is nothing quite like hitting the open road, and bringing your furry best friend along makes the adventure even better. However, traveling with pets requires extra planning to ensure their safety and comfort throughout the journey.',
    tips: [
      'Safety First: Always use a crash-tested pet harness or a securely fastened crate.',
      'Pack Essentials: Bring plenty of water, a collapsible bowl, their favorite toys, and extra food.',
      'Frequent Breaks: Stop every couple of hours to let them stretch their legs and relieve themselves.',
      'Never Leave Them Alone: Car temperatures can rise rapidly; never leave a pet unattended in a vehicle.'
    ],
    conclusion: 'With a little preparation, road-tripping with your pet can be a deeply rewarding experience that creates lifelong memories. Keep their safety a priority, take it slow, and enjoy the ride together!'
  }
};

const ArticleDetails = () => {
  const { id } = useParams();
  const article = articlesData[id];

  if (!article) {
    return (
      <main className="main" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2 className="section-title">Article not found</h2>
        <Link to="/" className="form__btn" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '20px' }}>
          RETURN TO HOME
        </Link>
      </main>
    );
  }

  return (
    <main className="main" style={{ backgroundColor: '#fff' }}>
      <article style={{ paddingBottom: '100px' }}>
        
        {/* Контейнер тепер обгортає ВСЕ, включаючи картинку */}
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto', paddingTop: '40px' }}>
          
          <Link to="/new-cars" style={{ color: '#0066FF', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block', marginBottom: '25px' }}>
            &larr; Back to Catalog
          </Link>

          {/* ЗАГОЛОВОК ТЕПЕР ВГОРІ */}
          <h1 className="section-title" style={{ 
            fontSize: '42px', 
            lineHeight: '1.2', 
            marginBottom: '30px', 
            textAlign: 'left', 
            textTransform: 'none' 
          }}>
            {article.title}
          </h1>

          {/* КАРТИНКА: тепер вона всередині контейнера і має ідеальні пропорції */}
          <div style={{ 
            width: '100%', 
            aspectRatio: '16 / 9', // Це сучасний стандарт, щоб картинка не "пливла"
            overflow: 'hidden', 
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
            marginBottom: '40px'
          }}>
            <img 
              src={article.image} 
              alt={article.title} 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                display: 'block'
              }} 
            />
          </div>

          {/* ТЕКСТ СТАТТІ */}
          <div style={{ fontSize: '18px', color: '#333', lineHeight: '1.8' }}>
            <section style={{ marginBottom: '40px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '15px', color: '#151515' }}>Introduction</h2>
              <p style={{ margin: 0 }}>{article.intro}</p>
            </section>

            <section style={{ marginBottom: '40px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '15px', color: '#151515' }}>Key Tips</h2>
              <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: '#151515', margin: 0 }}>
                {article.tips.map((tip, index) => {
                  const [boldPart, rest] = tip.split(': ');
                  return (
                    <li key={index} style={{ marginBottom: '15px' }}>
                      <strong>{boldPart}:</strong> {rest}
                    </li>
                  );
                })}
              </ul>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '15px', color: '#151515' }}>Conclusion</h2>
              <p style={{ margin: 0 }}>{article.conclusion}</p>
            </section>
          </div>

          <div style={{ textAlign: 'center', borderTop: '1px solid #E5E5E5', paddingTop: '40px' }}>
            <Link to="/new-cars" className="form__btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
              BACK TO CATALOG
            </Link>
          </div>

        </div>
      </article>
    </main>
  );
};

export default ArticleDetails;