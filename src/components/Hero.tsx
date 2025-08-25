import { ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'var(--gradient-hero)'
      }}
    >
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-orange rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particles ${8 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 8}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Accelerate Your{' '}
                <span className="gradient-text">Digital Growth</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-200 max-w-2xl leading-relaxed">
                Transform your business with cutting-edge web development, e-commerce solutions, 
                and strategic digital marketing that delivers measurable results.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Button
                  onClick={scrollToContact}
                  className="bg-orange hover:bg-orange-light text-orange-foreground font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-orange group"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-white text-black hover:bg-gery hover:text-primary font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-300"
                >
                  Our Services
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 lg:pt-12">
                <div className="text-center lg:text-left">
                  <div className="text-3xl lg:text-4xl font-bold text-orange">150+</div>
                  <div className="text-gray-300 text-sm lg:text-base">Projects Completed</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl lg:text-4xl font-bold text-orange">98%</div>
                  <div className="text-gray-300 text-sm lg:text-base">Client Satisfaction</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl lg:text-4xl font-bold text-orange">3x</div>
                  <div className="text-gray-300 text-sm lg:text-base">Average ROI</div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main Gradient Circle */}
              <div 
                className="w-80 h-80 lg:w-96 lg:h-96 rounded-full pulse-orange"
                style={{
                  background: 'var(--gradient-orange)',
                  filter: 'blur(1px)'
                }}
              />
              
              {/* Trending Up Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 lg:w-40 lg:h-40 bg-white rounded-full flex items-center justify-center floating-animation">
                  <TrendingUp className="w-16 h-16 lg:w-20 lg:h-20 text-primary" />
                </div>
              </div>

              {/* Outer Ring */}
              <div className="absolute -inset-4 border-2 border-orange/30 rounded-full floating-animation" 
                   style={{ animationDelay: '1s', animationDuration: '8s' }} />
              
              {/* Inner Dots */}
              <div className="absolute inset-8 border border-orange/20 rounded-full floating-animation" 
                   style={{ animationDelay: '2s', animationDuration: '10s' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;