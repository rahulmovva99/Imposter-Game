import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Button = ({ children, onClick, variant = 'primary', className, disabled }) => {
    const baseStyles = "px-6 py-3 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-neon-green text-black hover:bg-white hover:shadow-neon-green/50",
        secondary: "bg-transparent border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10 hover:shadow-neon-blue/50",
        danger: "bg-neon-pink text-white hover:bg-red-600 hover:shadow-neon-pink/50",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            disabled={disabled}
            className={clsx(baseStyles, variants[variant], className)}
        >
            {children}
        </motion.button>
    );
};

export default Button;
