
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

function ProductCard({ name, description, priceRange, image, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full"
    >
      <div className="aspect-video bg-muted overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground mb-4 flex-1">{description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-semibold text-primary">{priceRange}</span>
          <Button size="sm" className="transition-all duration-200 active:scale-95">
            View Details
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;
