export default function HeartsBackground() {
  const hearts = ["❤️", "💕", "💖", "💝", "❤️", "💕", "💖", "💝", "❤️", "💕"];

  return (
    <div className="hearts-background">
      {hearts.map((h, i) => (
        <div key={i} className="heart-float">
          {h}
        </div>
      ))}
    </div>
  );
}
