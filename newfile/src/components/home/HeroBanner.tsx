import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import emailjs from '@emailjs/browser';

const categories = [
  {
    label: 'Strategy',
    subcategories: ['Corporate Strategy', 'Business Unit Strategy', 'Operation Strategy', 'Growth Strategy'],
  },
  {
    label: 'Innovation',
    subcategories: ['Production Innovation', 'Process Innovation', 'Business Model Innovation', 'Service Innovation'],
  },
  {
    label: 'Resources',
    subcategories: ['Human Resources', 'Financial Resources', 'Physical Resources', 'Intellectual Resources'],
  },
  {
    label: 'Projects',
    subcategories: ['Research Projects', 'Development Projects', 'Implementation Projects', 'Construction Projects'],
  },

  {
    label: 'Research',
    subcategories: ['Basic Research', 'Applied Research', 'Exploratory Research', 'Discriptive Research'],
  },


  {
    label: 'Associates',
    subcategories: ['Business Associates', 'Channel Associates', 'Franchise Associates', 'Retail Associates'],
  },
];

export default function HeroBanner() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    subcategory: '',
    message: '',
  });
  const [subcategories, setSubcategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'category'
        ? {
            subcategory: '',
          }
        : {}),
    }));

    if (name === 'category') {
      const cat = categories.find(c => c.label === value);
      setSubcategories(cat ? cat.subcategories : []);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      await emailjs.send(
        'YOUR_SERVICE_ID', // replace with your EmailJS service ID
        'YOUR_TEMPLATE_ID', // replace with your EmailJS template ID
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          category: form.category,
          subcategory: form.subcategory,
          message: form.message,
        },
        'YOUR_PUBLIC_KEY' // replace with your EmailJS public key
      );
      setSuccess(true);
      setForm({
        name: '',
        email: '',
        phone: '',
        category: '',
        subcategory: '',
        message: '',
      });
      setSubcategories([]);
    } catch (err) {
      alert('Failed to send message. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="relative min-h-[90vh] flex items-center">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(../../scenari0.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r"></div>
      </div>

      // ...existing code...
      <div className="relative z-10 max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: Hero Text & Stats */}
          <div>
            <div className="max-w-3xl" data-aos="fade-up" data-aos-duration="1000">
              {/* ...left content remains unchanged... */}
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-5xl font-bold mb-6 text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <p className='headtext'> EMPOWERING BUSINESS THROUGH INNNOVATION & REACH</p>
              </motion.h1>
              <motion.p 
                className="text-xl text-blue-100 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                SIRPRA connects manufacturers to markets, helping businesses grow through innovative strategies, 
                resourceful planning, and extensive networks across multiple states.
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Button 
                  size="lg" 
                  className="bg-gradient-primary text-white border-0 hover:opacity-90"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <a href="/services" className="flex items-center">
                    Explore Services <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-transparent text-white border-white hover:bg-white/10"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <a href="/associates">Join as Associate</a>
                </Button>
                <Button 
                  size="lg" 
                  // Change the button to use the gradient
                  className="bg-gradient-primary text-white border-0 hover:opacity-90"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <a href="/contact">Contact Us</a>
                </Button>
              </motion.div>

              {/* Stats Section */}
              <div 
                className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
                  <h3 className="text-3xl font-bold mb-2">10,000+</h3>
                  <p className="text-blue-100">Partners & Associates</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
                  <h3 className="text-3xl font-bold mb-2">27+ Years</h3>
                  <p className="text-blue-100">Industry Experience</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
                  <h3 className="text-3xl font-bold mb-2">5 States</h3>
                  <p className="text-blue-100">Business Presence</p>
                </div>
              </div>
           
          
            </div>
          </div>
          {/* Right: Contact Form */}
          <div className="flex justify-end">
            <div className="bg-white/90 rounded-xl shadow-lg p-8 max-w-md w-full" data-aos="fade-left" data-aos-delay="300">
              <h2 className="text-2xl font-bold mb-6 text-blue-900">Get in Touch</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-blue-900 font-medium mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-blue-900 font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-blue-900 font-medium mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-blue-900 font-medium mb-1">Category</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat.label} value={cat.label}>{cat.label}</option>
                    ))}
                  </select>
                </div>
                {form.category && (
                  <div>
                    <label className="block text-blue-900 font-medium mb-1">Subcategory</label>
                    <select
                      name="subcategory"
                      value={form.subcategory}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
                    >
                      <option value="">Select Subcategory</option>
                      {subcategories.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-blue-900 font-medium mb-1">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-primary text-white border-0 hover:opacity-90"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Submit'}
                </Button>
                {success && (
                  <div className="text-green-600 text-center mt-2">Message sent successfully!</div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>


      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}