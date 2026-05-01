import { Route, Routes } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Work from './pages/Work';
import Research from './pages/Research';
import Writing from './pages/Writing';
import Making from './pages/Making';
import Hobbies from './pages/Hobbies';

function App() {
  return (
    <>
      <Nav />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/research" element={<Research />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/making" element={<Making />} />
          <Route path="/hobbies" element={<Hobbies />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
