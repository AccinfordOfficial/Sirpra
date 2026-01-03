import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Compass, Lightbulb } from 'lucide-react';

export default function MottoSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Guiding Principles</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            These core values drive everything we do at SIRPRA, shaping our approach to business 
            and defining our relationship with our partners and clients.
          </p>
        </div>
        
        <div className="space-y-16">
          {[
            {
              icon: Star,
              title: "Work is Worship",
              description: "We approach every project with dedication, respect, and a commitment to excellence. Just as worship requires devotion, our work demands nothing less than our best efforts and full attention.",
              gradient: "from-blue-500 to-purple-500",
              iconBg: "bg-blue-50",
              iconColor: "text-blue-500",
              img: '../../worship.png',
              values: [
                { title: "Excellence", description: "We strive for excellence in everything we do, no matter how small the task." },
                { title: "Dedication", description: "We are fully committed to achieving the best possible outcomes for our clients." },
                { title: "Integrity", description: "We conduct our business with the highest ethical standards and transparency." }
              ]
            },
            {
              icon: Compass,
              title: "Create Your Own Path",
              description: "We believe in innovation and original thinking. Rather than following well-trodden paths, we encourage our partners to chart their own course toward success, guided by strategic insights and market knowledge.",
              gradient: "from-green-500 to-emerald-500",
              iconBg: "bg-green-50",
              iconColor: "text-green-500",
              img: '../../ownpath.png',
              values: [
                { title: "Innovation", description: "We think outside the box to develop unique solutions for unique challenges." },
                { title: "Adaptability", description: "We remain flexible and responsive to changing market conditions and client needs." },
                { title: "Vision", description: "We help our partners see beyond immediate challenges to long-term opportunities." }
              ]
            },
            {
              icon: Lightbulb,
              title: "Take Opportunity – Create Opportunities",
              description: "We believe in recognizing and seizing opportunities while actively creating new ones. This dual approach enables our partners to not only benefit from existing market conditions but also to shape their own future in the business landscape.",
              gradient: "from-amber-500 to-orange-500",
              iconBg: "bg-amber-50",
              iconColor: "text-amber-500",
              img: '../../opportunity.png',
              values: [
                { title: "Proactivity", description: "We anticipate challenges and opportunities rather than simply reacting to them." },
                { title: "Resourcefulness", description: "We leverage available resources creatively to maximize results and create value." },
                { title: "Empowerment", description: "We equip our partners with the tools, knowledge, and connections they need to succeed." }
              ]
            }
          ].map((motto, index) => (
            <div 
              key={motto.title}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className={`h-2 bg-gradient-to-r ${motto.gradient}`} />
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-start gap-8">
                  <div>
                    <img src={motto.img} className='w-100' />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">{motto.title}</h3>
                    <p className="text-lg text-gray-600 mb-8">{motto.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {motto.values.map((value, vIndex) => (
                        <Card 
                          key={value.title}
                          className="bg-gray-50 border-none"
                          data-aos="fade-up"
                          data-aos-delay={vIndex * 100}
                        >
                          <CardContent className="p-6">
                            <h4 className="font-bold mb-2">{value.title}</h4>
                            <p className="text-gray-600 text-sm">{value.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}