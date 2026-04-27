
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Wrench, GraduationCap, Users, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';

function HomePage() {
  const services = [
    {
      icon: Code,
      name: 'Website Development',
      description: 'Custom websites built with modern technologies to help your business grow online.',
    },
    {
      icon: Code,
      name: 'UI/UX Design',
      description: 'User-centered design that creates engaging digital experiences for your customers.',
    },
    {
      icon: Code,
      name: 'Graphic Design',
      description: 'Professional visual content that communicates your brand message effectively.',
    },
    {
      icon: Wrench,
      name: 'Laptop Repair',
      description: 'Fast and reliable repair services for all laptop brands and models.',
    },
    {
      icon: Wrench,
      name: 'Desktop Repair',
      description: 'Complete desktop repair and maintenance services with quick turnaround.',
    },
    {
      icon: Wrench,
      name: 'Chip-Level Repair',
      description: 'Advanced motherboard and component-level repair by experienced technicians.',
    },
  ];

  const stats = [
    { value: '247+', label: 'Projects Completed' },
    { value: '89%', label: 'Client Satisfaction' },
    { value: '156', label: 'Students Trained' },
    { value: '4.7', label: 'Average Rating' },
  ];

  return (
    <>
      <Helmet>
        <title>TRIOCLUST® - Powering Businesses. Building Tech Careers.</title>
        <meta name="description" content="TRIOCLUST offers IT services, hardware repair, and industry-focused training programs in Amravati. Get started with professional tech solutions today." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero Section */}
        <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1684563983781-ce52a026f139" 
              alt="Modern technology workspace"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-secondary/80"></div>
          </div>

          <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
                Powering Businesses.<br />Building Tech Careers.
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
                Complete IT solutions, hardware services, and industry-focused training programs to help you succeed in the digital world.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-200 active:scale-95">
                  <Link to="/contact">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 transition-all duration-200 active:scale-95">
                  <Link to="/repair">Book a Service</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 transition-all duration-200 active:scale-95">
                  <Link to="/training">Join Internship</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Tech Ecosystem Section */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Complete tech ecosystem</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Three integrated pillars that power your digital transformation and career growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card border border-border rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Code className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">IT Services</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Custom websites, UI/UX design, and graphic design services to build your digital presence.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Wrench className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Hardware Services</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Professional laptop and desktop repair, chip-level services, and printer maintenance.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-card border border-border rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Training Programs</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Industry-oriented internships in web development, design, and hardware networking.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="section-spacing bg-muted">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From development to repair, we provide comprehensive tech solutions for businesses and individuals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} index={index} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button asChild size="lg" className="transition-all duration-200 active:scale-95">
                <Link to="/services">
                  View All Services <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Simple steps to get started with TRIOCLUST services.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { step: '01', title: 'Contact Us', description: 'Reach out through our contact form or call us directly to discuss your needs.' },
                { step: '02', title: 'Get a Quote', description: 'Receive a detailed proposal with timeline and pricing for your project.' },
                { step: '03', title: 'Start Working', description: 'We begin work on your project with regular updates and quality delivery.' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-6xl font-bold text-primary/20 mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="section-spacing bg-primary text-primary-foreground">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm md:text-base opacity-90">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Training Highlight */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Build your tech career with real projects</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Our industry-oriented training programs combine practical skills with real-world projects. Learn web development, graphic design, or hardware networking from experienced professionals.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start space-x-3">
                    <Award className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span>Work on live client projects during your internship</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Users className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span>Learn from industry professionals with years of experience</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <TrendingUp className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span>Build a portfolio that helps you land your first job</span>
                  </li>
                </ul>
                <Button asChild size="lg" className="transition-all duration-200 active:scale-95">
                  <Link to="/training">
                    Explore Training Programs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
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

        {/* Final CTA */}
        <section className="section-spacing bg-gradient-to-br from-primary to-secondary text-primary-foreground">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to get started?</h2>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Whether you need IT services, hardware repair, or want to join our training program, we're here to help you succeed.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 transition-all duration-200 active:scale-95">
                  <Link to="/contact">Contact Us Today</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 transition-all duration-200 active:scale-95">
                  <Link to="/about">Learn More About Us</Link>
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

export default HomePage;
