import { Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function TopBar() {
  return (
    <div
      className="text-white py-2 px-4"
      style={{
        background: 'linear-gradient(90deg, #f16e52 0%, #e31caf 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <a href="tel:9849407215" className="flex items-center hover:text-blue-200">
            <Phone className="h-4 w-4 mr-2" />
            <span>90593 34443</span>
          </a>
          <a href="mailto:info@sirpra.com" className="flex items-center hover:text-blue-200">
            <Mail className="h-4 w-4 mr-2" />
            <span>info@sirpra.com</span>
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <a href="#" className="hover:text-blue-200">
            <Facebook className="h-4 w-4" />
          </a>
          <a href="#" className="hover:text-blue-200">
            <Twitter className="h-4 w-4" />
          </a>
          <a href="#" className="hover:text-blue-200">
            <Instagram className="h-4 w-4" />
          </a>
          <a href="#" className="hover:text-blue-200">
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}