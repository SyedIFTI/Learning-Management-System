// Cursor.js
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Curosr = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-5 h-5 bg-black rounded-full pointer-events-none z-50"
      animate={{ x: position.x - 2, y: position.y - 2 }}
      transition={{ type: "spring", stiffness: 1000, damping: 30 }}
    />
  );
};

export default Curosr;
