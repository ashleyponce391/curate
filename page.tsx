import React from 'react';
import './page.css';

const App: React.FC = () => {
  return (
<div>
  <div className="image-text-button-container">
    <h1 className="custom-header">curate*</h1>
  </div>
  <div className="content-container">
    <div className="text-button-container">
      <p className="custom-paragraph">
        Welcome to Curate, the ultimate AI-powered tool designed to revolutionize your wardrobe experience. Curate takes the guesswork out of fashion, helping you effortlessly build a stylish, versatile wardrobe tailored to your unique preferences and lifestyle.
      </p>
      <a href="/GetStarted" className="custom-button">Get Started</a>
    </div>
    <div className="squares-container">
      <div className="large-square">
        <div className="small-square top-left"></div>
        <div className="small-square top-right"></div>
      </div>
    </div>
  </div>
</div>


  );
}

export default App;