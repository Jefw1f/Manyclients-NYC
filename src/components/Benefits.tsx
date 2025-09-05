import { CheckCircle, TrendingUp, Phone, Users, MapPin, Clock } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: <MapPin className="h-8 w-8 text-green-600" />,
      title: "More Visibility in NYC",
      description: "Appear at the top of Google Maps when NYC customers search for your services"
    },
    {
      icon: <Phone className="h-8 w-8 text-green-600" />,
      title: "More Phone Calls",
      description: "Get 3x more calls from qualified local customers ready to buy"
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "More Walk-in Customers",
      description: "Drive foot traffic to your NYC location with optimized local presence"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: "Proven Results",
      description: "95% of our clients see improved rankings within 30 days"
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-green-600" />,
      title: "Guaranteed Success",
      description: "We guarantee first page rankings or your money back"
    },
    {
      icon: <Clock className="h-8 w-8 text-green-600" />,
      title: "Fast Results",
      description: "See improvements in your local rankings within 2-4 weeks"
    }
  ];

  return (
    <section id="benefits" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Why Choose Our NYC Local SEO Services?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We help NYC businesses dominate local search results and attract more customers than ever before
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex-shrink-0 p-3 bg-green-100 rounded-full">
                {benefit.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Success Stories Section */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Real Results for NYC Businesses
              </h3>
              <p className="text-blue-100 text-lg mb-6">
                Our proven strategies have helped hundreds of NYC businesses increase their local visibility and revenue.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400" />
                  <span>Average 250% increase in phone calls</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400" />
                  <span>85% of clients rank in top 3 within 60 days</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400" />
                  <span>Average ROI of 400% within 6 months</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">500+</div>
                <div className="text-blue-200 mb-4">NYC Businesses Served</div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-400">95%</div>
                    <div className="text-sm text-blue-200">Success Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-400">4.9★</div>
                    <div className="text-sm text-blue-200">Client Rating</div>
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