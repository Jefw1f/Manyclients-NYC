import { Award, Users, MapPin, TrendingUp } from 'lucide-react';

export default function About() {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      number: "500+",
      label: "NYC Businesses Helped"
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      number: "5+",
      label: "Years of Experience"
    },
    {
      icon: <MapPin className="h-8 w-8 text-blue-600" />,
      number: "5",
      label: "NYC Boroughs Covered"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-blue-600" />,
      number: "95%",
      label: "Client Success Rate"
    }
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
              NYC Local SEO Experts Who Deliver Results
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                We're a team of NYC-based digital marketing specialists who understand the unique challenges 
                of competing in the world's most competitive market. Our mission is simple: help local NYC 
                businesses dominate Google Maps and attract more customers.
              </p>
              <p>
                Unlike generic SEO agencies, we specialize exclusively in local SEO for NYC businesses. 
                We know the neighborhoods, understand the competition, and have the proven strategies to 
                get your business noticed by the right customers at the right time.
              </p>
              <p>
                Our data-driven approach combines technical SEO expertise with deep local market knowledge. 
                We don't just improve your rankings – we transform your business into the go-to choice 
                for customers in your area.
              </p>
            </div>

            {/* Key Points */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-semibold text-gray-800">NYC-focused local SEO specialists</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-semibold text-gray-800">Proven track record with 500+ NYC businesses</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-semibold text-gray-800">Guaranteed results or money back</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-semibold text-gray-800">Transparent reporting and communication</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                Our NYC Success Story
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-xl shadow-sm">
                    <div className="flex justify-center mb-3">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-800 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission Statement */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-green-100 leading-relaxed">
                To help every NYC business owner achieve their dreams by dominating local search results 
                and connecting them with customers who need their services most.
              </p>
              <div className="mt-6">
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-green-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Partner With Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}