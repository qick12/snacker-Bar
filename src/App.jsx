import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Grid, ChevronRight, Star } from 'lucide-react';
import './App.css';

const SHOES = [
  {
    id: 1,
    name: "Drip Impact 4",
    price: "$250.90",
    color: "Pink & Cream",
    image: "/shoe_pink.png", // We'll move the generated image here
    colors: ["#ff3d71", "#00e5ff", "#00ff88", "#000000"],
    sizes: [7, 8, 9, 10, 11]
  }
];

function App() {
  const [currentShoe, setCurrentShoe] = useState(SHOES[0]);
  const [selectedColor, setSelectedColor] = useState(SHOES[0].colors[0]);
  const [selectedSize, setSelectedSize] = useState(9);

  return (
    <div className="app-container">
      {/* Background Text Decor */}
      <div className="bg-text">IMPACT</div>

      {/* Header */}
      <nav className="header glass">
        <div className="logo">
           <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 18L10 12L4 6H8L14 12L8 18H4Z" fill="white"/>
              <path d="M10 18L16 12L10 6H14L20 12L14 18H10Z" fill="var(--primary)"/>
           </svg>
        </div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Offers</a>
          <a href="#">Collections</a>
          <a href="#">Contact</a>
        </div>
        <div className="nav-actions">
          <div className="search-bar">
            <Search size={18} />
            <input type="text" placeholder="Search" />
          </div>
          <ShoppingBag size={24} />
          <Grid size={24} className="grid-icon" />
        </div>
      </nav>

      {/* Main Content */}
      <main className="hero">
        <div className="shoe-details">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="shoe-title"
          >
            {currentShoe.name}
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="shoe-price"
          >
            {currentShoe.price}
          </motion.div>

          <div className="selection-group">
            <p className="label">Colors</p>
            <div className="color-swatches">
              {currentShoe.colors.map(color => (
                <button 
                  key={color}
                  className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                />
              ))}
            </div>
          </div>

          <div className="selection-group">
            <p className="label">Size</p>
            <div className="size-selector">
              {currentShoe.sizes.map(size => (
                <button 
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Buy Now
          </motion.button>
        </div>

        <div className="shoe-stage">
          <AnimatePresence mode='wait'>
            <motion.img 
              key={selectedColor}
              initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: -15 }}
              exit={{ opacity: 0, scale: 1.2, rotate: 10 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              src={currentShoe.image} 
              alt="Shoe" 
              className="main-shoe float-animation"
            />
          </AnimatePresence>
          
          <div className="shoe-glow" style={{ backgroundColor: selectedColor }}></div>
        </div>

        {/* Side Selector */}
        <div className="side-selector">
            <div className="selector-track">
                {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="selector-item glass">
                        <img src={currentShoe.image} alt="Thumb" />
                    </div>
                ))}
            </div>
            <div className="scroll-indicator">
                <div className="dot active"></div>
                <div className="dot"></div>
                <div className="dot"></div>
            </div>
        </div>
      </main>
    </div>
  );
}

export default App;
