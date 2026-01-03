import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, Users, Award } from 'lucide-react';

export default function AboutPreview() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold mb-6">About SIRPRA</h2>
            <p className="text-lg text-gray-600 mb-6 text-justify">
              <span className='font-italibold'>Nandigama Shiva Prasad</span>, born on October 2, 1979, in <span className='font-italibold'>Nagarjuna Sagar</span>, is the visionary founder of <span className='font-italibold'>SIRPRA</span>. With over 27 years of experience in the trade industry, his entrepreneurial journey began in the year 1998 with a modest retail shop in his hometown. Driven by dedication, insight, and a deep understanding of market dynamics, he steadily expanded his reach, laying the foundation for a thriving wholesale network that now spans Telangana, Andhra Pradesh, and Karnataka.
            </p>
            <p className="text-lg text-gray-600 mb-8 text-justify">
              Under his leadership, SIRPRA has grown into a trusted platform that connects over 3000 partners, including dealers, builders, and suppliers—from remote villages to urban centers. More than just a business, SIRPRA is a comprehensive ecosystem offering smart services, integrated solutions, project execution, resource management, market research, and strategic partnerships.
            </p>

            <p className="text-lg text-gray-600 mb-8 text-justify">
              Shiva Prasad’s commitment to bridging the gap between manufacturers and end-users continues to inspire innovation and collaboration across the region.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <Card data-aos="fade-up" data-aos-delay="100">
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <Clock className="h-10 w-10 text-primary mb-2" />
                  <h3 className="font-bold">Since 1998</h3>
                  <p className="text-sm text-gray-500">Years of Experience</p>
                </CardContent>
              </Card>
              
              <Card data-aos="fade-up" data-aos-delay="200">
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <Users className="h-10 w-10 text-primary mb-2" />
                  <h3 className="font-bold">6000+</h3>
                  <p className="text-sm text-gray-500">Partners & Associates</p>
                </CardContent>
              </Card>
              
              <Card data-aos="fade-up" data-aos-delay="300">
                <CardContent className="p-4 flex flex-col items-center text-center">
                  <Award className="h-10 w-10 text-primary mb-2" />
                  <h3 className="font-bold">5 States</h3>
                  <p className="text-sm text-gray-500">Business Presence</p>
                </CardContent>
              </Card>
            </div>
            
            <Button size="lg" data-aos="fade-up" data-aos-delay="400">
              <a href="/about" className="flex items-center">
                Read Our Story <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
          
          <div className="relative rounded-lg overflow-hidden shadow-xl" data-aos="fade-left">
            <img 
              src="../../aboutus.jpeg" 
              alt="SIRPRA Team" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}