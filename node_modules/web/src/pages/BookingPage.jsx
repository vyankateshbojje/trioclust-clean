
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { CalendarCheck, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  date: z.string().min(1, 'Please select a date'),
  deviceType: z.string().min(1, 'Please select a device type'),
  modelNumber: z.string().min(2, 'Please provide the model number'),
  problemDescription: z.string().min(10, 'Please provide a detailed description (min 10 characters)'),
});

function BookingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      deviceType: '',
    }
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      const existingBookings = JSON.parse(localStorage.getItem('trioclust_bookings') || '[]');
      const newBooking = {
        id: crypto.randomUUID(),
        ...data,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      
      existingBookings.push(newBooking);
      localStorage.setItem('trioclust_bookings', JSON.stringify(existingBookings));

      // Simulate network request
      await new Promise((resolve) => setTimeout(resolve, 800));

      toast.success('Booking confirmed! We will contact you soon.');
      reset();
      setValue('deviceType', ''); // Reset select field
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: ShieldCheck,
      title: 'Expert Technicians',
      description: 'Our team comprises certified professionals with years of experience repairing all major brands.',
    },
    {
      icon: Clock,
      title: 'Fast Turnaround',
      description: 'We understand you need your device back quickly. Most standard repairs are completed within 24-48 hours.',
    },
    {
      icon: CheckCircle,
      title: 'Warranty Coverage',
      description: 'Rest easy with our post-repair warranty covering both parts and labor on serviced components.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Book Your Repair Service - TRIOCLUST®</title>
        <meta name="description" content="Schedule your laptop or desktop repair service with TRIOCLUST's expert technicians in Amravati." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto"
            >
              <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <CalendarCheck className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-balance">
                Book Your Repair Service
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Schedule your laptop or desktop repair with our expert technicians. Quick, reliable, and transparent service.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Booking Form & Benefits */}
        <section className="section-spacing bg-background flex-1">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
              
              {/* Form Column */}
              <motion.div 
                className="lg:col-span-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="shadow-lg border-border/50">
                  <CardContent className="p-6 sm:p-10">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-sm font-medium">Full Name <span className="text-destructive">*</span></Label>
                          <Input
                            id="name"
                            placeholder="John Doe"
                            className="bg-background"
                            {...register('name')}
                          />
                          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-medium">Email Address <span className="text-destructive">*</span></Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            className="bg-background"
                            {...register('email')}
                          />
                          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                        </div>

                        {/* Date */}
                        <div className="space-y-2">
                          <Label htmlFor="date" className="text-sm font-medium">Preferred Date <span className="text-destructive">*</span></Label>
                          <Input
                            id="date"
                            type="date"
                            className="bg-background"
                            min={new Date().toISOString().split('T')[0]}
                            {...register('date')}
                          />
                          {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
                        </div>

                        {/* Device Type */}
                        <div className="space-y-2">
                          <Label htmlFor="deviceType" className="text-sm font-medium">Device Type <span className="text-destructive">*</span></Label>
                          <Select onValueChange={(value) => setValue('deviceType', value)}>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select device type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Laptop">Laptop</SelectItem>
                              <SelectItem value="Desktop">Desktop</SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.deviceType && <p className="text-sm text-destructive">{errors.deviceType.message}</p>}
                        </div>

                        {/* Model Number */}
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="modelNumber" className="text-sm font-medium">Brand & Model Number <span className="text-destructive">*</span></Label>
                          <Input
                            id="modelNumber"
                            placeholder="e.g. Dell XPS 13 9310"
                            className="bg-background"
                            {...register('modelNumber')}
                          />
                          {errors.modelNumber && <p className="text-sm text-destructive">{errors.modelNumber.message}</p>}
                        </div>

                        {/* Problem Description */}
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="problemDescription" className="text-sm font-medium">Problem Description <span className="text-destructive">*</span></Label>
                          <Textarea
                            id="problemDescription"
                            placeholder="Please describe the issue you are experiencing in detail..."
                            className="min-h-[120px] bg-background resize-y"
                            {...register('problemDescription')}
                          />
                          {errors.problemDescription && <p className="text-sm text-destructive">{errors.problemDescription.message}</p>}
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full text-base font-semibold py-6 transition-all duration-200 active:scale-[0.98]"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Processing...' : 'Book Service'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Benefits Column */}
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="bg-muted rounded-2xl p-8 border border-border/50">
                  <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
                  <div className="space-y-8">
                    {benefits.map((benefit, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="flex-shrink-0 mt-1 w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                          <benefit.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-1">{benefit.title}</h4>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-primary text-primary-foreground rounded-2xl p-8 shadow-lg">
                  <h4 className="font-semibold text-lg mb-2">Need immediate assistance?</h4>
                  <p className="text-primary-foreground/80 text-sm mb-6">
                    If your issue is urgent, you can walk directly into our service center during business hours or call us.
                  </p>
                  <p className="font-bold text-xl tracking-tight mb-1">+91 XXXXX XXXXX</p>
                  <p className="text-sm text-primary-foreground/70">Mon - Sat, 10:00 AM - 7:00 PM</p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default BookingPage;
