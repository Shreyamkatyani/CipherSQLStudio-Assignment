import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Assignment from './pages/Assignment';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>CipherSQLStudio</h1>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/assignment/:id" element={<Assignment />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
