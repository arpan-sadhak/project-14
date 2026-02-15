const letter = [
  "My Dearest Love,",
  "Words feel insufficient to express the depth of my feelings for you. You are the sunshine that brightens my mornings, the peace that calms my storms, and the joy that fills my heart.",
  "Every moment with you is a treasure. Your kindness, your strength, your beautiful soul - they inspire me to be better every single day.",
  "You are my best friend, my partner, my everything. I promise to love you, support you (when should to be), and stand by your side  (if you are right) through all of life's adventures.",
  "Thank you for being mine. Thank you for choosing me. Thank you for being the most wonderful person I've ever known.",
  "I love you more than words can say, more than actions can show, and more than you could ever imagine.",
];

export default function Message({setShowProposal}) {
  return (
    <section id="message">
      <div className="section-content reveal">
        <div className="message-container">
          <h2>A Love Letter For You</h2>

          <div className="love-letter">
            {letter.map((line, i) => (
              <p key={i}>{line}</p>
            ))}

            <div className="signature-section">
              <div className="signature">Forever Yours</div>
              <div className="xoxo">p a r t n e r</div>
            </div>
          </div>
          <button
            className="proposal-open-btn"
            onClick={() => setShowProposal(true)}
          >
            Open Special Surprise ❤️
          </button>
        </div>
      </div>
    </section>
  );
}
