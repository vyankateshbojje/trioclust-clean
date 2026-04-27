
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Monitor, Wrench, Clock, DollarSign, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function RepairPage() {
  const services = [
    { icon: Monitor, name: 'Screen Replacement', description: 'High-quality LCD and LED screen replacement for all laptop models.' },
    { icon: Wrench, name: 'Motherboard Repair', description: 'Expert chip-level motherboard repair and component replacement.' },
    { icon: CheckCircle, name: 'Software Issues', description: 'Operating system installation, virus removal, and software troubleshooting.' },
    { icon: CheckCircle, name: 'Upgrade SSD/RAM', description: 'Hardware upgrades to improve performance and storage capacity.' },
  ];

  const whyChooseUs = [
    { icon: Award, title: 'Experienced technicians', description: 'Our team has years of experience repairing all major laptop and desktop brands.' },
    { icon: Clock, title: 'Quick turnaround', description: 'Most repairs completed within 24-48 hours with express service available.' },
    { icon: DollarSign, title: 'Affordable pricing', description: 'Competitive rates with transparent pricing and no hidden charges.' },
  ];

  return (
    <>
      <Helmet>
        <title>Laptop & Desktop Repair Services - TRIOCLUST®</title>
        <meta name="description" content="Fast, reliable, and affordable laptop and desktop repair services in Amravati. Screen replacement, motherboard repair, software issues, and hardware upgrades." />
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
                  Laptop & Desktop Repair Services
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Fast, reliable, and affordable repair services for all laptop and desktop brands. Get your device back to working condition quickly with our expert technicians.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="transition-all duration-200 active:scale-[0.98]">
                    <Link to="/booking">
                      Book Repair Now <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="transition-all duration-200 active:scale-[0.98]">
                    <Link to="/contact">Contact Us</Link>
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <img 
                  src="https://images.unsplash.com/photo-1654593114209-d915f46be333" 
                  alt="Laptop repair service"
                  className="rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Dedicated Booking CTA Section */}
        <section className="py-12 bg-accent/5 border-y border-border">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-card shadow-lg rounded-2xl p-8 md:p-10 border border-border">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">Experiencing issues with your device?</h2>
                <p className="text-muted-foreground">Skip the queue. Book an appointment online to reserve priority service.</p>
              </div>
              <Button asChild size="lg" className="shrink-0 transition-all duration-200 active:scale-[0.98]">
                <Link to="/booking">Book Your Service</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our repair services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive repair solutions for all your laptop and desktop needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, index) => (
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
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-spacing bg-muted">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why choose us</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three reasons why customers trust TRIOCLUST for their repair needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {whyChooseUs.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to fix your device?</h2>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Book your service appointment online today to secure priority troubleshooting.
              </p>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-200 active:scale-[0.98]">
                <Link to="/booking">Book Repair Now</Link>
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default RepairPage;
