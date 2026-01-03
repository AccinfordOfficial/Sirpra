import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';



const clients = [
  { name: 'Jeevan Shakti Chit Fund', logo: '../../jeevanshakthi.png', link: '/jeevan' },
  { name: 'Hindustan Machines', logo: '../../hindustan.png', link: '/hindustan' },
  { name: 'Emmadi Silver Jewellery', logo: '../../emmadisilver.png', link: '/emmadi'},
  { name: 'SIRI VR Trade Link', logo: '../../sirivrtradelink.png', link: '/sirivrtpage'},
  { name: 'GRASP', logo: '../../grasp.png', link: '/grasp'},
   { name: '24Efiling', logo: '../../24efiling.png', link: '/efiling'},
  { name: 'Accinford Technologoies', logo: '../../accinford.png', link: '/accinford'}
]

const testimonials = [
  {
    content: "SIRPRA has been instrumental in helping us develop an effective market strategy that increased our sales by 45% within six months.",
    author: "Marketing Director, Hindustan Machines",
  },
  {
    content: "The team at SIRPRA provided us with valuable insights and connections that helped us expand our business to new territories.",
    author: "CEO, Bliss Ventures",
  },
];

export default function ClientsPreview() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Clients</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're proud to partner with these innovative businesses across various industries.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          {clients.map((client) => (
            <motion.div
              key={client.name}
              whileHover={{ y: -5 }}
              className="flex items-center justify-center"
            >
              <Card className="w-full h-full flex items-center justify-center bg-white hover:shadow-md transition-all">
                <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                  <div className="w-full h-20 relative mb-2">
                    <img 
                      src={client.logo} 
                      alt={client.name} 
                      className="w-100 h-100 object-contain"
                    />
                  </div>
                  
                  <a href={client.link} className="text-xs text-center font-medium text-gray-700 btn-blue py-4 px-20 my-4 mt-12">VIEW MORE</a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white">
              <CardContent className="p-6">
                <blockquote className="text-lg italic text-gray-700 mb-4">
                  "{testimonial.content}"
                </blockquote>
                <p className="text-sm font-medium text-gray-900">— {testimonial.author}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button size="lg">
            <a href="/clients" className="flex items-center">
              View All Clients <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}