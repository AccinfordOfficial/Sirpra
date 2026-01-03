import { Card, CardContent } from '@/components/ui/card';
import { Heart, Users, Rocket, Trophy, Book, Coffee } from 'lucide-react';

const benefits = [
  {
    icon: Heart,
    title: 'Health & Wellness',
    description: 'Comprehensive health insurance coverage for you and your family, plus wellness programs and gym memberships.'
  },
  {
    icon: Rocket,
    title: 'Career Growth',
    description: 'Clear career progression paths, regular performance reviews, and opportunities for advancement.'
  },
  {
    icon: Book,
    title: 'Learning & Development',
    description: 'Access to online learning platforms, professional certifications, and skill development programs.'
  },
  {
    icon: Users,
    title: 'Collaborative Culture',
    description: 'Work with diverse teams in an inclusive environment that values different perspectives.'
  },
  {
    icon: Coffee,
    title: 'Work-Life Balance',
    description: 'Flexible work hours, work-from-home options, and generous paid time off.'
  },
  {
    icon: Trophy,
    title: 'Recognition & Rewards',
    description: 'Performance bonuses, employee recognition programs, and competitive compensation packages.'
  }
];

const testimonials = [
  {
    quote: "Working at SIRPRA has been an incredible journey of growth and learning. The supportive environment and opportunities for advancement are unmatched.",
    author: "Priya Sharma",
    position: "Senior Business Analyst",
    image: "https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    quote: "The collaborative culture and emphasis on innovation make SIRPRA a truly unique place to work. Every day brings new challenges and opportunities.",
    author: "Rahul Verma",
    position: "Project Manager",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  }
];

export default function WhyJoinUs() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Join SIRPRA?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer more than just a job - we provide a career with growth opportunities, 
            a supportive environment, and benefits that help you thrive both personally and professionally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card 
              key={benefit.title}
              className="hover:shadow-lg transition-all"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <CardContent className="p-6">
                <benefit.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gray-50 rounded-xl p-8 mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Employee Testimonials</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="bg-white"
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.author}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <blockquote className="text-gray-700 mb-4">
                        "{testimonial.quote}"
                      </blockquote>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-gray-600">{testimonial.position}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}