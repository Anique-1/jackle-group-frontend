import { Rocket, Users, Target, Clock } from 'lucide-react';
import aboutImage from '@/assets/about-team.jpg';

const About = () => {
  const stats = [
    {
      icon: Users,
      number: '150+',
      label: 'Projects Completed',
      description: 'Successfully delivered projects across various industries'
    },
    {
      icon: Target,
      number: '98%',
      label: 'Client Satisfaction',
      description: 'Consistently exceeding client expectations'
    },
    {
      icon: Rocket,
      number: '3x',
      label: 'Average ROI Increase',
      description: 'Measurable growth for our clients'
    },
    {
      icon: Clock,
      number: '24/7',
      label: 'Support Available',
      description: 'Round-the-clock assistance when you need it'
    }
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">
                Why Choose Jackle Marketing?
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                We're not just another digital agency. We're your growth partners, committed to 
                understanding your unique business challenges and crafting solutions that drive 
                real, measurable results.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our team combines technical expertise with creative vision, ensuring every project 
                we deliver not only looks great but performs exceptionally in the competitive 
                digital marketplace.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-orange rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">Results-Driven Approach</h4>
                  <p className="text-muted-foreground">Every strategy is designed with your ROI in mind</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-orange rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">Cutting-Edge Technology</h4>
                  <p className="text-muted-foreground">We use the latest tools and technologies to stay ahead</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-orange rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">Transparent Communication</h4>
                  <p className="text-muted-foreground">Regular updates and clear reporting on progress</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative">
              {/* Main Card */}
              <div className="relative rounded-2xl overflow-hidden floating-animation shadow-2xl">
                <img 
                  src={aboutImage} 
                  alt="Team collaboration and growth"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-orange/60"></div>
                <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                  <div>
                    <Rocket className="w-16 h-16 text-white mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2 text-white">Ready to Launch?</h3>
                    <p className="text-white/90">Let's accelerate your digital growth together</p>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-orange/20 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-xl" />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-orange/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange/20 transition-colors duration-300">
                  <IconComponent className="w-8 h-8 text-orange" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2 group-hover:text-orange transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="font-semibold text-foreground mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;