import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription submitted');
  };

  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground" data-testid="text-footer-about-title">
              About TrendShop
            </h3>
            <p className="text-muted-foreground">
              Discover the latest fashion trends and shop premium quality clothing, 
              shoes, and accessories for every style.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" data-testid="button-social-facebook">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-twitter">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-instagram">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-youtube">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground" data-testid="text-footer-links-title">
              Quick Links
            </h3>
            <div className="space-y-2">
              {['Shop All', 'New Arrivals', 'Best Sellers', 'Sale Items', 'Gift Cards'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200"
                  data-testid={`link-footer-${link.toLowerCase().replace(' ', '-')}`}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Customer Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground" data-testid="text-footer-support-title">
              Customer Support
            </h3>
            <div className="space-y-2">
              {['Help Center', 'Shipping Info', 'Returns', 'Size Guide', 'Contact Us'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200"
                  data-testid={`link-footer-support-${link.toLowerCase().replace(' ', '-')}`}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground" data-testid="text-footer-newsletter-title">
              Stay Updated
            </h3>
            <p className="text-muted-foreground">
              Subscribe to get special offers, free giveaways, and exclusive deals.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder="Enter your email"
                required
                data-testid="input-newsletter-email"
              />
              <Button type="submit" className="w-full" data-testid="button-newsletter-submit">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Mail className="w-5 h-5" />
              <span data-testid="text-contact-email">support@trendshop.com</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Phone className="w-5 h-5" />
              <span data-testid="text-contact-phone">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <MapPin className="w-5 h-5" />
              <span data-testid="text-contact-address">New York, NY 10001</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm">
              © 2025 TrendShop. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}