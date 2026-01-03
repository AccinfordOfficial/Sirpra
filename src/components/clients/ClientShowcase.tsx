import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const clients = [
  { 
    name: 'Hindustan Machines', 
    logo: '../../hindustan.png',
    category: 'Manufacturing',
    description: 'Leading manufacturer of industrial machinery and equipment.',
    testimonial: {
      content: "SIRPRA has been instrumental in helping us develop an effective market strategy that increased our sales by 45% within six months.",
      author: "Marketing Director, Hindustan Machines"
    }
  },
  { 
    name: 'Jeevan Shakti Chit Fund', 
    logo: '../../jeevanshakthi.png',
    category: 'Finance',
    description: 'A trusted financial services provider specializing in chit funds and savings schemes.',
    testimonial: {
      content: "With SIRPRA's guidance, we were able to expand our customer base and improve our service delivery model significantly.",
      author: "CEO, Jeevan Shakti Chit Fund"
    }
  },
  { 
    name: 'Emmadi Silver Jewellery', 
    logo: '../../emmadisilver.png',
    category: 'Retail',
    description: 'Premium silver jewelry retailer with a focus on traditional and contemporary designs.',
    testimonial: {
      content: "SIRPRA helped us optimize our distribution network, resulting in a 30% increase in market coverage and higher sales.",
      author: "Owner, Emmadi Silver Jewellery"
    }
  },
  { 
    name: 'Bliss Ventures', 
    logo: '../../blissventures.png',
    category: 'Business',
    description: 'A venture capital firm investing in innovative startups and growth-stage companies.',
    testimonial: {
      content: "The team at SIRPRA provided us with valuable insights and connections that helped us identify promising investment opportunities.",
      author: "Managing Partner, Bliss Ventures"
    }
  },
  { 
    name: 'SIRI VR Trade Link', 
    logo: '../../sirivrtradelink.png',
    category: 'Technology',
    description: 'Pioneer in virtual reality solutions for business and entertainment applications.',
    testimonial: {
      content: "SIRPRA's market research helped us fine-tune our product offerings and identify the most promising market segments.",
      author: "CTO, SIRI VR Trade Link"
    }
  },
  { 
    name: 'SIRI - Akku Bhojanam', 
    logo: '../../Siraakubojanam.png',
    category: 'Food & Beverage',
    description: 'Restaurant chain specializing in authentic regional cuisine with multiple locations.',
    testimonial: {
      content: "With SIRPRA's strategic guidance, we successfully expanded our restaurant chain to two new cities with minimal operational challenges.",
      author: "Operations Manager, SIRI - Akku Bhojanam"
    }
  },
];

export default function ClientShowcase() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Valued Clients</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're proud to partner with these innovative businesses across various industries. 
            Our diverse client portfolio demonstrates our versatility and commitment to excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center">
                    <div className="w-full h-40 relative mb-4">
                      <img 
                        src={client.logo} 
                        alt={client.name} 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <Badge variant="outline" className="mb-2">{client.category}</Badge>
                    <h3 className="text-xl font-bold text-center mb-2">{client.name}</h3>
                    <p className="text-sm text-gray-600 text-center">{client.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="bg-gray-50 rounded-xl p-8 mb-16">
          <h3 className="text-2xl font-bold mb-6 text-center">Success Stories</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.slice(0, 3).map((client, index) => (
              <Card key={`testimonial-${index}`} className="bg-white">
                <CardContent className="p-6">
                  <blockquote className="text-lg italic text-gray-700 mb-4">
                    "{client.testimonial.content}"
                  </blockquote>
                  <p className="text-sm font-medium text-gray-900">— {client.testimonial.author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-6">Join Our Growing Client List</h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Discover how SIRPRA can help your business grow through strategic planning, 
            innovative solutions, and our extensive network of partners and associates.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <a 
              href="/contact" 
              className="inline-block bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-medium"
            >
              Become Our Client
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}