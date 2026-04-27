
import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

function TestimonialCard({ name, role, text, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-muted rounded-xl p-6 relative"
    >
      <Quote className="h-8 w-8 text-primary/20 absolute top-4 right-4" />
      <p className="text-base leading-relaxed mb-6 relative z-10">{text}</p>
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
          <span className="text-lg font-semibold text-primary">
            {name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <p className="font-semibold text-sm">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default TestimonialCard;
