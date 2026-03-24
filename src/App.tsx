import { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  CheckCircle2, 
  ArrowRight, 
  ThermometerSnowflake, 
  TrendingDown, 
  ShieldCheck, 
  Clock, 
  MapPin,
  Menu,
  X,
  ChevronRight,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PHONE_NUMBER = "888-720-1710";
const PHONE_LINK = "tel:8887201710";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><MapPin size={14} /> Serving Bronx, NYC & Westchester</span>
            <span className="flex items-center gap-1"><Clock size={14} /> 20+ Years of Experience</span>
          </div>
          <a href={PHONE_LINK} className="font-bold flex items-center gap-2 hover:text-accent transition-colors">
            <Phone size={14} /> {PHONE_NUMBER}
          </a>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <ThermometerSnowflake className="text-white" size={24} />
            </div>
            <div>
              <span className="text-xl font-black tracking-tighter text-primary block leading-none">THE HOME</span>
              <span className="text-sm font-bold tracking-widest text-accent block leading-none">INSULATORS</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold text-slate-700">
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#why-us" className="hover:text-primary transition-colors">Why Choose Us</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
            <a href="#reviews" className="hover:text-primary transition-colors">Reviews</a>
            <a href="#quote" className="bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-full transition-all shadow-lg shadow-accent/20">
              Get Free Estimate
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-6 text-xl font-bold text-slate-800">
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#why-us" onClick={() => setIsMenuOpen(false)}>Why Choose Us</a>
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How It Works</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href={PHONE_LINK} className="flex items-center gap-3 text-primary">
                <Phone /> {PHONE_NUMBER}
              </a>
              <a href="#quote" onClick={() => setIsMenuOpen(false)} className="bg-accent text-white text-center py-4 rounded-xl">
                Get Free Estimate
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative bg-slate-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 py-12 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="z-10"
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-bold mb-6">
                <ShieldCheck size={16} /> Trusted Bronx Contractor Since 2004
              </div>
              <h1 className="text-4xl lg:text-6xl font-black text-slate-900 leading-tight mb-6 text-balance">
                Lower Your Energy Bills with <span className="text-primary">Professional Insulation</span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 mb-8 max-w-xl">
                Stop losing heat and money. We provide expert insulation solutions for Bronx, NYC, and Westchester homes to maximize comfort and savings.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a href={PHONE_LINK} className="flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl shadow-primary/20">
                  <Phone size={20} /> Call Now: {PHONE_NUMBER}
                </a>
                <a href="#quote" className="flex items-center justify-center gap-2 bg-white text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-primary transition-all">
                  Get Free Estimate <ArrowRight size={20} />
                </a>
              </div>

              <div className="flex items-center gap-6 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-1.5"><CheckCircle2 size={18} className="text-green-500" /> Licensed & Insured</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 size={18} className="text-green-500" /> Free Inspections</div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/insulation/800/600" 
                  alt="Professional Insulation Installation" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Average Savings</p>
                    <p className="text-2xl font-black text-primary">Up to 15% Yearly</p>
                  </div>
                  <TrendingDown className="text-accent" size={32} />
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </section>

        {/* Problem Identification */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-6">Is Your Home Losing Heat?</h2>
            <p className="text-lg text-slate-600 mb-12">Most homes in the Bronx and NYC are under-insulated, leading to massive energy waste and discomfort.</p>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: <ThermometerSnowflake size={32} />, title: "Drafty Rooms", desc: "Uneven temperatures and cold spots throughout your house." },
                { icon: <TrendingDown size={32} />, title: "High Energy Bills", desc: "Paying too much for heating and cooling every single month." },
                { icon: <Mail size={32} />, title: "Poor Air Quality", desc: "Dust, allergens, and moisture entering through unsealed gaps." }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors">
                  <div className="text-primary mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-3xl lg:text-5xl font-black text-slate-900 mb-4">Our Insulation Services</h2>
                <p className="text-lg text-slate-600 max-w-2xl">We offer a full range of high-performance insulation types tailored to your home's specific needs.</p>
              </div>
              <a href={PHONE_LINK} className="text-primary font-bold flex items-center gap-2 hover:underline">
                View all services <ChevronRight size={20} />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  title: "Spray Foam Insulation", 
                  image: "https://picsum.photos/seed/sprayfoam/600/400",
                  desc: "The gold standard for air sealing and high R-value. Perfect for attics and new construction.",
                  benefits: ["Air-tight seal", "Highest R-value", "Moisture barrier"]
                },
                { 
                  title: "Attic Insulation", 
                  image: "https://picsum.photos/seed/attic/600/400",
                  desc: "Blown-in cellulose or fiberglass to stop heat from escaping through your roof.",
                  benefits: ["Immediate savings", "Fire resistant", "Eco-friendly options"]
                },
                { 
                  title: "Crawl Space & Basement", 
                  image: "https://picsum.photos/seed/crawl/600/400",
                  desc: "Stop cold floors and moisture issues with specialized foundation insulation.",
                  benefits: ["Warmer floors", "Pest reduction", "Mold prevention"]
                }
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 group"
                >
                  <div className="h-56 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.desc}</p>
                    <ul className="space-y-2 mb-8">
                      {service.benefits.map((benefit, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                          <CheckCircle2 size={16} className="text-primary" /> {benefit}
                        </li>
                      ))}
                    </ul>
                    <a href="#quote" className="block text-center bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-primary transition-colors">
                      Get Free Estimate
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why-us" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-black text-slate-900 mb-8">Why Bronx Homeowners Trust Us</h2>
              <div className="space-y-8">
                {[
                  { title: "20+ Years Local Experience", desc: "We understand the unique construction of NYC and Westchester homes.", icon: <Clock /> },
                  { title: "Energy-Efficient Solutions", desc: "We use the latest technology to maximize your home's thermal performance.", icon: <TrendingDown /> },
                  { title: "Professional Installation", desc: "Our certified crews are clean, fast, and respectful of your property.", icon: <ShieldCheck /> },
                  { title: "Comprehensive Warranty", desc: "We stand behind our work with industry-leading satisfaction guarantees.", icon: <CheckCircle2 /> }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-50 text-primary rounded-2xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/team/800/1000" 
                alt="Our Professional Team" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-accent text-white p-8 rounded-3xl shadow-xl max-w-xs">
                <p className="text-4xl font-black mb-2">10k+</p>
                <p className="font-bold leading-tight">Homes Insulated Across the Tri-State Area</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-black mb-4">How It Works</h2>
              <p className="text-blue-100 text-lg">Three simple steps to a more comfortable, efficient home.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connector lines for desktop */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-blue-400/30 -translate-y-1/2 z-0"></div>
              
              {[
                { step: "01", title: "Request Free Estimate", desc: "Call us or fill out our online form to schedule a no-obligation home inspection." },
                { step: "02", title: "Professional Inspection", desc: "Our experts identify air leaks and insulation gaps using thermal imaging." },
                { step: "03", title: "Expert Installation", desc: "We install your custom solution, leaving your home cleaner than we found it." }
              ].map((item, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center text-3xl font-black mb-6 border-4 border-primary shadow-xl">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-blue-100 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="reviews" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-black text-slate-900 mb-4">What Your Neighbors Say</h2>
              <div className="flex justify-center gap-1 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
              </div>
              <p className="text-slate-600 font-bold">4.9/5 Average Rating on Google</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "Robert M.", location: "Bronx, NY", text: "Noticeably warmer immediately after they finished the spray foam in my attic. My heating bill dropped by $80 in the first month!" },
                { name: "Sarah L.", location: "Yonkers, NY", text: "The crew was incredibly professional. They explained everything and cleaned up perfectly. Highly recommend for any Westchester homeowner." },
                { name: "James K.", location: "New Rochelle, NY", text: "Finally fixed the drafty rooms in our old Victorian. The difference in comfort is night and day. Worth every penny." }
              ].map((review, i) => (
                <div key={i} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative">
                  <div className="flex gap-1 text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={14} />)}
                  </div>
                  <p className="text-slate-700 italic mb-6">"{review.text}"</p>
                  <div>
                    <p className="font-bold text-slate-900">{review.name}</p>
                    <p className="text-sm text-slate-500">{review.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA / Form */}
        <section id="quote" className="py-20 bg-slate-900 text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <h2 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">Ready to Start Saving?</h2>
              <p className="text-xl text-slate-400 mb-8">Get your free, no-obligation insulation estimate today. Our experts are ready to help you lower your bills.</p>
              
              <div className="space-y-4 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Call for immediate service</p>
                    <a href={PHONE_LINK} className="text-2xl font-black hover:text-primary transition-colors">{PHONE_NUMBER}</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Email us anytime</p>
                    <p className="text-2xl font-black">info@homeinsulators.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 lg:p-10 rounded-3xl shadow-2xl text-slate-900">
              <h3 className="text-2xl font-bold mb-6">Request Your Free Estimate</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="(555) 000-0000" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Zip Code</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="10466" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Service Needed</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none bg-white">
                    <option>Spray Foam Insulation</option>
                    <option>Attic Insulation</option>
                    <option>Crawl Space / Basement</option>
                    <option>Air Sealing</option>
                    <option>Not Sure / General Inspection</option>
                  </select>
                </div>
                <button className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-xl font-black text-lg shadow-xl shadow-accent/20 transition-all transform active:scale-[0.98]">
                  Send Request
                </button>
                <p className="text-center text-xs text-slate-400 mt-4">
                  By clicking "Send Request", you agree to be contacted regarding your estimate.
                </p>
              </form>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4"></div>
        </section>
      </main>

      {/* Map Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-black text-slate-900 mb-6">Serving Your Neighborhood</h2>
              <p className="text-slate-600 mb-8">
                We are proud to serve homeowners across the Bronx, all five boroughs of NYC, and Westchester County. Our local expertise ensures we know exactly what your home needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary mt-1" size={20} />
                  <div>
                    <p className="font-bold">Service Area Focus</p>
                    <p className="text-sm text-slate-500">Bronx, NY 10466 & Surrounding Areas</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="text-primary mt-1" size={20} />
                  <div>
                    <p className="font-bold">Business Hours</p>
                    <p className="text-sm text-slate-500">Mon - Sat: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 h-[400px] rounded-3xl overflow-hidden shadow-xl border-8 border-white">
              {/* Placeholder for Google Maps Embed */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48263.40134637651!2d-73.8824638!3d40.888147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f306634c4d57%3A0x676b7e5f4d1d6d0!2sBronx%2C%20NY%2010466!5e0!3m2!1sen!2sus!4v1711243839000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Service Area Map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "The Home Insulators",
          "image": "https://picsum.photos/seed/insulation/800/600",
          "telephone": PHONE_NUMBER,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Serving Bronx, NYC & Westchester",
            "addressLocality": "Bronx",
            "addressRegion": "NY",
            "postalCode": "10466",
            "addressCountry": "US"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 40.888147,
            "longitude": -73.8824638
          },
          "url": "https://homeinsulators.com",
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "08:00",
            "closes": "18:00"
          },
          "sameAs": [
            "https://www.facebook.com/homeinsulators",
            "https://www.instagram.com/homeinsulators"
          ]
        })}
      </script>

      <footer className="bg-slate-950 text-slate-400 py-12 px-4 border-t border-slate-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1 rounded-lg">
                <ThermometerSnowflake className="text-white" size={20} />
              </div>
              <div>
                <span className="text-lg font-black tracking-tighter text-white block leading-none">THE HOME</span>
                <span className="text-xs font-bold tracking-widest text-accent block leading-none">INSULATORS</span>
              </div>
            </div>
            <p className="max-w-sm mb-6">
              Providing high-performance insulation solutions for homeowners across the Bronx, NYC, and Westchester for over 20 years.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"><Mail size={18} /></div>
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"><Phone size={18} /></div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Spray Foam Insulation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Attic Insulation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Crawl Space Insulation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fiberglass & Cellulose</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Air Sealing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Service Areas</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Bronx, NY</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New York City</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Westchester County</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Yonkers, NY</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Rochelle, NY</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900 text-xs flex flex-col md:flex-row justify-between gap-4">
          <p>© 2026 The Home Insulators. All rights reserved. Licensed & Insured.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 z-50 flex gap-4">
        <a href={PHONE_LINK} className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-xl font-black shadow-lg">
          <Phone size={20} /> CALL NOW
        </a>
        <a href="#quote" className="flex-1 flex items-center justify-center gap-2 bg-accent text-white py-4 rounded-xl font-black shadow-lg">
          GET ESTIMATE
        </a>
      </div>
      
      {/* Spacer for sticky footer on mobile */}
      <div className="lg:hidden h-24"></div>
    </div>
  );
}
