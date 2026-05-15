import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import NewCars from './components/NewCars';
import Contacts from './components/Contacts';
import PreOwnedCars from './components/PreOwnedCars';
import Finance from './components/Finance';
import LeaseVsBuy from './components/LeaseVsBuy';
import CarDetails from './components/CarDetails';
import ArticleDetails from './components/ArticleDetails'; 
import ScrollToTop from './ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop /> 
      
      <div className="wrapper">
        <Header />
        
        {/* Додано відступ paddingTop, щоб контент починався під фіксованим хедером */}
        <main className="main" style={{ paddingTop: '100px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new-cars" element={<NewCars />} />
            
            {/* Деталі авто */}
            <Route path="/car-details/:id" element={<CarDetails />} />
            
            {/* Деталі статей блогу */}
            <Route path="/article/:id" element={<ArticleDetails />} />
            
            <Route path="/pre-owned" element={<PreOwnedCars />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/lease-vs-buy" element={<LeaseVsBuy />} />
            <Route path="/contacts" element={<Contacts />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;