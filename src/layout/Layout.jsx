import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useState } from 'react';

function Layout() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const contextValue = {
    isLoggedIn,
    onGetStarted: () => setIsLoggedIn(true),
    onTryDemo: () => setIsLoggedIn(true),
    onLogout: () => setIsLoggedIn(false),
  };

  return (
    <>
      <Navbar
        onGetStarted={contextValue.onGetStarted}
        isLoggedIn={isLoggedIn}
        onLogout={contextValue.onLogout}
      />
      <Outlet context={contextValue} />
      <Footer />
    </>
  );
}

export default Layout;