
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TestimonialCard from '@/components/TestimonialCard.jsx';

function TestimonialsPage() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Business Owner',
      text: 'Fast service and reliable support. TRIOCLUST helped us set up our office network and provided excellent ongoing maintenance. Highly recommended for any business IT needs.',
    },
    {
      name: 'Rahul Deshmukh',
      role: 'Web Development Intern',
      text: 'Best internship experience. I learned React and Node.js while working on real client projects. The hands-on training prepared me well for my first job.',
    },
    {
      name: 'Anjali Patil',
      role: 'Freelance Designer',
      text: 'The graphic design training was exactly what I needed. Working on actual design projects during the internship helped me build a strong portfolio.',
    },
    {
      name: 'Vikram Joshi',
      role: 'Student',
      text: 'My laptop screen was broken and they replaced it the same day. Professional service at a reasonable price. Will definitely come back for any future repairs.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Testimonials - What Our Clients Say - TRIOCLUST®</title>
        <meta name="description" content="Read testimonials from TRIOCLUST clients about our IT services, repair services, and training programs. See why customers trust us for their tech needs." />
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
                What our clients say
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Hear from businesses, students, and individuals who have experienced our services.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default TestimonialsPage;
