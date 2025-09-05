import { Button } from '@/components/ui/button';
import { Phone, MapPin, TrendingUp } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="gradient-bg text-white section-padding min-h-screen flex items-center">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Rank Your NYC Business at the{' '}
                <span className="text-yellow-400">Top of Google Maps</span>
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
                Get more calls, more visits, and more local customers with proven Local SEO strategies.
              </p>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">500+</div>
                <div className="text-sm text-blue-200">NYC Businesses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">95%</div>
                <div className="text-sm text-blue-200">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">3x</div>
                <div className="text-sm text-blue-200">More Customers</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToContact}
                className="btn-secondary text-lg px-8 py-4"
              >
                Get a Free Consultation
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-800 text-lg px-8 py-4"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now: (555) NYC-SEO
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-yellow-400" />
                <span className="text-sm">Serving All 5 NYC Boroughs</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-400" />
                <span className="text-sm">Guaranteed Results</span>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 animate-float">
              <div className="space-y-6">
                <div className="bg-green-500 text-white p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
                    <span className="font-semibold">Your Business</span>
                  </div>
                  <div className="text-sm mt-2">📍 #1 on Google Maps</div>
                </div>
                
                <div className="space-y-3">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <div className="text-sm">📞 +250% More Calls</div>
                  </div>
                  <div className="bg-white/20 p-3 rounded-lg">
                    <div className="text-sm">👥 +180% More Customers</div>
                  </div>
                  <div className="bg-white/20 p-3 rounded-lg">
                    <div className="text-sm">💰 +300% More Revenue</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}