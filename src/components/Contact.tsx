import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
        }),
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "We'll get back to you within 24 hours.",
        });
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      } else {
        const data = await response.json();
        toast({
          title: "Error",
          description: data.detail || "Failed to send message. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to connect to server. Please try again.",
        variant: "destructive",
      });
    }

    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'jacklemarketing.com@gmail.com',
      href: 'mailto:jacklemarketing.com@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+97333690539',
      href: 'tel:+97333690539'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Manama, Bahrain'
    }
  ];

  return (
    <section 
      id="contact" 
      className="py-16 lg:py-24 relative overflow-hidden"
      style={{ background: 'var(--gradient-primary)' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-orange rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particles ${10 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
                Ready to Grow Your Business?
              </h2>
              <p className="text-xl text-gray-200 leading-relaxed">
                Let's discuss how we can help transform your digital presence and accelerate your growth.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 bg-orange/20 rounded-lg flex items-center justify-center group-hover:bg-orange/30 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-orange" />
                    </div>
                    <div>
                      <div className="text-gray-300 text-sm">{info.label}</div>
                      <a
                        href={info.href}
                        className="text-white text-lg font-medium hover:text-orange transition-colors duration-300"
                      >
                        {info.value}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4">Why Partner With Us?</h3>
              <ul className="space-y-3 text-gray-200">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange rounded-full mr-3" />
                  Free consultation and project assessment
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange rounded-full mr-3" />
                  Transparent pricing with no hidden costs
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange rounded-full mr-3" />
                  Dedicated project manager for your account
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange rounded-full mr-3" />
                  24/7 support throughout the project lifecycle
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-300 focus:border-orange focus:ring-orange"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-300 focus:border-orange focus:ring-orange"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-white font-medium mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-300 focus:border-orange focus:ring-orange"
                    placeholder="e.g. +1234567890"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-white font-medium mb-2">
                    Service Interested In
                  </label>
                  <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-orange focus:ring-orange">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="website-development">Website Development</SelectItem>
                      <SelectItem value="ecommerce-solutions">E-commerce Solutions</SelectItem>
                      <SelectItem value="shopify-development">Shopify Development</SelectItem>
                      <SelectItem value="seo-optimization">SEO Optimization</SelectItem>
                      <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                      <SelectItem value="analytics-strategy">Analytics & Strategy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2">
                    Project Details *
                  </label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-300 focus:border-orange focus:ring-orange min-h-[120px] resize-none"
                    placeholder="Tell us about your project, goals, and timeline..."
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange hover:bg-orange-light text-orange-foreground font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-orange disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>

            <p className="text-gray-300 text-sm mt-4 text-center">
              We typically respond within 24 hours during business hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
