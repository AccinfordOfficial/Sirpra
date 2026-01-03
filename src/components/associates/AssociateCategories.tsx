import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, ShoppingBag, Building, Briefcase, Users, DollarSign, Rocket } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'all', label: 'All Categories', icon: Users, color: 'bg-gray-500/10 text-gray-500' },
  { id: 'manufacturers', label: 'Manufacturers & Suppliers', icon: Factory, color: 'bg-blue-500/10 text-blue-500' },
  { id: 'dealers', label: 'Dealers/Distributors', icon: ShoppingBag, color: 'bg-emerald-500/10 text-emerald-500' },
  { id: 'ibc', label: 'IBCs(Indipendent Business Consultant)', icon: Building, color: 'bg-purple-500/10 text-purple-500' },
  { id: 'service', label: 'Service Providers', icon: Briefcase, color: 'bg-amber-500/10 text-amber-500' },
  { id: 'influencers', label: 'Influencers', icon: Users, color: 'bg-rose-500/10 text-rose-500' },
  { id: 'finance', label: 'Finance & Investors', icon: DollarSign, color: 'bg-cyan-500/10 text-cyan-500' },
  { id: 'startups', label: 'Startups & Partners', icon: Rocket, color: 'bg-indigo-500/10 text-indigo-500' },
];

const associates = [
  {
    category: 'manufacturers',
    companies: [
      { name: 'Global Machines Ltd', location: 'Mumbai, India', description: 'Heavy machinery manufacturing and industrial equipment.' },
      { name: 'Tech Components Inc', location: 'Bangalore, India', description: 'Electronic components and circuit boards manufacturing.' },
      { name: 'Quality Textiles', location: 'Surat, India', description: 'Textile manufacturing and fabric supply.' },
    ]
  },
  {
    category: 'dealers',
    companies: [
      { name: 'Premium Distributors', location: 'Delhi, India', description: 'Multi-brand electronics distribution network.' },
      { name: 'Nationwide Retail', location: 'Multiple Locations', description: 'Consumer goods distribution across markets.' },
      { name: 'Regional Market Link', location: 'Hyderabad, India', description: 'Specialized food products distribution.' },
    ]
  },
  {
    category: 'ibc',
    companies: [
      { name: 'Business Connect Solutions', location: 'Chennai, India', description: 'International business consultancy and connections.' },
      { name: 'Global Trade Partners', location: 'Mumbai, India', description: 'Cross-border trade facilitation and consulting.' },
    ]
  },
  {
    category: 'service',
    companies: [
      { name: 'Tech Support Experts', location: 'Bangalore, India', description: 'IT services and technical support for businesses.' },
      { name: 'Marketing Solutions', location: 'Delhi, India', description: 'Full-service marketing agency for growing businesses.' },
      { name: 'Logistics Pro', location: 'Multiple Locations', description: 'Supply chain and logistics services.' },
    ]
  },
  {
    category: 'influencers',
    companies: [
      { name: 'Market Trend Analysts', location: 'Mumbai, India', description: 'Industry insights and market trend forecasting.' },
      { name: 'Business Network Group', location: 'Pune, India', description: 'Professional networking and business development.' },
    ]
  },
  {
    category: 'finance',
    companies: [
      { name: 'Growth Capital', location: 'Mumbai, India', description: 'Investment and funding for growing businesses.' },
      { name: 'Business Finance Partners', location: 'Delhi, India', description: 'Financial planning and business loans.' },
      { name: 'Venture Fund India', location: 'Bangalore, India', description: 'Venture capital for startups and innovations.' },
    ]
  },
  {
    category: 'startups',
    companies: [
      { name: 'Tech Innovations', location: 'Bangalore, India', description: 'Technology startups developing new solutions.' },
      { name: 'Green Energy Ventures', location: 'Chennai, India', description: 'Sustainable energy solutions and green technology.' },
      { name: 'Digital Marketing Disruptors', location: 'Hyderabad, India', description: 'New approaches to digital marketing and customer engagement.' },
    ]
  },
];

export default function AssociateCategories() {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const filteredAssociates = activeCategory === 'all' 
    ? associates 
    : associates.filter(group => group.category === activeCategory);
  
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Associate Network</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            SIRPRA has built a vast network of associates across multiple categories, 
            creating a vibrant ecosystem for business growth and collaboration.
          </p>
        </div>
        
        <div className="flex overflow-x-auto py-4 mb-8 scrollbar-hide">
          <div className="flex space-x-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                className="flex items-center whitespace-nowrap"
                onClick={() => setActiveCategory(category.id)}
              >
                <category.icon className="h-4 w-4 mr-2" />
                {category.label}
              </Button>
            ))}
          </div>
        </div>
        
        <div className="space-y-12">
          {filteredAssociates.map((group) => {
            const categoryInfo = categories.find(c => c.id === group.category);
            
            return (
              <div key={group.category}>
                <div className="flex items-center mb-6">
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mr-4", categoryInfo?.color.split(' ')[0])}>
                    {categoryInfo?.icon && <categoryInfo.icon className={cn("h-5 w-5", categoryInfo?.color.split(' ')[1])} />}
                  </div>
                  <h3 className="text-2xl font-bold">
                    {categoryInfo?.label}
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.companies.map((company, index) => (
                    <motion.div
                      key={company.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-md transition-all">
                        <CardHeader>
                          <CardTitle>{company.name}</CardTitle>
                          <CardDescription>{company.location}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600">{company.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-16 p-8 bg-gray-50 rounded-lg">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Join Our Associate Network</h3>
            <p className="text-gray-600">
              Become part of our growing ecosystem of businesses and enjoy benefits like expanded reach, 
              new partnerships, and access to exclusive resources.
            </p>
          </div>
          
          <div className="flex justify-center">
            <Button size="lg">
              <a href="/contact" className="flex items-center">
                Become an Associate
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}