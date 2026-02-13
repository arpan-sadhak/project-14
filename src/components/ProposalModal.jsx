import { motion } from "framer-motion";
import { a } from "framer-motion/client";

export default function ProposalModal({ onClose, setShowGift }) {
  return (
    <div className="proposal-overlay">
      <motion.div
        className="proposal-modal"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h2>Will you be mine forever? 💍</h2>
        <p>You are my today and all of my tomorrows ❤️</p>

        <div className="proposal-buttons">
          <button
            className="yes-btn"
            onClick={() => {
              setShowGift(true)
              onClose();}}
          >
            Accept 💖
          </button>

          <button className="close-btn" onClick={() => {
            alert("you have no option to reject my proposal..😜❤️");
            }}>
            Reject
          </button>
        </div>
      </motion.div>
    </div>
  );
}
