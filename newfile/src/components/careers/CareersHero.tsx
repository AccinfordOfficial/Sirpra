import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Rocket, Heart } from 'lucide-react';

export default function CareersHero() {
  return (
    <div className="relative min-h-[60vh] flex items-center">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/75"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl" data-aos="fade-up">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Join Our Team
          </motion.h1>
          
          <motion.p 
            className="text-xl text-blue-100 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Be part of a dynamic team that's shaping the future of business innovation and growth.
            We're always looking for passionate individuals to join our mission.
          </motion.p>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <Users className="h-8 w-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">Collaborative Culture</h3>
              <p className="text-blue-100">Work with diverse teams across multiple domains</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <Rocket className="h-8 w-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">Growth Opportunities</h3>
              <p className="text-blue-100">Clear career paths and continuous learning</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <Heart className="h-8 w-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">Work-Life Balance</h3>
              <p className="text-blue-100">Flexible work arrangements and great benefits</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}