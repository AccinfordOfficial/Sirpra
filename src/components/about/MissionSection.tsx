import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, TrendingUp } from 'lucide-react';

export default function MissionSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            At SIRPRA, we're committed to connecting businesses with opportunities, providing strategic guidance, 
            and fostering innovation to help our partners achieve sustainable growth.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-white hover:shadow-md transition-all" data-aos="fade-up" data-aos-delay="100">
          <img src="../../vision.png" className='w-100'/>
            <CardContent className="p-6">
             
              <h3 className="text-xl font-bold mb-3">Vision</h3>
              <p className="text-gray-600">
                To be the premier connector of manufacturers and markets, enabling businesses to 
                maximize their potential through strategic guidance and meaningful partnerships.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white hover:shadow-md transition-all" data-aos="fade-up" data-aos-delay="200">
          <img src="../../values.png" className='w-100'/>
            <CardContent className="p-6">
              
              <h3 className="text-xl font-bold mb-3">Values</h3>
              <p className="text-gray-600">
                We believe in integrity, innovation, and collaboration. Our approach is built on 
                respect for every business's unique needs and a commitment to delivering measurable results.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white hover:shadow-md transition-all" data-aos="fade-up" data-aos-delay="300">
          <img src="../../goals.png" className='w-100'/>
            <CardContent className="p-6">
              
              <h3 className="text-xl font-bold mb-3">Goals</h3>
              <p className="text-gray-600">
                To create a vibrant ecosystem where businesses can thrive, innovate, and grow 
                through access to the right resources, strategies, and market connections.
              </p>
            </CardContent>
          </Card>
        </div>
        
        <div className="mt-16" data-aos="fade-up" data-aos-delay="400">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold mb-6 text-center">Our Core Beliefs</h3>
            <img src="../../core1.png" className='w-100'/>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
           
              <div className="p-6 border border-gray-100 rounded-lg hover:bg-gray-50 transition-all">
              
                <h4 className="text-xl font-bold mb-2">Work is Worship</h4>
                <p className="text-gray-600">
                  We approach every project with dedication and respect, treating our work as a sacred commitment.
                </p>
              </div>
              
              <div className="p-6 border border-gray-100 rounded-lg hover:bg-gray-50 transition-all">
                <h4 className="text-xl font-bold mb-2">Create Your Own Path</h4>
                <p className="text-gray-600">
                  We encourage innovation and original thinking, helping businesses find their unique way forward.
                </p>
              </div>
              
              <div className="p-6 border border-gray-100 rounded-lg hover:bg-gray-50 transition-all">
                <h4 className="text-xl font-bold mb-2">Take Opportunity – Create Opportunities</h4>
                <p className="text-gray-600">
                  We believe in seizing opportunities and creating new ones, both for ourselves and our partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}