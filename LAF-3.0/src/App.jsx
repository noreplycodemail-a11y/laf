import React from 'react';
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';
import AppRoutes from './routes/AppRoutes';
import CTASection from './layout/CTASection';
import ScrollToTop from './components/ScrollToTop';
import { ToastContainer, Slide } from 'react-toastify';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        transition={Slide}
        className="laf-toast-container"
        toastClassName="laf-toast"
        progressClassName="laf-toast-progress"
      />
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
       <AppRoutes/>
      </main>
      <CTASection/>
      <Footer />
    </div>
  );
}

export default App;