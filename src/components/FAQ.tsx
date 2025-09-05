import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does it take to see results from Local SEO?",
      answer: "Most NYC businesses start seeing improvements in their Google Maps rankings within 2-4 weeks. Significant results typically occur within 30-60 days. However, Local SEO is an ongoing process, and the best results come from consistent optimization over 3-6 months."
    },
    {
      question: "What makes your NYC Local SEO different from other agencies?",
      answer: "We specialize exclusively in NYC Local SEO and understand the unique challenges of this competitive market. Our team knows the local neighborhoods, competition levels, and customer behavior patterns. We focus on results that matter: more calls, more customers, and more revenue for your business."
    },
    {
      question: "Do you guarantee first page rankings on Google Maps?",
      answer: "Yes! We're so confident in our Local SEO strategies that we offer a money-back guarantee. If we don't get your business ranking on the first page of Google Maps for your target keywords within 90 days, you get your money back."
    },
    {
      question: "How much does Local SEO cost for NYC businesses?",
      answer: "Our Local SEO packages start at $997/month and vary based on your industry competition and business goals. We offer custom solutions for each client. The investment typically pays for itself within the first month through increased customer calls and visits."
    },
    {
      question: "What's included in your Local SEO service?",
      answer: "Our comprehensive service includes Google Business Profile optimization, local keyword research, citation building, review management, website optimization, local content creation, and monthly reporting. We handle everything needed to dominate local search results."
    },
    {
      question: "Can you help businesses in all NYC boroughs?",
      answer: "Absolutely! We serve businesses across all five NYC boroughs: Manhattan, Brooklyn, Queens, The Bronx, and Staten Island. Our strategies are customized for each area's unique characteristics and competition levels."
    },
    {
      question: "What if my business doesn't have a website?",
      answer: "No problem! We create fast, mobile-friendly websites optimized for local search as part of our comprehensive service. Your new website will be designed to convert visitors into customers and rank well in local search results."
    },
    {
      question: "How do you measure Local SEO success?",
      answer: "We track key metrics that matter to your business: Google Maps ranking positions, phone call increases, website traffic from local searches, customer reviews, and most importantly, your revenue growth. You'll receive detailed monthly reports showing your progress."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about Local SEO for NYC businesses
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-800 pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="h-6 w-6 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-6 w-6 text-blue-600 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Get personalized answers and a free Local SEO audit for your NYC business
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-lg px-8 py-4"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}