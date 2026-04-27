
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProductCard from '@/components/ProductCard.jsx';

function ProductsPage() {
  const refurbishedProducts = [
    {
      name: 'Dell Latitude E7450',
      description: 'Intel Core i5, 8GB RAM, 256GB SSD. Professionally refurbished and tested.',
      priceRange: '₹18,500 - ₹22,000',
      image: 'https://images.unsplash.com/photo-1656639969817-f8399878e5d3',
    },
    {
      name: 'HP EliteBook 840',
      description: 'Intel Core i7, 16GB RAM, 512GB SSD. Business-grade performance.',
      priceRange: '₹28,000 - ₹32,000',
      image: 'https://images.unsplash.com/photo-1656639969817-f8399878e5d3',
    },
    {
      name: 'Lenovo ThinkPad T480',
      description: 'Intel Core i5, 8GB RAM, 256GB SSD. Reliable and durable.',
      priceRange: '₹22,000 - ₹26,000',
      image: 'https://images.unsplash.com/photo-1656639969817-f8399878e5d3',
    },
  ];

  const newProducts = [
    {
      name: 'HP 15s Laptop',
      description: 'AMD Ryzen 5, 8GB RAM, 512GB SSD, 15.6" FHD Display.',
      priceRange: '₹42,000 - ₹48,000',
      image: 'https://images.unsplash.com/photo-1656639969817-f8399878e5d3',
    },
    {
      name: 'Dell Inspiron Desktop',
      description: 'Intel Core i5, 16GB RAM, 1TB HDD + 256GB SSD.',
      priceRange: '₹38,000 - ₹44,000',
      image: 'https://images.unsplash.com/photo-1656639969817-f8399878e5d3',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Laptops & Desktops - TRIOCLUST®</title>
        <meta name="description" content="Browse affordable refurbished and new laptops and desktops at TRIOCLUST. Tested, reliable systems for students and professionals in Amravati." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero Section */}
        <section className="section-spacing bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Laptops & Desktops
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Quality systems at affordable prices. Choose from professionally refurbished or brand new laptops and desktops.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Hero Image */}
        <section className="py-12 bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1656639969817-f8399878e5d3" 
                alt="Laptops and desktops available"
                className="w-full h-[400px] object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Refurbished Systems */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-8">
              <CheckCircle className="h-8 w-8 text-primary" />
              <div>
                <h2 className="text-3xl md:text-4xl font-bold">Refurbished Systems</h2>
                <p className="text-lg text-muted-foreground mt-2">
                  Affordable, tested, reliable systems.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {refurbishedProducts.map((product, index) => (
                <ProductCard key={index} {...product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* New Systems */}
        <section className="section-spacing bg-muted">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-8">
              <Sparkles className="h-8 w-8 text-secondary" />
              <div>
                <h2 className="text-3xl md:text-4xl font-bold">New Systems</h2>
                <p className="text-lg text-muted-foreground mt-2">
                  Latest laptops and desktops.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {newProducts.map((product, index) => (
                <ProductCard key={index} {...product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-spacing bg-gradient-to-br from-primary to-secondary text-primary-foreground">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Looking for a specific system?</h2>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Contact us to check current availability and get personalized recommendations.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-200 active:scale-95">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default ProductsPage;
