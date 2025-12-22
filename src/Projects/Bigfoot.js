import React from 'react';
import './Bigfoot.css';

function Bigfoot () {
  return (
    <div className="bigfoot-container">
      <h1>The Official Indiana Bigfoot Conference Website</h1>
      <p className='summary'>I first created this website in 2023, after being hired by the head organizer for the IBRO (Indiana Bigfoot Research Organization). This was the very beginning of the annual conference, and they continue to host this event every year. I created this website using Javascript, React, and Bootstrap. The most challenging part, was creating the e-commerce section, as guests purchase their tickets and merch on this site. This was a huge learning curve, and I initially used Stripe.js for this. Getting Stripe.js connected on this site was a battle that I did not lose. I struggled a lot, and ran into many walls. However, I managed to embed Stripe and all it's logic into this site, I felt very proud. We used Stripe for only a year, we moved to SimpleTix. Getting SimpleTix embedded into the website was a whole lot easier. Another challenging part of this project was getting it hosted and live since this site has it's own server that I had to host as well. This was my first time using a paid domain and hosting it. It's being hosted on Vercel. I ran into a few issues but it really wasn't too difficult. I continue to update this website every year.</p>
      <h2 className='info'>Tech Used: Javascript, React, Bootstrap, Stripe.js, SimpleTix, Vercel, APIs</h2>
      <h2 className='info'>Link: <a href="https://indianabigfootconference.com" target="_blank" rel="noopener noreferrer">indianabigfootconference.com</a></h2>
      <p>My Github Repo for this is private to protect sensitive information</p>
    </div>
  );
}

export default Bigfoot;