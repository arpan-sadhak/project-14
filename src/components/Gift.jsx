import { motion } from "framer-motion";

export default function Gift({ onClose }) {
  return (
    <div className="proposal-overlay">
      <motion.div
        className="proposal-modal"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h2>Claim your gift baby</h2>
        <p>from your loved one ❤️</p>

        <div className="gallery-item">
              <img src="/images/teddy.jpg" /> alt="" className="gallery-img" />
            </div>

        <div className="proposal-buttons">
          <button
            className="yes-btn"
            onClick={() => {
                alert("abar ekta kiss to banta hain..😘 ❤️");
                onClose();
            }}
          >
            Accept 💖
          </button>
          </div>
      </motion.div>
    </div>
  );
}
