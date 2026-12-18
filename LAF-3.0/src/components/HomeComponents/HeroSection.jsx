import React from 'react';
import { Link } from 'react-router-dom';
import heroBgImage from '../../assets/images/hero-page_img.webp';

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#F7F4EE] select-none">

      {/* Hero Banner Image */}
      <img
        src={heroBgImage}
        alt="LAF 3.0 Hero"
        className="block w-full h-auto object-cover object-center"
      />

      {/* Register Now Clickable Area */}
      {/* <Link
        to="/register"
        aria-label="Register Now for LAF 3.0"
        title="Register Now"
        className="
          absolute z-10
          left-[76.5%]
          top-[55.5%]
          w-[21%]
          h-[12%]
          rounded-full
          cursor-pointer
          transition-all duration-300
          hover:bg-white/10
          hover:shadow-lg
        "
      /> */}

    </section>
  );
};

export default HeroSection;