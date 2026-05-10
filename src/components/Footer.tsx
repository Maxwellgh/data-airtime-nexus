import { Zap, Twitter, Facebook, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  const whatsappNumber = "+233256422500";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}`;

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-border pt-16 pb-8">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-2xl text-primary mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <Zap className="h-5 w-5 fill-current" />
              </div>
              Maxwell gh
            </div>
            <p className="text-muted-foreground mb-6">
              The fastest way to manage your mobile connectivity in Ghana. Trusted by thousands of users.
            </p>
            <div className="flex gap-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="p-2 bg-muted rounded-full hover:bg-green-500 hover:text-white transition-all flex items-center gap-2 px-4">
                <MessageCircle className="h-5 w-5" />
                <span className="font-medium">WhatsApp Us</span>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
              <li><a href={whatsappLink} className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <p className="text-muted-foreground mb-4">Need help with your bundles? Reach out to us on WhatsApp.</p>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full bg-primary text-white p-3 rounded-lg hover:bg-primary/90 transition-all font-bold gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Chat: {whatsappNumber}
            </a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Maxwell gh multiple data bundles. All rights reserved. Created with ❤️ for Ghana.</p>
        </div>
      </div>
    </footer>
  );
}