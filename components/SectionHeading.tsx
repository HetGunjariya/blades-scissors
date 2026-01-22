import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  title, 
  subtitle, 
  align = 'center',
  light = false 
}) => {
  const alignment = align === 'left' ? 'text-left items-start' : align === 'right' ? 'text-right items-end' : 'text-center items-center';
  
  return (
    <div className={`flex flex-col mb-16 md:mb-20 ${alignment}`}>
      {subtitle && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-4"
        >
          {align !== 'left' && <div className="w-8 h-[1px] bg-brand-gold/50" />}
          <span className="text-brand-gold text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase">
            {subtitle}
          </span>
          {align !== 'right' && <div className="w-8 h-[1px] bg-brand-gold/50" />}
        </motion.div>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl ${light ? 'text-brand-cream' : 'text-brand-cream'} leading-none`}
      >
        {/* Split title for styling if it contains spaces, simply rendering children for now but adding italic support via props would be complex, so relying on parent to pass formatted text or simple text */}
        <span dangerouslySetInnerHTML={{ __html: title }} />
      </motion.h2>
    </div>
  );
};

export default SectionHeading;