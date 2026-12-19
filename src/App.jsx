import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ManualsPage from './pages/ManualsPage';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/manuales" element={<ManualsPage />} />
                <Route path="/manuales/agropack" element={<ManualsPage detail />} />
            </Routes>
        </Router>
    );
}

export default App;
