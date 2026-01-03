import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Briefcase, MapPin, Clock, Search } from 'lucide-react';

const jobOpenings = [
  {
    title: 'Business Development Manager',
    department: 'Sales',
    location: 'Telangana',
    type: 'Full-time',
    description: 'Lead business development initiatives and manage key client relationships.',
    requirements: [
      '5+ years of experience in B2B sales',
      'Proven track record of achieving sales targets',
      'Excellent communication and negotiation skills',
      'MBA preferred'
    ]
  },
  {
    title: 'Market Research Analyst',
    department: 'Research',
    location: 'Andhra Pradesh',
    type: 'Full-time',
    description: 'Conduct market research and provide actionable insights for business growth.',
    requirements: [
      '3+ years of market research experience',
      'Strong analytical and statistical skills',
      'Experience with research tools and methodologies',
      'Masters degree in relevant field'
    ]
  },
  {
    title: 'Regional Sales Manager',
    department: 'Sales',
    location: 'Karnataka',
    type: 'Full-time',
    description: 'Manage regional sales team and develop territory growth strategies.',
    requirements: [
      '7+ years of sales experience',
      'Team management experience',
      'Strong business acumen',
      'MBA preferred'
    ]
  }
];

export default function JobOpenings() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');

  const departments = ['All', ...new Set(jobOpenings.map(job => job.department))];
  const locations = ['All', ...new Set(jobOpenings.map(job => job.location))];

  const filteredJobs = jobOpenings.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'All' || job.department === selectedDepartment;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    
    return matchesSearch && matchesDepartment && matchesLocation;
  });

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Current Openings</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join our team and be part of our mission to empower businesses through innovation and strategic growth.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Label>Search Position</Label>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 mt-3" />
            <Input
              type="text"
              placeholder="Search positions..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div>
            <Label>Department</Label>
            <select
              className="w-full mt-1 rounded-md border-gray-300"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div>
            <Label>Location</Label>
            <select
              className="w-full mt-1 rounded-md border-gray-300"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{job.title}</span>
                    <Button>Apply Now</Button>
                  </CardTitle>
                  <CardDescription>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="flex items-center">
                        <Briefcase className="h-4 w-4 mr-1" />
                        {job.department}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {job.location}
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {job.type}
                      </span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{job.description}</p>
                  <div>
                    <h4 className="font-semibold mb-2">Requirements:</h4>
                    <ul className="list-disc list-inside text-gray-600">
                      {job.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}