import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export function Button({ children, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      className={`px-4 py-2 rounded ${
        variant === 'primary' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'
      }`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}