import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';
import About from '@/components/About';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import StickyButton from '@/components/StickyButton';

export default function Index() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Services />
      <Benefits />
      <Testimonials />
      <About />
      <FAQ />
      <Contact />
      <StickyButton />
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">NYC Local SEO Experts</h3>
              <p className="text-gray-300 leading-relaxed">
                Helping NYC businesses dominate Google Maps and attract more local customers 
                since 2019. Your success is our mission.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#benefits" className="hover:text-white transition-colors">Why Choose Us</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Success Stories</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <p>📞 (555) NYC-SEO</p>
                <p>✉️ hello@nyc-local-seo.com</p>
                <p>📍 Serving All NYC Boroughs</p>
                <p>🕒 24/7 Support Available</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 NYC Local SEO Experts. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}