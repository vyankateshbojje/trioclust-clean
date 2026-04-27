
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

function CaseStudyCard({ title, description, result, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-semibold">{title}</h3>
        <ArrowUpRight className="h-5 w-5 text-primary flex-shrink-0" />
      </div>
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
      <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4">
        <span className="text-xs font-medium uppercase tracking-wider text-primary">Result</span>
        <p className="text-sm font-medium mt-1">{result}</p>
      </div>
    </motion.div>
  );
}

export default CaseStudyCard;
