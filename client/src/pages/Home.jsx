import React from 'react';
import { motion } from 'framer-motion';
import { Code, Search, Globe, ShoppingCart, Cpu, Sparkles, BarChart } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center bg-slate-900 overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] opacity-10 bg-cover bg-center"></div>
    <div className="container mx-auto px-4 z-10 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-bold mb-6"
      >
        Digital Marketing <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-blue">
          Reimagined
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
      >
        I combine full-stack development with cutting-edge marketing strategies to build brands that vibe with the future.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <a href="#contact" className="bg-neon-green text-slate-900 font-bold px-8 py-4 rounded-full text-lg hover:bg-green-400 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(34,197,94,0.5)]">
          Start Your Project
        </a>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-20 bg-slate-800">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
            {/* Placeholder for user image */}
            <div className="w-full h-96 bg-slate-700 rounded-2xl flex items-center justify-center text-gray-500">
                [Your Photo Here]
            </div>
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About <span className="text-neon-blue">Me</span></h2>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            I am a professional full-stack digital marketer and "Vibe Coder". My mission is to bridge the gap between technical excellence and creative marketing.
            I don't just build websites; I build digital ecosystems that drive growth. From SEO mastery to AI automations, I bring a holistic approach to your online presence.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
              <h3 className="text-2xl font-bold text-neon-purple">5+</h3>
              <p className="text-gray-400">Years Experience</p>
            </div>
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
              <h3 className="text-2xl font-bold text-neon-blue">100+</h3>
              <p className="text-gray-400">Projects Delivered</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const services = [
  { icon: <Globe size={32} />, title: "Website Designing", desc: "Modern, responsive, and high-converting websites tailored to your brand." },
  { icon: <Search size={32} />, title: "SEO", desc: "Rank higher on Google with data-driven Search Engine Optimization strategies." },
  { icon: <BarChart size={32} />, title: "Meta & Google Ads", desc: "Targeted ad campaigns that deliver high ROI and qualified leads." },
  { icon: <ShoppingCart size={32} />, title: "E-commerce", desc: "Robust online stores built for sales, performance, and scalability." },
  { icon: <Cpu size={32} />, title: "AI Automations", desc: "Streamline your business processes with custom AI solutions." },
  { icon: <Sparkles size={32} />, title: "Vibe Coding", desc: "The art of coding with intuition and flow, creating digital experiences that just feel right." },
];

const Services = () => (
  <section id="services" className="py-20 bg-slate-900">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">My <span className="text-neon-purple">Services</span></h2>
        <p className="text-gray-400">Comprehensive digital solutions to scale your business.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-neon-purple transition-all hover:-translate-y-2">
            <div className="text-neon-blue mb-4">{service.icon}</div>
            <h3 className="text-xl font-bold mb-2">{service.title}</h3>
            <p className="text-gray-400">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Portfolio = () => (
    <section id="portfolio" className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Featured <span className="text-neon-green">Work</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
                        <div className="h-48 bg-slate-700 flex items-center justify-center text-gray-500">
                            Project Preview {item}
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2">Project Title {item}</h3>
                            <p className="text-gray-400 text-sm mb-4">Web Design • SEO</p>
                            <a href="#" className="text-neon-blue hover:underline">View Case Study &rarr;</a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const Testimonials = () => (
    <section id="testimonials" className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What Clients <span className="text-neon-purple">Say</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {[1, 2].map((item) => (
                    <div key={item} className="bg-slate-800 p-8 rounded-xl border border-slate-700 relative">
                        <div className="absolute top-4 left-4 text-neon-blue opacity-20 text-6xl font-serif">"</div>
                        <p className="text-gray-300 mb-6 italic relative z-10">
                            "The Vibe Coding approach transformed our digital presence. Traffic increased by 200% in just 3 months!"
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-600 rounded-full"></div>
                            <div>
                                <h4 className="font-bold text-white">Client Name {item}</h4>
                                <p className="text-sm text-gray-400">CEO, TechStartup</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const HowWeWork = () => (
    <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">How We <span className="text-neon-blue">Work Together</span></h2>
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {[
                        { step: "01", title: "Discovery", desc: "We dive deep into your brand, goals, and audience vibe." },
                        { step: "02", title: "Strategy", desc: "Crafting a tailored roadmap for SEO, Design, and Ads." },
                        { step: "03", title: "Vibe Coding", desc: "Building the solution with precision and creative flow." },
                        { step: "04", title: "Launch & Scale", desc: "Deploying and optimizing for maximum growth." }
                    ].map((item, idx) => (
                        <div key={idx} className="relative text-center">
                            <div className="text-6xl font-bold text-slate-700 mb-4 opacity-50">{item.step}</div>
                            <h3 className="text-xl font-bold text-neon-green mb-2">{item.title}</h3>
                            <p className="text-gray-400 text-sm">{item.desc}</p>
                            {idx !== 3 && <div className="hidden md:block absolute top-1/3 right-[-50px] w-24 h-[1px] bg-slate-700"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const FAQ = () => {
    const faqs = [
        { q: "What is 'Vibe Coding'?", a: "Vibe Coding is my unique approach to development where technical precision meets creative intuition. It's about building software that doesn't just work, but feels seamless and 'right' for the user." },
        { q: "Do you work with startups?", a: "Yes! I love helping startups build their initial digital footprint." },
        { q: "What is your typical timeline?", a: "It depends on the project scope. A standard website takes 2-4 weeks, while complex apps may take longer." }
    ];

    return (
        <section className="py-20 bg-slate-900">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Frequently Asked <span className="text-neon-blue">Questions</span></h2>
                <div className="space-y-6">
                    {faqs.map((faq, idx) => (
                        <div key={idx} className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-lg font-bold mb-2 text-white">{faq.q}</h3>
                            <p className="text-gray-400">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <HowWeWork />
      <FAQ />
      <ContactForm />
    </>
  );
};

export default Home;
