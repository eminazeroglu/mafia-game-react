import { motion } from 'framer-motion';
import Navbar from './Navbar';

function PageWrapper({ children, showNav = true, className = '' }) {
  return (
    <div className="min-h-screen bg-noir-900 flex flex-col">
      {showNav && <Navbar />}
      <motion.main
        className={`flex-1 max-w-md mx-auto w-full px-4 py-6 ${className}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.main>
    </div>
  );
}

export default PageWrapper;
