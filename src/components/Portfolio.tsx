import { ExternalLink, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import fashionPortfolio from '@/assets/portfolio-fashion.jpg';
import corporatePortfolio from '@/assets/portfolio-corporate.jpg';
import restaurantPortfolio from '@/assets/portfolio-restaurant.jpg';

const Portfolio = () => {
  const projects = [
    {
      title: 'Fashion E-commerce Platform',
      description: 'Complete Shopify store redesign that increased conversions by 245% and reduced cart abandonment by 40%.',
      results: [
        '245% increase in conversions',
        '40% reduction in cart abandonment',
        '180% boost in mobile sales'
      ],
      tags: ['Shopify', 'E-commerce', 'UX Design'],
      image: fashionPortfolio,
      category: 'E-commerce'
    },
    {
      title: 'Corporate Website Redesign',
      description: 'Modern, responsive website with integrated CMS that improved user engagement by 180% and lead generation by 120%.',
      results: [
        '180% improvement in user engagement',
        '120% increase in lead generation',
        '65% faster loading times'
      ],
      tags: ['Web Development', 'SEO', 'CMS'],
      image: corporatePortfolio,
      category: 'Web Development'
    },
    {
      title: 'Restaurant Digital Transformation',
      description: 'Full digital marketing campaign including website, social media, and local SEO that increased online orders by 320%.',
      results: [
        '320% increase in online orders',
        '200% growth in social following',
        '150% improvement in local rankings'
      ],
      tags: ['Digital Marketing', 'Local SEO', 'Social Media'],
      image: restaurantPortfolio,
      category: 'Digital Marketing'
    }
  ];

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">
            Featured Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore our recent projects and see how we've helped businesses transform their digital presence
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-3"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Image/Icon Section */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-orange text-orange-foreground">
                    {project.category}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-orange transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Results */}
                <div className="space-y-2 mb-6">
                  {project.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="flex items-center text-sm">
                      <TrendingUp className="w-4 h-4 text-orange mr-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{result}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  variant="ghost"
                  className="w-full text-orange hover:text-orange-foreground hover:bg-orange transition-all duration-300 group/btn"
                >
                  View Case Study
                  <ExternalLink className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-orange/0 group-hover:border-orange/20 rounded-xl transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-card">
            <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's create something amazing together. Get in touch to discuss your project and see how we can help you achieve similar results.
            </p>
            <Button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-orange hover:bg-orange-light text-orange-foreground font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-orange"
            >
              Start Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;