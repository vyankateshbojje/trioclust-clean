
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CaseStudyCard from '@/components/CaseStudyCard.jsx';

function CaseStudiesPage() {
  const caseStudies = [
    {
      title: 'Website Development for Local Business',
      description: 'Built a modern, responsive website for a local retail business to establish their online presence. The project included custom design, product catalog, contact forms, and mobile optimization.',
      result: 'Increased online visibility by 73% and generated 42 new customer inquiries in the first month.',
    },
    {
      title: 'Laptop Repair Optimization',
      description: 'Performed comprehensive motherboard repair and SSD upgrade for a business client with multiple laptops. Included data migration and system optimization for improved performance.',
      result: 'Improved system performance by 68% and extended laptop lifespan by 2-3 years, saving replacement costs.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Case Studies - Our Work & Impact - TRIOCLUST®</title>
        <meta name="description" content="Explore TRIOCLUST case studies showcasing successful website development projects and laptop repair services with measurable results." />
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
                Our work & impact
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Real projects with measurable results. See how we help businesses and individuals succeed with our services.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {caseStudies.map((study, index) => (
                <CaseStudyCard key={index} {...study} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default CaseStudiesPage;
