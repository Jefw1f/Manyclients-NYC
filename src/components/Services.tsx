import { MapPin, Star, Globe } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Services() {
  const services = [
    {
      icon: <MapPin className="h-12 w-12 text-blue-800" />,
      title: "Google Maps Ranking",
      description: "Get your NYC business to rank #1 in Google Maps for your target keywords. Dominate local search results and attract more customers.",
      features: ["Local keyword optimization", "Google My Business setup", "Review management", "Local citations"]
    },
    {
      icon: <Star className="h-12 w-12 text-blue-800" />,
      title: "Google Business Profile Optimization",
      description: "Optimize your Google Business Profile to convert more visitors into customers. Professional setup and ongoing management.",
      features: ["Profile optimization", "Photo management", "Post scheduling", "Q&A management"]
    },
    {
      icon: <Globe className="h-12 w-12 text-blue-800" />,
      title: "Website Creation for Local Businesses",
      description: "Get a fast, mobile-friendly website designed to convert local customers. SEO-optimized and Google-ready.",
      features: ["Mobile-responsive design", "Local SEO integration", "Fast loading speed", "Conversion optimization"]
    }
  ];

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Our NYC Local SEO Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything your NYC business needs to dominate local search results and attract more customers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="card-shadow border-0 h-full">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-4 bg-blue-50 rounded-full w-fit">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-gray-800 mb-2">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <button className="w-full btn-primary">
                    Learn More
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Ready to Dominate NYC Local Search?
            </h3>
            <p className="text-gray-600 mb-6">
              Join 500+ NYC businesses that trust us to grow their local presence
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary text-lg px-8 py-4"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}