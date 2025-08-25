import { Globe, ShoppingCart, Store, Search, Smartphone, BarChart3 } from 'lucide-react';
import webDevImage from '@/assets/service-web-dev.jpg';
import ecommerceImage from '@/assets/service-ecommerce.jpg';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Custom, responsive websites built with modern technologies. From landing pages to complex web applications, we create digital experiences that convert visitors into customers.',
      features: ['Responsive Design', 'Fast Loading', 'SEO Optimized', 'Modern UI/UX']
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce Solutions',
      description: 'Complete e-commerce platforms that drive sales. We build secure, scalable online stores with seamless payment integration and inventory management.',
      features: ['Payment Integration', 'Inventory Management', 'Order Tracking', 'Mobile Optimized']
    },
    {
      icon: Store,
      title: 'Shopify Development',
      description: 'Expert Shopify store setup and customization. From theme development to app integration, we optimize your Shopify store for maximum conversions.',
      features: ['Custom Themes', 'App Integration', 'Performance Optimization', 'Conversion Focus']
    },
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Boost your search rankings with our comprehensive SEO strategies. We optimize your website to attract more organic traffic and qualified leads.',
      features: ['Keyword Research', 'On-Page SEO', 'Technical SEO', 'Content Strategy']
    },
    {
      icon: Smartphone,
      title: 'Digital Marketing',
      description: 'Multi-channel marketing campaigns that deliver results. From social media management to PPC advertising, we grow your online presence.',
      features: ['Social Media', 'PPC Campaigns', 'Content Marketing', 'Email Marketing']
    },
    {
      icon: BarChart3,
      title: 'Analytics & Strategy',
      description: 'Data-driven insights to optimize your digital performance. We track, analyze, and refine your marketing efforts for maximum ROI.',
      features: ['Performance Tracking', 'ROI Analysis', 'Strategic Planning', 'Growth Optimization']
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions designed to elevate your brand and drive sustainable growth
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-orange"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                
                <div className="p-8">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-orange/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-orange" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-card-foreground mb-4 group-hover:text-orange transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-orange rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange/5 to-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;