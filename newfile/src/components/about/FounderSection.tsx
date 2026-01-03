import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function FounderSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-lg overflow-hidden shadow-xl" data-aos="fade-right">
            <img 
              src="../../02.jpeg"
              alt="SIRPRA Founder" 
              className="w-full h-full mb-4 object-cover"
            />

<img 
              src="../../01.png"
              alt="SIRPRA Founder" 
              className="w-full h-full mb-4 object-cover"
            />

<img 
              src="../../03.jpeg"
              alt="SIRPRA Founder" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div data-aos="fade-left">
            <h2 className="text-3xl font-bold mb-6">Our Founder</h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 1998, SIRPRA was established with a clear vision: to bridge the gap between manufacturers 
              and markets through innovative strategies and meaningful connections.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our founder identified the challenges faced by manufacturers in reaching the right markets and 
              distributors in finding quality products. This insight led to the creation of SIRPRA, a platform 
              that connects these entities while providing strategic guidance for sustainable growth.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              With a background in business development and market research, our founder has shaped SIRPRA 
              into a trusted partner for businesses across multiple industries, helping them navigate 
              challenges and capitalize on opportunities.
            </p>
            
            <div className="relative mt-12 pt-12 border-t border-gray-200">
              <h3 className="text-xl font-bold mb-8">SIRPRA Timeline</h3>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:w-0.5 before:-translate-x-1/2 before:bg-gradient-to-b before:from-blue-600 before:to-blue-300">
                {[
                  { year: '1998', text: 'Founded with a focus on market connectivity' },
                  { year: '2002', text: 'Expanded services to include business strategy and innovation' },
                  { year: '2012', text: 'Reached milestone of 1000+ associates' },
                  { year: '2017', text: 'Expanded operations to three states across India' },
                  { year: '2023', text: 'Surpassed 3000 partners and associates milestone' },
                  { year: 'Today', text: 'Continuing to innovate and connect businesses across industries' }
                ].map((item, index) => (
                  <div 
                    key={item.year}
                    className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-4 before:w-4 before:rounded-full before:bg-blue-600 before:ring-4 before:ring-blue-100"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="font-bold text-blue-600 mb-1">{item.year}</div>
                      <div className="text-gray-600">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}