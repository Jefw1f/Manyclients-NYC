import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Maria Rodriguez",
      business: "Rodriguez Family Restaurant",
      location: "Queens, NY",
      rating: 5,
      text: "Before working with them, we barely got any calls from Google. Now we're booked solid every weekend! Our restaurant went from invisible to the #1 Mexican restaurant in Queens on Google Maps.",
      results: "+300% more reservations"
    },
    {
      name: "David Chen",
      business: "Chen's Auto Repair",
      location: "Brooklyn, NY",
      rating: 5,
      text: "I was skeptical about SEO, but these guys delivered. We went from page 3 to #1 for 'auto repair Brooklyn' in just 6 weeks. My phone doesn't stop ringing!",
      results: "+250% more customers"
    },
    {
      name: "Sarah Johnson",
      business: "Johnson Law Firm",
      location: "Manhattan, NY",
      rating: 5,
      text: "As a small law firm competing against big names, we needed every advantage. Their local SEO strategy got us ranking above firms with 10x our budget. Incredible ROI!",
      results: "+400% more consultations"
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            What NYC Business Owners Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from real NYC businesses that transformed their local presence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="card-shadow border-0 relative overflow-hidden">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 text-blue-100">
                  <Quote className="h-12 w-12" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </blockquote>

                {/* Results Badge */}
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6 inline-block">
                  {testimonial.results}
                </div>

                {/* Author Info */}
                <div className="border-t pt-6">
                  <div className="font-bold text-gray-800 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-blue-600 font-semibold">
                    {testimonial.business}
                  </div>
                  <div className="text-gray-500 text-sm">
                    {testimonial.location}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Join 500+ Successful NYC Businesses
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-800">500+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">95%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-800">4.9★</div>
                <div className="text-gray-600">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">3x</div>
                <div className="text-gray-600">More Customers</div>
              </div>
            </div>
            <div className="mt-8">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary text-lg px-8 py-4"
              >
                Get Your Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}