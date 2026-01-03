import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// If you are using Next.js, use next/link for client-side navigation
// import Link from 'next/link';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Our Motto', href: '/motto' },
  { 
    name: 'Services', 
    href: '/services',
    submenu: [
      { name: 'Strategy', href: '/services#strategy' },
      { name: 'Innovation', href: '/services#innovation' },
      { name: 'Resources', href: '/services#resources' },
      { name: 'Projects', href: '/services#projects' },
      { name: 'Research', href: '/services#research' },
      { name: 'Associates', href: '/services#associates' },
    ]
  },
  { name: 'Careers', href: '/careers' },
  { name: 'Clients', href: '/clients' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  const toggleSubmenu = (name: string) => {
    setOpenSubmenu(openSubmenu === name ? null : name);
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <a href="/" className="text-2xl font-bold text-primary">
                <img src="/logo1.png" alt="Logo" className="100" />
              </a>
            </div>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:ml-6 md:flex md:items-center md:space-x-4">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.submenu ? (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => toggleSubmenu(item.name)}
                      className="px-3 py-2 text-sm font-medium text-gray-900 hover:text-primary flex items-center"
                    >
                      {item.name}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                    
                    {openSubmenu === item.name && (
                      <div className="absolute z-10 -ml-4 mt-1 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="py-1">
                          {item.submenu.map((subitem) => (
                            <a
                              key={subitem.name}
                              href={subitem.href}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              {subitem.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="px-3 py-2 text-sm font-medium text-gray-900 hover:text-primary"
                  >
                    {item.name}
                  </a>
                )}
              </div>
            ))}
          </div>
          
          <div className="hidden md:flex items-center">
            <Button variant="default" size="sm" className="ml-4">
              <a href="/contact">Get in Touch</a>
            </Button>
          </div>
          
          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
            >
              <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={cn("md:hidden", isOpen ? "block" : "hidden")}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-b">
          {navigation.map((item) => (
            <div key={item.name}>
              {item.submenu ? (
                <>
                  <button
                    type="button"
                    onClick={() => toggleSubmenu(item.name)}
                    className="w-full text-left px-3 py-2 text-base font-medium text-gray-900 hover:text-primary flex items-center justify-between"
                  >
                    {item.name}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", openSubmenu === item.name ? "rotate-180" : "")} />
                  </button>
                  
                  {openSubmenu === item.name && (
                    <div className="pl-4 space-y-1">
                      {item.submenu.map((subitem) => (
                        <a
                          key={subitem.name}
                          href={subitem.href}
                          className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md"
                        >
                          {subitem.name}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary"
                >
                  {item.name}
                </a>
              )}
            </div>
          ))}
          <div className="pt-2">
            <Button variant="default" size="sm" className="w-full">
              <a href="/contact" className="w-full">Get in Touch</a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}