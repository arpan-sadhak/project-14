import React from "react";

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
    <section id="gallery">
      <div className="section-content">

        <div className="gallery-header">
          <h2>Our Gallery</h2>
        </div>

        <div className="gallery-grid">
          {items.map((item, index) => (
            <div
              className="gallery-item"
              key={index}
              data-moment={item.text}
            >
              <img
                src={item.img}
                alt={item.text}
                className="gallery-img"
                loading="lazy"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;
