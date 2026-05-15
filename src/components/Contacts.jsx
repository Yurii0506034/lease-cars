import React, { useState } from 'react';

export default function Contacts() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = { name, email, message };
    console.log("Success! Form data submitted:", formData);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="main" style={{ backgroundColor: '#f9f9f9', paddingBottom: '100px' }}>
      
      {/* 
        Додаємо стилі прямо сюди, щоб зробити красиві ефекти при наведенні (hover) 
        та кліку (focus) без створення додаткових CSS файлів.
      */}
      <style>
        {`
          .custom-input {
            width: 100%;
            padding: 18px;
            border: 1px solid #b3b3b3; /* Чіткий сірий контур */
            border-radius: 12px;
            font-size: 16px;
            background-color: #ffffff;
            outline: none;
            transition: all 0.3s ease;
          }
          .custom-input:hover {
            border-color: #0066FF; /* Синій при наведенні мишки */
          }
          .custom-input:focus {
            border-color: #0066FF; /* Синій при натисканні */
            box-shadow: 0 0 0 3px rgba(0, 102, 255, 0.15); /* Легке синє світіння */
          }
        `}
      </style>

      {/* Збільшили paddingTop до 100px, щоб текст опустився нижче хедера */}
      <section className="contacts" style={{ paddingTop: '100px' }}>
        <div className="container">
          
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '15px' }}>
            Contact Us
          </h2>
          <p style={{ textAlign: 'center', color: '#707070', marginBottom: '50px', fontSize: '18px' }}>
            Feel free to contact us with questions, potential partnerships or media inquiries
          </p>

          <div style={{
            maxWidth: '750px',
            margin: '0 auto',
            backgroundColor: '#ffffff',
            padding: '50px',
            borderRadius: '24px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.06)'
          }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {/* Обертаємо інпути в div для правильного flex-розподілу */}
                <div style={{ flex: '1 1 200px' }}>
                  <input 
                    type="text" 
                    className="custom-input" // Використовуємо наш новий стиль
                    placeholder="Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div style={{ flex: '1 1 200px' }}>
                  <input 
                    type="email" 
                    className="custom-input" // Використовуємо наш новий стиль
                    placeholder="E-mail" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <textarea 
                className="custom-input" // Використовуємо наш новий стиль
                placeholder="Your text"
                rows="6"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                style={{ resize: 'vertical' }}
              />
              
              <button 
                type="submit" 
                style={{
                  padding: '18px',
                  backgroundColor: '#151515',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginTop: '10px',
                  transition: 'background-color 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#0066FF'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#151515'}
              >
                SUBMIT
              </button>
            </form>
          </div>
          
          <div style={{
            maxWidth: '1000px',
            margin: '60px auto 0',
            height: '400px',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
            border: '1px solid #E5E5E5'
          }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373531550415!3d-37.81720974201476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sus!4v1622616233519!5m2!1sen!2sus"
              width="100%" 
              height="100%" 
              style={{ border: 0, display: 'block' }} 
              allowFullScreen 
              loading="lazy" 
              title="Google Maps"
            ></iframe>
          </div>

        </div>
      </section>
    </main>
  );
}