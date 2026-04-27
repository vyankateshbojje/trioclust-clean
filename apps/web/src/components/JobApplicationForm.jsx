
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  position: z.string().min(1, 'Please select a position'),
  experience: z.string().min(1, 'Please select your experience level'),
});

function JobApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      // Store in localStorage
      const applications = JSON.parse(localStorage.getItem('jobApplications') || '[]');
      applications.push({
        ...data,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('jobApplications', JSON.stringify(applications));

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast.success('Application submitted successfully');
      reset();
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          type="text"
          placeholder="Your full name"
          className="mt-1.5 text-foreground placeholder:text-muted-foreground"
          {...register('name')}
        />
        {errors.name && (
          <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="your.email@example.com"
          className="mt-1.5 text-foreground placeholder:text-muted-foreground"
          {...register('email')}
        />
        {errors.email && (
          <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="Your phone number"
          className="mt-1.5 text-foreground placeholder:text-muted-foreground"
          {...register('phone')}
        />
        {errors.phone && (
          <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="position">Position</Label>
        <Select onValueChange={(value) => setValue('position', value)}>
          <SelectTrigger className="mt-1.5">
            <SelectValue placeholder="Select a position" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="intern">Intern</SelectItem>
            <SelectItem value="technician">Technician</SelectItem>
            <SelectItem value="developer">Developer</SelectItem>
            <SelectItem value="designer">Designer</SelectItem>
          </SelectContent>
        </Select>
        {errors.position && (
          <p className="text-sm text-destructive mt-1">{errors.position.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="experience">Experience Level</Label>
        <Select onValueChange={(value) => setValue('experience', value)}>
          <SelectTrigger className="mt-1.5">
            <SelectValue placeholder="Select experience level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="fresher">Fresher</SelectItem>
            <SelectItem value="1-2">1-2 years</SelectItem>
            <SelectItem value="3-5">3-5 years</SelectItem>
            <SelectItem value="5+">5+ years</SelectItem>
          </SelectContent>
        </Select>
        {errors.experience && (
          <p className="text-sm text-destructive mt-1">{errors.experience.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full transition-all duration-200 active:scale-95"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting...' : 'Submit Application'}
      </Button>
    </form>
  );
}

export default JobApplicationForm;
