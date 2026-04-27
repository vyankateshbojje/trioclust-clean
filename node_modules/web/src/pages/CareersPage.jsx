
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Code, Wrench, Palette } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import JobApplicationForm from '@/components/JobApplicationForm.jsx';

function CareersPage() {
  const openRoles = [
    {
      icon: Users,
      title: 'Interns',
      description: 'Join our internship program in web development, graphic design, or hardware networking. Learn from experienced professionals while working on real projects.',
    },
    {
      icon: Wrench,
      title: 'Technicians',
      description: 'Experienced laptop and desktop repair technicians needed. Must have knowledge of chip-level repair and troubleshooting.',
    },
    {
      icon: Code,
      title: 'Developers',
      description: 'Full-stack developers with experience in React, Node.js, and modern web technologies. Work on diverse client projects.',
    },
    {
      icon: Palette,
      title: 'Designers',
      description: 'Graphic designers and UI/UX designers to create engaging visual content and user experiences for our clients.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Careers - Join TRIOCLUST® - TRIOCLUST®</title>
        <meta name="description" content="Join TRIOCLUST team. Open positions for interns, technicians, developers, and designers. Build your career in technology with us in Amravati." />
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
                Join TRIOCLUST®
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Be part of a team that's passionate about technology and committed to helping businesses and individuals succeed in the digital world.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Open Roles */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Open positions</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore opportunities to grow your career with TRIOCLUST.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {openRoles.map((role, index) => (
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
                      <role.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{role.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{role.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="section-spacing bg-muted">
          <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-2xl p-8"
            >
              <h2 className="text-2xl font-semibold mb-6 text-center">Apply now</h2>
              <JobApplicationForm />
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default CareersPage;
