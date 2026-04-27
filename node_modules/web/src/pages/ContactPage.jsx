import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactForm from '@/components/ContactForm.jsx';
function ContactPage() {
  return <>
      <Helmet>
        <title>Contact Us - Get in Touch - TRIOCLUST®</title>
        <meta name="description" content="Contact TRIOCLUST for IT services, repair services, or training programs. Located at Rajkamal Square, Amravati. Call us or fill out our contact form." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero Section */}
        <section className="section-spacing bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{
              letterSpacing: '-0.02em'
            }}>
                Get in touch
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Have a project in mind or need a repair? We're here to help. Reach out and let's discuss how we can assist you.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-spacing bg-background">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }} className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold mb-6">Contact information</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Location</p>
                        <p className="text-muted-foreground">Behind Shirbhate Medical, Side of Surat Sarees, Namuna Galli. 1, Rajkamal Chowk, Badnera Rd, Amravati, Maharashtra 444601</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Phone</p>
                        <p className="text-muted-foreground">8698529636 | 9403234016</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Email</p>
                        <p className="text-muted-foreground">contact@gmail.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted rounded-xl p-6">
                  <h3 className="font-semibold mb-3">Business hours</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Monday - Saturday: 10:00 AM - 9:00 PM</p>
                    <p>Sunday: Open 10:00 AM - 06:00 PM</p>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }} className="bg-card border border-border rounded-2xl p-8">
                <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
                <ContactForm />
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>;
}
export default ContactPage;