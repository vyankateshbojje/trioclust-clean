
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Eye, Zap, Users, Award, TrendingUp } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function AboutPage() {
  const pillars = [
    {
      icon: Zap,
      title: 'Multi-domain expertise',
      description: 'We combine IT services, hardware repair, and training programs under one roof for complete tech solutions.',
    },
    {
      icon: Award,
      title: 'Real-world execution',
      description: 'Our team delivers practical solutions based on years of industry experience and proven methodologies.',
    },
    {
      icon: Users,
      title: 'Affordable solutions',
      description: 'Quality tech services and training programs that fit your budget without compromising on excellence.',
    },
    {
      icon: TrendingUp,
      title: 'Industry-focused training',
      description: 'Training programs designed with real projects and skills that employers actually look for.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>About TRIOCLUST® - Who We Are</title>
        <meta name="description" content="Learn about TRIOCLUST's mission to power businesses and build tech careers through IT services, hardware repair, and industry-focused training in Amravati." />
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
                Who we are
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                TRIOCLUST® is a multi-domain technology company based in Amravati, dedicated to powering businesses through innovative IT solutions and building tech careers through practical training programs.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-card border border-border rounded-2xl p-8"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold mb-4">Our mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To provide accessible, high-quality technology services and training that help businesses grow and individuals build successful careers in the tech industry. We believe in practical learning, affordable solutions, and real-world impact.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-card border border-border rounded-2xl p-8"
              >
                <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                  <Eye className="h-7 w-7 text-secondary" />
                </div>
                <h2 className="text-2xl font-semibold mb-4">Our vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To become the leading technology partner in central India, known for delivering exceptional IT services, reliable hardware solutions, and producing job-ready tech professionals who drive innovation in their fields.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why TRIOCLUST */}
        <section className="section-spacing bg-muted">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why TRIOCLUST</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Four core strengths that make us your ideal technology partner.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <pillar.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{pillar.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                  <div className="flex-shrink-0 w-32 h-32 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <span className="text-5xl font-bold text-primary">VB</span>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">Vyankatesh Ashok Bojje</h2>
                    <p className="text-lg text-primary font-medium mb-4">Founder & CEO</p>
                    <p className="text-muted-foreground leading-relaxed">
                      With a passion for technology and education, Vyankatesh founded TRIOCLUST® to bridge the gap between academic learning and industry requirements. His vision combines practical IT services with hands-on training to create opportunities for businesses and aspiring tech professionals in Amravati and beyond.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default AboutPage;
