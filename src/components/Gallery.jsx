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
    { img: "/images/IMG_20250128_114413.jpg", text: "Smiles We Share" },
    { img: "/images/IMG-20250313-WA0010.jpg", text: "Love & Joy" },
    { img: "/images/IMG_20250202_182022.jpg", text: "Love & Joy" },
    { img: "/images/WhatsApp Image 2026-02-12 at 10.31.01 PM.jpeg", text: "Love & Joy" },
    { img: "/images/WhatsApp Image 2026-02-13 at 10.06.52 PM.jpeg", text: "You & Me Always" },
    { img: "/images/WhatsApp Image 2026-02-13 at 10.06.52 PM1.jpeg", text: "Love & Joy" },
    { img: "/images/WhatsApp Image 2026-02-13 at 10.06.52 PM2.jpeg", text: "My Favorite Person" },
    { img: "/images/WhatsApp Image 2026-02-14 at 12.08.12 AM.jpeg", text: "You & Me Always" },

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
          />
        </div>
      ))}
    </div>

  </div>
</section>
  );
};

export default Gallery;
