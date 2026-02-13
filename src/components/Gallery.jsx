export default function Gallery() {
  const items = [
    { img: "public\\images\\IMG-20251028-WA0051.jpg", text: "Adventures Together" },
    { img: "public\\images\\IMG-20260202-WA0061.jpg", text: "Making Memories" },
    { img: "public\\images\\IMG-20251222-WA0010.jpg", text: "Sweet Moments" },
    { img: "public\\images\\IMG-20251028-WA0047.jpg", text: "Happiness & Laughter" },
    { img: "public\\images\\IMG_20250128_114413.jpg", text: "Smiles We Share" },
    { img: "public\\images\\IMG-20250313-WA0010.jpg", text: "Love & Joy" },
    { img: "public\\images\\IMG_20250202_182022.jpg", text: "Love & Joy" },
    { img: "public\\images\\WhatsApp Image 2026-02-12 at 10.31.01 PM.jpeg", text: "Love & Joy" },
    { img: "public\\images\\WhatsApp Image 2026-02-13 at 10.06.52 PM.jpeg", text: "You & Me Always" },
    { img: "public\\images\\WhatsApp Image 2026-02-13 at 10.06.52 PM1.jpeg", text: "Love & Joy" },
    { img: "public\\images\\WhatsApp Image 2026-02-13 at 10.06.52 PM2.jpeg", text: "My Favorite Person" },
    { img: "public\\images\\WhatsApp Image 2026-02-14 at 12.08.12 AM.jpeg", text: "You & Me Always" },

  ];

  return (
    <section id="gallery">
      <div className="section-content reveal">
        <div className="gallery-header">
          <h2>Our Precious Moments</h2>
        </div>

        <div className="gallery-grid">
          {items.map((item, i) => (
            <div key={i} className="gallery-item" data-moment={item.text}>
              <img src={item.img} alt="" className="gallery-img" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
