
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BlogCard from '@/components/BlogCard.jsx';

function BlogPage() {
  const blogPosts = [
    {
      title: '5 signs your laptop needs professional repair',
      excerpt: 'Learn to identify common laptop issues that require expert attention before they become major problems.',
      date: 'April 15, 2026',
      category: 'Repair Tips',
    },
    {
      title: 'How to choose the right internship program',
      excerpt: 'A comprehensive guide to selecting a tech internship that aligns with your career goals and learning style.',
      date: 'April 10, 2026',
      category: 'Career Guidance',
    },
    {
      title: 'Top web development trends in 2026',
      excerpt: 'Explore the latest technologies and frameworks shaping modern web development this year.',
      date: 'April 5, 2026',
      category: 'Tech Updates',
    },
    {
      title: 'Maintaining your laptop for longer lifespan',
      excerpt: 'Simple maintenance tips that can extend your laptop life by several years and prevent costly repairs.',
      date: 'March 28, 2026',
      category: 'Repair Tips',
    },
    {
      title: 'Building your first portfolio as a designer',
      excerpt: 'Step-by-step guide to creating a professional design portfolio that attracts clients and employers.',
      date: 'March 22, 2026',
      category: 'Career Guidance',
    },
    {
      title: 'Understanding chip-level laptop repair',
      excerpt: 'What happens during motherboard repair and when you should consider chip-level services.',
      date: 'March 18, 2026',
      category: 'Tech Updates',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Blog - Tech Tips & Updates - TRIOCLUST®</title>
        <meta name="description" content="Read TRIOCLUST blog for laptop repair tips, internship guidance, and tech updates. Stay informed about technology trends and career advice." />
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
                Blog
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Tips, guides, and updates on technology, repairs, and career development.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <BlogCard key={index} {...post} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default BlogPage;
