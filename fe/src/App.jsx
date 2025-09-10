
import React, { useEffect } from 'react';
import { useAuth } from './contexts/AuthContext.jsx';
import Login from './components/Login.jsx';
import LayoutBuilder from './components/LayoutBuilder.jsx';
import NavBar from './components/NavBar.jsx';
import Footer from './components/Footer.jsx';


export default function App() {
  const { token } = useAuth();

  useEffect(() => {
    document.title = 'Shape Layout Generator';
  }, []);

  return (
    <div className="container">
      <NavBar />
      <h1 style={{textAlign:"center"}}>Shape Layout Generator</h1>
      {!token ? <Login /> : <LayoutBuilder />}
      <Footer />
    </div>
  );
}
