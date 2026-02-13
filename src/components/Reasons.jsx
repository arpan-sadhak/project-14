const reasons = [
// Life feels lighter, warmer, and more meaningful with you beside me.

  { icon: "😊", text: "I love the way you make ordinary days feel special just by being there." },
  { icon: "💝", text: "I feel safe telling you things I can’t easily tell anyone else." },
  { icon: "✨", text: "How you make every ordinary moment feel magical and special" },
  { icon: "🌟", text: "You understand me in ways people usually don’t, and you try even when it’s hard." },
  { icon: "🎵", text: "The sound of your laughter that fills my heart with pure joy" },
  { icon: "💫", text: "Even in small moments—texts, smiles, silence—you bring me comfort." },
];

export default function Reasons() {
  return (
    <section id="reasons">
      <div className="section-content reveal">
        <div className="reasons-header">
          <h2>Reasons Why I Love You</h2>
        </div>

        <div className="reasons-container">
          {reasons.map((reason, index) => (
            <div className="reason-card" key={index}>
              <span className="reason-icon">{reason.icon}</span>
              <div className="reason-number">
                {String(index + 1).padStart(2, "0")}
              </div>
              <p className="reason-text">{reason.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
