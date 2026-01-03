import { Card, CardContent } from '@/components/ui/card';
import { BarChart2, Lightbulb, Database, Network, Microscope, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const services = [
  {
    id: 'strategy',
    title: 'Strategy',
    description: 'SIRPRA conducts comprehensive market research to help manufacturers and end-users make informed business decisions. By analyzing industry trends, consumer behavior, and competitive landscapes, SIRPRA provides actionable insights that drive product development and market expansion strategies. Their research team works closely with clients to understand specific challenges and opportunities, offering customized solutions such as feasibility studies, demand forecasting, and SWOT analysis. This research-driven approach enables SIRPRA to create tailored strategies that optimize operations, enhance customer satisfaction, and support long-term business growth, establishing the company as a trusted partner in data-backed decision-making.',
    description1: 'In addition to traditional market analysis, SIRPRA integrates advanced data analytics tools and digital surveys to capture real-time insights. These tools allow for deep analysis of regional demand patterns, competitor pricing strategies, and customer satisfaction levels. By leveraging both quantitative and qualitative research methods, SIRPRA identifies gaps in the supply chain, forecasts product performance, and pinpoints high-potential markets for expansion. This gives clients a clear strategic direction and helps reduce risks in new project executions or product rollouts.',
    description2: 'SIRPRA also invests in continuous industry monitoring to stay updated on policy changes, regulatory trends, and global market shifts that may impact client businesses. The company publishes regular market intelligence reports and executive briefs to guide partners in navigating changing business environments. These reports cover a range of sectors including construction materials, industrial equipment, and B2B services, helping manufacturers stay competitive and agile in a dynamic economy.',
    icon: BarChart2,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    img: '../../busines_strategy.jpeg',
    benefits: [
      'Comprehensive market analysis',
      'Competitive positioning',
      'Growth roadmap development',
      'Risk assessment and mitigation',
      'Business model optimization'
    ],
    caseStudies: [
      {
        title: 'Market Entry Strategy',
        description: 'SIRPRA partnered with a mid-sized electrical equipment manufacturer struggling to expand its market reach. By leveraging its strong network and wholesale trade expertise, SIRPRA connected the manufacturer with multiple end-users and contractors across three new regions. SIRPRA also provided strategic project execution support and market research insights, helping the client tailor their offerings to regional demands. Within six months, the manufacturer saw a 40% increase in sales and a 30% improvement in supply chain efficiency. This case highlights SIRPRA’s capability to drive growth through strategic partnerships, operational support, and customer-focused market expansion strategies.'
      }
    ]
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'SIRPRA places innovation at the core of its business model, constantly exploring new ways to add value for both manufacturers and end-users. The company embraces modern technologies, such as cloud-based procurement tools, AI-driven market analysis, and data visualization dashboards, to improve decision-making and operational efficiency. These innovative solutions allow SIRPRA to streamline B2B transactions, reduce manual errors, and speed up communication across the supply chain. Additionally, SIRPRA integrates feedback from clients into the design of its platforms and services, ensuring that its innovations are practical, scalable, and aligned with real-world business needs.',
    description1: 'SIRPRA actively fosters a culture of innovation by engaging with clients, suppliers, and academic partners to co-create forward-thinking solutions. The company believes that innovation is not limited to technology alone—it extends to processes, partnerships, and problem-solving approaches. For example, SIRPRA’s collaborative project planning model allows partners to contribute insights at every stage, leading to more adaptive and effective execution. Innovation labs and pilot programs are launched to test new business models, sourcing strategies, and service workflows. This ecosystem ensures that innovation is continuous, collaborative, and purpose-driven, delivering sustainable growth for all stakeholders.',
    description2: 'SIRPRA invests in forward-looking research and development initiatives that anticipate industry changes and future customer expectations. The company monitors emerging trends such as green manufacturing, digital supply chains, and circular economy practices to develop services that are both innovative and responsible. By aligning its R&D activities with global sustainability and technology goals, SIRPRA ensures that its innovations are future-proof. The company also supports clients in integrating innovation into their own businesses, offering consulting on digital transformation, product design, and market readiness. This commitment positions SIRPRA as a progressive leader in business transformation and strategic innovation.',
    icon: Lightbulb,
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    img: '../../Innovative.jpeg',
    benefits: [
      'Product innovation workshops',
      'Emerging technology adoption',
      'Business process optimization',
      'Digital transformation roadmaps',
      'Innovation culture development'
    ],
    caseStudies: [
      {
        title: 'Digital Transformation',
        description: 'Guided a traditional retailer through digital transformation, improving operational efficiency by 40% and increasing online sales channels.'
      }
    ]
  },
  {
    id: 'resources',
    title: 'Resources',
    description: 'SIRPRA conducts comprehensive market research to help manufacturers and end-users make informed business decisions. By analyzing industry trends, consumer behavior, and competitive landscapes, SIRPRA provides actionable insights that drive product development and market expansion strategies. Their research team works closely with clients to understand specific challenges and opportunities, offering customized solutions such as feasibility studies, demand forecasting, and SWOT analysis. This research-driven approach enables SIRPRA to create tailored strategies that optimize operations, enhance customer satisfaction, and support long-term business growth, establishing the company as a trusted partner in data-backed decision-making.',
    description1: 'In addition to traditional market analysis, SIRPRA integrates advanced data analytics tools and digital surveys to capture real-time insights. These tools allow for deep analysis of regional demand patterns, competitor pricing strategies, and customer satisfaction levels. By leveraging both quantitative and qualitative research methods, SIRPRA identifies gaps in the supply chain, forecasts product performance, and pinpoints high-potential markets for expansion. This gives clients a clear strategic direction and helps reduce risks in new project executions or product rollouts.',
    description2: 'SIRPRA also invests in continuous industry monitoring to stay updated on policy changes, regulatory trends, and global market shifts that may impact client businesses. The company publishes regular market intelligence reports and executive briefs to guide partners in navigating changing business environments. These reports cover a range of sectors including construction materials, industrial equipment, and B2B services, helping manufacturers stay competitive and agile in a dynamic economy.',
    icon: Database,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
    img: '../../opportunity.png',
    benefits: [
      'Technology resource identification',
      'Financial resource optimization',
      'Supply chain streamlining',
      'Skilled workforce acquisition',
      'Resource allocation consulting'
    ],
    caseStudies: [
      {
        title: 'Supply Chain Optimization',
        description: 'Restructured a company\'s supply chain, reducing costs by 20% and improving delivery reliability by 30%.'
      }
    ]
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'At SIRPRA, innovation is more than a buzzword—its how we deliver value every day. We harness emerging technologies like AI-driven analytics, cloud-based procurement tools, and intelligent dashboards to streamline operations and enhance decision-making. Our digital-first approach ensures that clients receive faster, more transparent, and more reliable services. Whether its automating workflows or optimizing product sourcing, we’re constantly innovating to meet evolving business needs. We also prioritize user feedback, ensuring our solutions are practical, scalable, and aligned with the dynamic challenges faced by manufacturers and end-users across industries.',
    description1: 'Innovation thrives through collaboration, and SIRPRA embraces it at every level. We co-create new solutions by working closely with manufacturers, service partners, and research institutions. From concept to execution, we involve stakeholders in developing smarter supply chain strategies, adaptive project models, and improved service experiences. Our pilot programs and testing labs allow us to experiment, refine, and launch forward-thinking services that create lasting impact. By building a network of shared knowledge and creativity, SIRPRA ensures that every innovation is tailored, impactful, and designed to solve real-world business problems efficiently.',
    description2: 'SIRPRA’s innovation strategy is deeply rooted in forward-looking research and sustainable progress. We continuously track trends such as digital transformation, green logistics, and next-gen B2B trade models to develop solutions that are future-ready. Our dedicated R&D team not only anticipates industry shifts but helps clients prepare for them through strategic consultation and technology integration. From building smarter digital platforms to supporting eco-conscious procurement practices, we help businesses stay ahead of the curve. At SIRPRA, innovation is our commitment to growth, resilience, and the continued success of our partners in a rapidly changing world.',
    icon: Network,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    img: '../../projects.png',
    benefits: [
      'Market penetration strategy',
      'Distribution network design',
      'Franchise model development',
      'IBC partnership facilitation',
      'Product launch campaigns'
    ],
    caseStudies: [
      {
        title: 'Distribution Network Expansion',
        description: 'Helped a manufacturing client expand their distribution network across three states, resulting in a 50% increase in market reach.'
      }
    ]
  },
  {
    id: 'research',
    title: 'Research',
    description: 'At SIRPRA, we provide clients with access to a wide range of resources that support smarter, faster, and more efficient business decisions. From digital procurement platforms to real-time inventory dashboards and supplier directories, our tools are designed to streamline operations. Our resources also include templates for project planning, regulatory checklists, and cost analysis models tailored to different industries. Whether you’re sourcing products, executing a project, or entering a new market, SIRPRA’s digital and human-powered resources give you the clarity and control to move forward with confidence and precision.',
    description1: 'We believe that informed decisions drive better outcomes, which is why SIRPRA invests heavily in knowledge-based resources. Our in-house research team produces regular market intelligence reports, industry trend analyses, and region-specific demand forecasts. These insights help clients navigate changing conditions, discover growth opportunities, and reduce risks. In addition, our online Knowledge Hub offers access to articles, guides, whitepapers, and case studies—all curated to help businesses stay competitive. With this wealth of information, SIRPRA becomes more than just a service provider—it becomes a strategic',
    description2: 'SIRPRA’s most valuable resources are the people and partnerships that power our services. Our expert team of procurement specialists, project managers, and market analysts work closely with clients to deliver tailored solutions. We also maintain a vetted network of manufacturers, logistics providers, and service professionals across multiple industries and regions. Combined with our digital platforms and strategic tools, these partnerships enable SIRPRA to deliver end-to-end support from concept to execution.',
    icon: Microscope,
    color: 'text-rose-500',
    bgColor: 'bg-rose-500/10',
    img: '../../research01.png',
    benefits: [
      'Comprehensive market research',
      'Competitor analysis',
      'Product testing and validation',
      'Consumer feedback collection',
      'Data-driven decision support'
    ],
    caseStudies: [
      {
        title: 'Product Market Fit Analysis',
        description: 'Conducted extensive market research for a new product line, identifying optimal target segments and pricing strategy.'
      }
    ]
  }, 

   {
    id: 'associates',
    title: 'Associates',
     description: 'At SIRPRA, our strength lies in collaboration. We build a network of trusted associates who are key contributors to our mission of growth, service, and innovation. Our associate ecosystem includes:',
    description1: 'Manufacturers & Suppliers – Ensuring product quality, innovation, and consistent supply. Dealers, Distributors & Franchisees – Expanding our regional footprint and enabling last-mile connectivity. Independent Business Consultants (IBCs) – Providing strategic support, local insights, and leadership for business growth. Skilled Service Providers – Experts across trades delivering manpower and technical solutions. Promoters & Influencers – Amplifying our reach through both digital and offline platform. Banking, Finance & Investors – Supporting expansion through funding, financial planning, and strategic investments. New Startups & Strategic Partnerships – Bringing in fresh ideas, agile solutions, and collaborative energy.',
    description2: 'Together, we form a strong, dynamic network that drives value, accelerates innovation, and unlocks new opportunities across sectors.',
    icon:  Microscope,
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
     img: '../../Associates.jpeg',
    benefits: [
      'Access to quality manufacturers & suppliers',
      'Extensive dealer & distributor network',
      'Expert IBC consultation services',
      'Skilled service provider partnerships',
      'Strategic investor connections',
    ],
    caseStudies: [
      {
        title: 'Network Expansion Success',
        description: 'Helped a manufacturing business establish partnerships with over 50 dealers and distributors across three states, leading to a 200% increase in market presence.'
      }
    ]
  }
];

export default function ServiceDetail() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Comprehensive Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            SIRPRA offers a wide range of services designed to help businesses grow, innovate, and succeed. 
            Our holistic approach addresses every aspect of business development, from strategy to execution.
          </p>
        </div>
        
        <div className="space-y-24">
          {services.map((service) => (
            <div key={service.id} id={service.id} className="scroll-mt-24">
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                <div className="w-full lg:w-2/5">
                  <div className={cn("w-16 h-16 rounded-xl flex items-center justify-center mb-6", service.bgColor)}>
                    <service.icon className={cn("h-8 w-8", service.color)} />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                  <p className="text-lg text-gray-600 mb-6 text-justify">
                    {service.description}
                  </p>

                  <p className="text-lg text-gray-600 mb-6 text-justify">
                    {service.description1}
                  </p>

                  <p className="text-lg text-gray-600 mb-6 text-justify">
                    {service.description2}
                  </p>
                  <Card className="bg-gray-50 border-none mb-6">
                    <CardContent className="p-6">
                      <h4 className="font-bold mb-4">Key Benefits</h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className={cn("h-5 w-5 mr-2 flex-shrink-0 mt-0.5", service.color)} />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                  <Button className={cn("text-white", `bg-${service.color.split('-')[1]}-500 hover:bg-${service.color.split('-')[1]}-600`)}>
                    <a href="/contact" className="flex items-center">
                      Get Started with {service.title}
                    </a>
                  </Button>
                </div>
                
                <div className="w-full lg:w-3/5">
                  <div className="rounded-xl overflow-hidden mb-8">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-90 object-cover"
                    />
                  </div>
                  
                  <h4 className="text-xl font-bold mb-4">Case Studies</h4>
                  {service.caseStudies.map((caseStudy, index) => (
                    <Card key={index} className="mb-6">
                      <CardContent className="p-6">
                        <h5 className="text-lg font-bold mb-2">{caseStudy.title}</h5>
                        <p className="text-gray-600">{caseStudy.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                  
                  <Card className="bg-gray-50 border-none">
                    <CardContent className="p-6">
                      <h4 className="font-bold mb-4">Our Approach</h4>
                      <p className="text-gray-600 mb-4">
                        Our {service.title.toLowerCase()} service follows a proven methodology designed to deliver measurable results:
                      </p>
                      <ol className="list-decimal ml-5 space-y-2">
                        <li className="text-gray-600">Assessment: We thoroughly evaluate your current situation</li>
                        <li className="text-gray-600">Planning: We develop a customized strategy based on your needs</li>
                        <li className="text-gray-600">Implementation: We help you execute the plan effectively</li>
                        <li className="text-gray-600">Measurement: We track results and make adjustments as needed</li>
                        <li className="text-gray-600">Optimization: We continuously refine the approach for optimal outcomes</li>
                      </ol>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}