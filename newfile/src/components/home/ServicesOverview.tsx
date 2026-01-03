import { ArrowRight, BarChart2, Lightbulb, Database, Network, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const services = [
  {
    title: 'Strategy',
    description: 'Well-planned methods and market advantage insights to position your business for success.',
    icon: BarChart2,
    href: '/services#strategy',
    color: 'bg-blue-500/10 text-blue-500',
    img: '../../strategy.jpeg'
  },
  {
    title: 'Innovation',
    description: 'Future-ready planning and growth-driven strategies to keep you ahead of the competition.',
    icon: Lightbulb,
    href: '/services#innovation',
    color: 'bg-amber-500/10 text-amber-500',
     img: '../../innovation.jpeg'
  },
  {
    title: 'Resources',
    description: 'Technology, financial guidance, and access to skilled manpower and raw materials.',
    icon: Database,
    href: '/services#resources',
    color: 'bg-emerald-500/10 text-emerald-500',
     img: '../../Resources.jpeg'
  },
  {
    title: 'Projects',
    description: 'Manufacturer-to-market links with franchise, IBC, and distribution support.',
    icon: Network,
    href: '/services#projects',
    color: 'bg-purple-500/10 text-purple-500',
     img: '../../Projects.jpeg'
  },
  {
    title: 'Research',
    description: 'Market and product analysis with field feedback and pilot testing.',
    icon: Microscope,
    href: '/services#research',
    color: 'bg-rose-500/10 text-rose-500',
    img: '../../Research.jpeg'
  },

   {
    title: 'Associates',
    description: 'Market and product analysis with field feedback and pilot testing.',
    icon: Microscope,
    href: '/services#research',
    color: 'bg-rose-500/10 text-rose-500',
    img: '../../associates1.png'
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of business services to help you grow, innovate, and succeed.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="transition-all duration-300 hover:shadow-lg"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <img src={service.img} alt={service.title} className="w-100"/>
              <CardHeader>
               
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="ghost" className="p-0 hover:bg-transparent">
                  <a href={service.href} className="flex items-center text-primary">
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12" data-aos="fade-up" data-aos-delay="600">
          <Button size="lg">
            <a href="/services" className="flex items-center">
              View All Services <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}