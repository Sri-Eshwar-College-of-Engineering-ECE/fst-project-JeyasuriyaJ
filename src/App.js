import { useState } from 'react';
import './App.css';
import Dashboard from './Page/Dashboard';
import Navbar from './components/Navbar';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [employees, setEmployees] = useState(null);

  return (
    <div className={`app-shell${darkMode ? ' dark' : ''}`}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        currentView={currentView}
        employees={employees}
      />
      <Dashboard
        setCurrentView={setCurrentView}
        setAppEmployees={setEmployees}
      />
    </div>
  );
}

export default App;
