
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

function BlogCard({ title, excerpt, date, category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>{date}</span>
        </div>
        <div className="flex items-center space-x-2 text-xs">
          <Tag className="h-3.5 w-3.5 text-primary" />
          <span className="text-primary font-medium">{category}</span>
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{excerpt}</p>
      <Button variant="outline" size="sm" className="mt-auto w-full transition-all duration-200 active:scale-95">
        Read More
      </Button>
    </motion.div>
  );
}

export default BlogCard;
