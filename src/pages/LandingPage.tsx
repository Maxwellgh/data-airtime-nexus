import { motion } from "framer-motion";
import { ArrowRight, Wifi, PhoneCall, Zap, ShieldCheck, Clock, MessageCircle, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const scrollToServices = () => {
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappNumber = "+233256422500";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}`;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onAuthClick={onGetStarted} />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-16 overflow-hidden md:pt-32 md:pb-24 lg:pt-40 lg:pb-32">
          <div className="container px-4 mx-auto relative z-10">
            <div className="flex flex-wrap items-center -mx-4">
              <div className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold tracking-widest text-primary uppercase bg-primary/10 rounded-full">
                    Maxwell gh multiple data bundles
                  </span>
                  <h1 className="mb-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                    Connectivity Simplified for Your <span className="text-primary">Lifestyle</span>
                  </h1>
                  <p className="mb-8 text-lg text-muted-foreground max-w-lg">
                    Access high-speed data bundles, airtime, and mashup offers. The most reliable data hub in Ghana.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button size="lg" onClick={onGetStarted} className="rounded-full px-8">
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <Button size="lg" variant="outline" className="rounded-full px-8 border-green-500 text-green-600 hover:bg-green-50">
                        <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Us
                      </Button>
                    </a>
                  </div>
                </motion.div>
              </div>
              <div className="w-full lg:w-1/2 px-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="relative"
                >
                  <img
                    src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/fe83a94b-f45c-4b2d-837f-b1d8aef2e70d/telecom-hero-52827e40-1778382590875.webp"
                    alt="Telecom Hero"
                    className="rounded-3xl shadow-2xl w-full object-cover aspect-video lg:aspect-square"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
                    <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                      <Zap className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Instant Activation</p>
                      <p className="text-xs text-muted-foreground">No waiting time</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </section>

        {/* Features Section */}
        <section id="services" className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
              <p className="text-muted-foreground">Reliable services to keep you connected without the hassle.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Data Bundles",
                  description: "High-speed data plans for all your favorite networks with instant delivery.",
                  icon: Wifi,
                  color: "bg-blue-100 text-blue-600"
                },
                {
                  title: "Airtime Top-up",
                  description: "Recharge any phone number instantly with zero service charges.",
                  icon: PhoneCall,
                  color: "bg-purple-100 text-purple-600"
                },
                {
                  title: "Mashup Deals",
                  description: "Special combined offers that give you more value for your money.",
                  icon: Zap,
                  color: "bg-orange-100 text-orange-600"
                }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-border"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Agent Promotion Section */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="container px-4 mx-auto">
            <div className="flex flex-wrap items-center -mx-4">
              <div className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Become a Maxwell gh Agent</h2>
                <p className="text-slate-300 text-lg mb-8">
                  Start your own data business today. Get bundles at discounted prices, set your own selling prices, and track your profits easily.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                    <span>5% discount on all purchases</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                    <span>Custom pricing for your customers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                    <span>Priority customer support</span>
                  </div>
                </div>
                <Button size="lg" onClick={onGetStarted} className="rounded-full bg-primary hover:bg-primary/90">
                  <UserPlus className="mr-2 h-4 w-4" /> Register as Agent
                </Button>
              </div>
              <div className="w-full lg:w-1/2 px-4 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
                  <ShieldCheck className="h-48 w-48 text-primary relative z-10" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="bg-primary rounded-3xl p-12 text-primary-foreground flex flex-wrap items-center">
              <div className="w-full lg:w-2/3 mb-8 lg:mb-0">
                <h2 className="text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="h-6 w-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Secure Payments</h4>
                      <p className="text-primary-foreground/80 text-sm">All transactions are encrypted and secure.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-6 w-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">24/7 Availability</h4>
                      <p className="text-primary-foreground/80 text-sm">Our services are always online when you need them.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/3 flex justify-center text-center">
                <div>
                  <Button variant="secondary" size="lg" onClick={onGetStarted} className="rounded-full px-10 h-14 text-lg mb-4 w-full">
                    Join Thousands Today
                  </Button>
                  <p className="text-sm opacity-80 flex items-center justify-center gap-2">
                    <MessageCircle className="h-4 w-4" /> Support: {whatsappNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}