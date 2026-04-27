
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Palette, Laptop, Monitor, Cpu, Printer, Settings, Network, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';

function ServicesPage() {
  const itServices = [
    {
      icon: Code,
      name: 'Website Development',
      description: 'Custom websites and web applications built with modern technologies like React, Node.js, and responsive design.',
    },
    {
      icon: Palette,
      name: 'UI/UX Design',
      description: 'User-centered design that creates intuitive and engaging digital experiences for your customers.',
    },
    {
      icon: Palette,
      name: 'Graphic Design',
      description: 'Professional branding, marketing materials, and visual content that communicates your message effectively.',
    },
  ];

  const hardwareServices = [
    {
      icon: Laptop,
      name: 'Laptop Repair',
      description: 'Complete laptop repair services including screen replacement, keyboard repair, battery replacement, and more.',
    },
    {
      icon: Monitor,
      name: 'Desktop Repair',
      description: 'Desktop computer repair and maintenance services with quick turnaround and quality parts.',
    },
    {
      icon: Cpu,
      name: 'Chip-Level Repair',
      description: 'Advanced motherboard and component-level repair services by experienced technicians.',
    },
    {
      icon: Printer,
      name: 'Printer Services',
      description: 'Printer repair, maintenance, and troubleshooting for all major brands and models.',
    },
  ];

  const itSupport = [
    {
      icon: Settings,
      name: 'AMC Services',
      description: 'Annual maintenance contracts for computers, networks, and IT infrastructure with regular checkups.',
    },
    {
      icon: Building,
      name: 'Office Setup',
      description: 'Complete office IT setup including computers, networking, software installation, and configuration.',
    },
    {
      icon: Network,
      name: 'Network Setup',
      description: 'Professional network design, installation, and configuration for businesses of all sizes.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - TRIOCLUST®</title>
        <meta name="description" content="TRIOCLUST offers comprehensive IT services, hardware repair, and IT support including website development, laptop repair, and network setup in Amravati." />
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
                Our services
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                From custom development to hardware repair, we provide comprehensive technology solutions for businesses and individuals.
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
                src="https://images.unsplash.com/photo-1554699802-b54d95006c00" 
                alt="Professional technology services workspace"
                className="w-full h-[400px] object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* IT Services */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">IT Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Professional development and design services to build your digital presence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {itServices.map((service, index) => (
                <ServiceCard key={index} {...service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Hardware Services */}
        <section className="section-spacing bg-muted">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Hardware Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Fast and reliable repair services for laptops, desktops, and peripherals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hardwareServices.map((service, index) => (
                <ServiceCard key={index} {...service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* IT Support */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">IT Support</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Ongoing support and maintenance services to keep your systems running smoothly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {itSupport.map((service, index) => (
                <ServiceCard key={index} {...service} index={index} />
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Need a service? Contact us today.</h2>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Get in touch to discuss your project or repair needs. We're here to help you succeed.
              </p>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-200 active:scale-95">
                <Link to="/contact">Get Started</Link>
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default ServicesPage;
