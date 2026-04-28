import { motion } from 'framer-motion';

function Card({ children, className = '', onClick, animate = true }) {
  const base = 'card-noir p-4';

  if (!animate) {
    return (
      <div className={`${base} ${className}`} onClick={onClick}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`${base} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

export default Card;
