import React from 'react';
import AboutSection from '../components/about.js';
import Project from '../components/Project.js';
import Services from '../components/Services.js';
import Contact from '../components/Contact.js';
import Hero from '../components/Hero.js';

const page = () => {
  return (
    <div>
    <Hero/>
    <AboutSection/>
    <Project/>
    <Services/>
    <Contact/>
    </div>
  )
}

export default page
