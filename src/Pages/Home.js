import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <h1 className="typing">hello world</h1>
      <p>
        Welcome to my blog. This is where I will update on my tech advancements and projects.
      </p>
      <div className='hp-blog-container'>
        <p>Check out my first blog</p>
        <p>My Homelab Build</p>
      </div>
    </div>
  );
}

export default Home;
