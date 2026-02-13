import React from "react";
import "./Gallery.css";

const Gallery = () => {
  const items = [
    {
      img: "/images/IMG-20251028-WA0051.jpg",
      text: "Adventures Together",
    },
    {
      img: "/images/IMG-20260202-WA0061.jpg",
      text: "Making Memories",
    },
    {
      img: "/images/IMG-20251222-WA0010.jpg",
      text: "Sweet Moments",
    },
    {
      img: "/images/IMG-20251028-WA0047.jpg",
      text: "Happiness & Laughter",
    },
  ];

  return (
    <section className="gallery">
      <h2 className="gallery-title">Our Gallery</h2>

      <div className="gallery-container">
        {items.map((item, index) => (
          <div className="gallery-card" key={index}>
            <img
              src={item.img}
              alt={item.text}
              className="gallery-image"
              loading="lazy"
            />
            <div className="gallery-overlay">
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
