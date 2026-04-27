
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Palette, Network, Briefcase, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function TrainingPage() {
  const programs = [
    {
      icon: Code,
      name: 'Web Development',
      description: 'Learn HTML, CSS, JavaScript, React, and Node.js through hands-on projects and real client work.',
      duration: '3-6 months',
    },
    {
      icon: Palette,
      name: 'Graphic Design',
      description: 'Master Adobe Photoshop, Illustrator, and Figma while building a professional design portfolio.',
      duration: '2-4 months',
    },
    {
      icon: Network,
      name: 'Hardware & Networking',
      description: 'Gain practical skills in computer repair, network setup, and IT infrastructure management.',
      duration: '2-3 months',
    },
  ];

  const benefits = [
    { icon: Briefcase, title: 'Live projects', description: 'Work on real client projects during your internship to gain practical experience.' },
    { icon: Award, title: 'Certification', description: 'Receive industry-recognized certification upon successful completion of the program.' },
    { icon: TrendingUp, title: 'Portfolio building', description: 'Build a professional portfolio that showcases your skills to potential employers.' },
  ];

  return (
    <>
      <Helmet>
        <title>Industry-Oriented Training Programs - TRIOCLUST®</title>
        <meta name="description" content="Join TRIOCLUST's industry-oriented training programs in web development, graphic design, and hardware networking. Learn with real projects and build your tech career." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero Section */}
        <section className="section-spacing bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Industry-Oriented Training Programs
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Build real skills with real projects. Our training programs combine practical learning with hands-on experience to prepare you for a successful tech career.
                </p>
                <Button asChild size="lg" className="transition-all duration-200 active:scale-95">
                  <Link to="/contact">Join Internship Program</Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <img 
                  src="https://images.unsplash.com/photo-1573894998033-c0cef4ed722b" 
                  alt="Students learning technology skills"
                  className="rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Programs List */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our training programs</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose from three specialized tracks designed to match industry demands.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {programs.map((program, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <program.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{program.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{program.description}</p>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="text-primary font-medium">Duration:</span>
                    <span className="text-muted-foreground">{program.duration}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="section-spacing bg-muted">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Program benefits</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                What you gain from our training programs beyond technical skills.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </motion.div>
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your tech career?</h2>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Join our next batch and learn from industry professionals with real-world experience.
              </p>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-200 active:scale-95">
                <Link to="/contact">Apply Now</Link>
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default TrainingPage;
