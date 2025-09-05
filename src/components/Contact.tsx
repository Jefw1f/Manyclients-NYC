import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your Node.js backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        businessType: '',
        message: ''
      });
    }, 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-green-50 rounded-2xl p-12">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-gray-800 mb-4">
                Thank You for Your Interest!
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                We've received your information and will contact you within 24 hours to discuss 
                how we can help your NYC business dominate local search results.
              </p>
              <p className="text-green-600 font-semibold">
                Get ready to see more customers, more calls, and more revenue!
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Ready to Dominate NYC Local Search?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get your free consultation and discover how we can help your business attract more customers
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Get Your Free Local SEO Audit
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Your full name"
                    required
                    className="h-12"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="(555) 123-4567"
                    required
                    className="h-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Business Type *
                </label>
                <Select onValueChange={(value) => handleInputChange('businessType', value)}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select your business type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="restaurant">Restaurant/Food Service</SelectItem>
                    <SelectItem value="retail">Retail Store</SelectItem>
                    <SelectItem value="professional">Professional Services</SelectItem>
                    <SelectItem value="healthcare">Healthcare/Medical</SelectItem>
                    <SelectItem value="automotive">Automotive</SelectItem>
                    <SelectItem value="beauty">Beauty/Salon</SelectItem>
                    <SelectItem value="fitness">Fitness/Gym</SelectItem>
                    <SelectItem value="legal">Legal Services</SelectItem>
                    <SelectItem value="real-estate">Real Estate</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tell Us About Your Goals
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="What are your main goals? How many locations do you have? What's your biggest challenge with getting customers?"
                  rows={4}
                  className="resize-none"
                />
              </div>

              <Button type="submit" className="w-full btn-secondary text-lg py-4">
                Grow My Business Now - Get Free Audit
              </Button>

              <p className="text-sm text-gray-500 text-center">
                No spam, ever. We'll contact you within 24 hours to discuss your Local SEO strategy.
              </p>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Get In Touch Today
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Ready to see your NYC business at the top of Google Maps? Our Local SEO experts 
                are standing by to help you attract more customers and grow your revenue.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                <Phone className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="font-semibold text-gray-800">Call Us Now</div>
                  <div className="text-blue-600 font-bold text-lg">(555) NYC-SEO</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                <Mail className="h-8 w-8 text-green-600" />
                <div>
                  <div className="font-semibold text-gray-800">Email Us</div>
                  <div className="text-green-600">hello@nyc-local-seo.com</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <MapPin className="h-8 w-8 text-gray-600" />
                <div>
                  <div className="font-semibold text-gray-800">Serving All NYC</div>
                  <div className="text-gray-600">Manhattan, Brooklyn, Queens, Bronx, Staten Island</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div>
                  <div className="font-semibold text-gray-800">Response Time</div>
                  <div className="text-yellow-600">Within 24 hours guaranteed</div>
                </div>
              </div>
            </div>

            {/* Guarantee */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
              <h4 className="text-xl font-bold mb-3">Our Guarantee</h4>
              <p className="text-green-100">
                We're so confident in our Local SEO results that we offer a 90-day money-back guarantee. 
                If you don't see improved rankings and more customers, you get your money back.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}