export default function Timeline() {
  return (
    <section id="timeline">
      <div className="section-content reveal">
        <div className="timeline-header">
          <h2>Our Love Story Timeline</h2>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-date">The Beginning</div>
              <h3 className="timeline-title">The Day We Met</h3>
              <p className="timeline-description">
                I still remember the moment we meet again. It didn't feel
                extraordinary at the time, yet somehow it became the start of
                everything that matters most in my life.{" "}
              </p>
            </div>
            <div className="timeline-dot"></div>
            <div style={{ flex: 1 }}></div>
          </div>

          <div className="timeline-item">
            <div style={{ flex: 1 }}></div>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-date">Special Moment</div>
              <h3 className="timeline-title">Our First Date</h3>
              <p className="timeline-description">
                I was nervous in ways I couldn't explain, but being with you
                felt easy and right. Somewhere between the laughs and the quiet
                moments, I knew you were someone I wanted to keep.{""}
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-date">Unforgettable</div>
              <h3 className="timeline-title">When I Fell For You</h3>
              <p className="timeline-description">
                It wasn't one big moment. It was the way you listened, the way
                you cared, and how being around you slowly started to feel special. I realized I was falling for you.{""}
              </p>
            </div>
            <div className="timeline-dot"></div>
            <div style={{ flex: 1 }}></div>
          </div>

          <div className="timeline-item">
            <div style={{ flex: 1 }}></div>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-date">Forever</div>
              <h3 className="timeline-title">Today & Always</h3>
              <p className="timeline-description">
                Loving you has become my favorite part of every day. No matter
                what the future brings, I want it to be with you, side by
                side.{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
