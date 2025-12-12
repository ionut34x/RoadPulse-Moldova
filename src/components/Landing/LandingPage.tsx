import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Truck, 
  MapPin, 
  BarChart3, 
  Shield, 
  Clock, 
  Users,
  ArrowRight,
  Zap,
  Globe,
  Cpu,
  Navigation,
  Star,
  CheckCircle,
  Play,
  Award,
  TrendingUp,
  Smartphone,
  Cloud,
  Lock,
  Headphones,
  Rocket,
  Target,
  Layers,
  Wifi,
  Database,
  Settings
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    {
      icon: Navigation,
      title: "AI-Powered Route Intelligence",
      description: "Revolutionary machine learning algorithms analyze 50+ parameters including truck dimensions, weight limits, bridge heights, traffic patterns, and weather conditions to generate optimal routes",
      color: "from-blue-500 via-cyan-500 to-teal-500",
      stats: "45% faster delivery",
      details: ["Real-time traffic analysis", "Weather integration", "Fuel optimization", "Driver preferences"]
    },
    {
      icon: MapPin,
      title: "Quantum GPS Tracking",
      description: "Ultra-precise GPS monitoring with sub-meter accuracy, predictive positioning, geofencing alerts, and automated status reporting for complete fleet visibility",
      color: "from-green-500 via-emerald-500 to-cyan-500",
      stats: "99.97% accuracy",
      details: ["Sub-meter precision", "Predictive positioning", "Smart geofencing", "Automated reporting"]
    },
    {
      icon: BarChart3,
      title: "Predictive Analytics Engine",
      description: "Advanced AI-driven insights into fuel consumption, driver performance, route efficiency, maintenance predictions, and operational costs with machine learning forecasting",
      color: "from-purple-500 via-pink-500 to-red-500",
      stats: "60% cost reduction",
      details: ["Predictive maintenance", "Performance analytics", "Cost optimization", "ML forecasting"]
    },
    {
      icon: Shield,
      title: "Military-Grade Security",
      description: "Enterprise-level encryption, biometric authentication, blockchain verification, role-based access control, and comprehensive audit trails with zero-trust architecture",
      color: "from-orange-500 via-red-500 to-pink-500",
      stats: "100% secure",
      details: ["Biometric auth", "Blockchain verification", "Zero-trust architecture", "Audit trails"]
    },
    {
      icon: Smartphone,
      title: "Omnichannel Experience",
      description: "Native mobile apps for iOS and Android with offline capabilities, AR navigation, voice commands, and seamless synchronization across all devices",
      color: "from-indigo-500 via-purple-500 to-pink-500",
      stats: "24/7 access",
      details: ["AR navigation", "Voice commands", "Offline mode", "Cross-platform sync"]
    },
    {
      icon: Cloud,
      title: "Hyperscale Infrastructure",
      description: "Globally distributed cloud architecture with 99.99% uptime, auto-scaling, edge computing, and lightning-fast performance powered by quantum computing",
      color: "from-teal-500 via-blue-500 to-indigo-500",
      stats: "99.99% uptime",
      details: ["Edge computing", "Auto-scaling", "Global CDN", "Quantum processing"]
    }
  ];

  const stats = [
    { number: "10,000+", label: "Active Trucks", icon: Truck, color: "text-blue-500", growth: "+127%" },
    { number: "99.99%", label: "Uptime", icon: Zap, color: "text-green-500", growth: "+0.05%" },
    { number: "24/7", label: "AI Support", icon: Headphones, color: "text-purple-500", growth: "Always" },
    { number: "500+", label: "Enterprise Clients", icon: Users, color: "text-orange-500", growth: "+89%" }
  ];

  const testimonials = [
    {
      name: "Alexandru Popescu",
      role: "CEO & Founder",
      company: "TransRo Logistics",
      content: "RoadPulse a revoluționat complet industria transporturilor. Eficiența flotei noastre a crescut cu 67%, iar costurile operaționale au scăzut dramatic. Cea mai avansată platformă pe care am folosit-o vreodată!",
      rating: 5,
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      metrics: { efficiency: "+67%", costs: "-45%", satisfaction: "98%" }
    },
    {
      name: "Maria Ionescu",
      role: "Operations Director",
      company: "LogiTrans International",
      content: "Implementarea RoadPulse a fost un game-changer absolut. AI-ul predictiv și analizele în timp real ne-au ajutat să optimizăm rutele și să reducem timpii de livrare cu 52%. ROI-ul a fost vizibil din prima săptămână!",
      rating: 5,
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      metrics: { delivery: "+52%", roi: "847%", uptime: "99.9%" }
    },
    {
      name: "Andrei Mihai",
      role: "Fleet Manager",
      company: "CargoMax Europe",
      content: "Cea mai sofisticată soluție de fleet management din Europa. Tracking-ul în timp real, AI-ul predictiv și interfața intuitivă au transformat complet operațiunile noastre. Economii de 73% la combustibil!",
      rating: 5,
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      metrics: { fuel: "-73%", efficiency: "+89%", profit: "+156%" }
    }
  ];

  const pricingPlans = [
    {
      name: "Startup",
      price: "€79",
      period: "/truck/month",
      description: "Perfect pentru flote mici",
      features: [
        "Până la 25 camioane",
        "GPS tracking avansat",
        "Optimizare rute AI",
        "Aplicații mobile",
        "Suport 24/7",
        "Analytics de bază"
      ],
      color: "border-slate-200 hover:border-blue-300",
      buttonColor: "bg-slate-600 hover:bg-slate-700",
      popular: false
    },
    {
      name: "Professional",
      price: "€149",
      period: "/truck/month",
      description: "Cea mai populară alegere",
      features: [
        "Până la 100 camioane",
        "AI predictiv avansat",
        "Alerte în timp real",
        "Management șoferi",
        "Suport prioritar",
        "API complet",
        "Analytics avansate",
        "Integrări custom"
      ],
      color: "border-blue-500 ring-4 ring-blue-500/20 shadow-2xl shadow-blue-500/25",
      buttonColor: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "Pentru operațiuni la scară largă",
      features: [
        "Camioane nelimitate",
        "Integrări enterprise",
        "Suport dedicat",
        "Securitate avansată",
        "Rapoarte personalizate",
        "SLA garantat",
        "Blockchain verification",
        "Quantum computing"
      ],
      color: "border-purple-500 hover:border-purple-400",
      buttonColor: "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700",
      popular: false
    }
  ];

  const technologies = [
    { name: "Artificial Intelligence", icon: Cpu, progress: 95 },
    { name: "Machine Learning", icon: Database, progress: 92 },
    { name: "Blockchain", icon: Lock, progress: 88 },
    { name: "Quantum Computing", icon: Zap, progress: 85 },
    { name: "Edge Computing", icon: Cloud, progress: 90 },
    { name: "IoT Integration", icon: Wifi, progress: 94 }
  ];

  useEffect(() => {
    const featureInterval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 5000);

    const testimonialInterval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);

    return () => {
      clearInterval(featureInterval);
      clearInterval(testimonialInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden relative">
      {/* Cursor Follower */}
      <motion.div
        className="fixed w-6 h-6 bg-blue-500/30 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          style={{ y: y1, opacity }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: y3 }}
          className="absolute -bottom-40 left-1/2 w-80 h-80 bg-gradient-to-r from-green-500/25 to-cyan-500/25 rounded-full blur-3xl"
        />
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Geometric Shapes */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 right-20 w-32 h-32 border border-white/10 rounded-3xl backdrop-blur-xl"
        />
        
        <motion.div
          animate={{ 
            rotate: -360,
            y: [0, -30, 0],
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl backdrop-blur-xl"
        />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 bg-black/10 backdrop-blur-2xl border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-4"
            >
              <div className="w-14 h-14 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  RoadPulse<span className="text-cyan-400">.ai</span>
                </span>
                <p className="text-xs text-blue-200 font-medium">Next-Gen Fleet Intelligence</p>
              </div>
            </motion.div>
            
            <div className="hidden md:flex items-center space-x-8">
              {['Features', 'Technology', 'Pricing', 'Reviews'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ scale: 1.1, color: '#60A5FA' }}
                  className="text-white/80 hover:text-white transition-colors font-medium relative"
                >
                  {item}
                  <motion.div
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl font-bold hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-300 shadow-2xl"
            >
              Launch Platform
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.h1 
                className="text-8xl md:text-9xl font-black text-white mb-8 leading-none"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                The Future is
                <motion.span 
                  className="block bg-gradient-to-r from-blue-400 via-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  Autonomous
                </motion.span>
              </motion.h1>
              
              <motion.p 
                className="text-2xl text-slate-300 mb-12 leading-relaxed max-w-5xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                Revolutionary AI-powered fleet management with quantum computing, predictive analytics, 
                and autonomous decision-making for the next generation of smart logistics.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 25px 50px rgba(59, 130, 246, 0.4)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onGetStarted}
                  className="group px-16 py-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-3xl font-bold text-xl hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-300 shadow-2xl flex items-center space-x-4"
                >
                  <span>Start Free Trial</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-6 h-6" />
                  </motion.div>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setIsVideoPlaying(true)}
                  className="group px-16 py-6 bg-white/10 backdrop-blur-xl text-white rounded-3xl font-bold text-xl hover:bg-white/20 transition-all duration-300 border border-white/20 flex items-center space-x-4"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center"
                  >
                    <Play className="w-4 h-4 ml-1" />
                  </motion.div>
                  <span>Watch Demo</span>
                </motion.button>
              </motion.div>
            </motion.div>
          </div>

          {/* Interactive Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-r from-white/10 via-white/5 to-white/10 backdrop-blur-2xl rounded-3xl p-6 border border-white/20 shadow-2xl">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-6">AI-Powered Features</h3>
                <div className="grid grid-cols-2 gap-4">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0.6, x: -20 }}
                        animate={{ 
                          opacity: activeFeature === index ? 1 : 0.7,
                          x: activeFeature === index ? 0 : -10,
                          scale: activeFeature === index ? 1.02 : 1
                        }}
                        transition={{ duration: 0.5 }}
                        className={`p-4 rounded-2xl cursor-pointer transition-all duration-500 ${
                          activeFeature === index 
                            ? 'bg-gradient-to-r from-white/15 to-white/8 shadow-xl border border-white/20' 
                            : 'bg-white/5 hover:bg-white/8 border border-white/10'
                        }`}
                        onClick={() => setActiveFeature(index)}
                      >
                        <div className="text-center">
                          <motion.div 
                            className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center shadow-xl mx-auto mb-3`}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </motion.div>
                          <h4 className="font-bold text-white text-sm mb-1">{feature.title}</h4>
                          <p className="text-xs text-green-300">{feature.stats}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-32 px-6" id="technology">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl font-bold text-white mb-8">
              Powered by <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Quantum Tech</span>
            </h2>
            <p className="text-2xl text-slate-300">Cutting-edge technologies driving the future of logistics</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologies.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl group"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{tech.name}</h3>
                      <p className="text-blue-200">{tech.progress}% Implementation</p>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="w-full bg-slate-700 rounded-full h-3 mb-4">
                      <motion.div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.progress}%` }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                      />
                    </div>
                    <motion.div
                      className="text-right text-sm text-slate-400"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 1 + index * 0.1 }}
                    >
                      Advanced Integration
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-6" id="stats">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl font-bold text-white mb-8">
              Trusted by Industry <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Leaders</span>
            </h2>
            <p className="text-2xl text-slate-300">Join thousands of companies revolutionizing their logistics</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.5 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ scale: 1.1, rotateY: 10 }}
                  className="text-center group relative"
                >
                  <motion.div 
                    className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-xl rounded-full flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-500 shadow-2xl border border-white/20"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className={`w-12 h-12 ${stat.color} group-hover:scale-110 transition-transform duration-300`} />
                  </motion.div>
                  
                  <motion.div 
                    className="text-6xl md:text-7xl font-black text-white mb-4 group-hover:scale-110 transition-transform duration-300"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  
                  <div className="text-slate-400 font-bold text-lg mb-2">{stat.label}</div>
                  <motion.div 
                    className="text-green-400 text-sm font-semibold"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                  >
                    {stat.growth}
                  </motion.div>
                  
                  {/* Floating particles around stats */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400 rounded-full"
                        animate={{
                          x: [0, Math.random() * 100 - 50],
                          y: [0, Math.random() * 100 - 50],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                        style={{
                          left: '50%',
                          top: '50%',
                        }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials */}
      <section className="py-32 px-6" id="reviews">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl font-bold text-white mb-8">
              What Our <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Clients</span> Say
            </h2>
            <p className="text-2xl text-slate-300">Real feedback from real transport companies</p>
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 100, rotateY: 90 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -100, rotateY: -90 }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-2xl rounded-3xl p-12 border border-white/20 shadow-2xl"
              >
                <div className="flex items-center mb-8">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star className="w-8 h-8 text-yellow-400 fill-current" />
                    </motion.div>
                  ))}
                </div>
                
                <blockquote className="text-3xl text-white mb-8 leading-relaxed italic font-light">
                  "{testimonials[activeTestimonial].content}"
                </blockquote>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <motion.img
                      src={testimonials[activeTestimonial].image}
                      alt={testimonials[activeTestimonial].name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-white/20 shadow-xl"
                      whileHover={{ scale: 1.1 }}
                    />
                    <div>
                      <p className="font-bold text-white text-2xl">{testimonials[activeTestimonial].name}</p>
                      <p className="text-blue-200 text-lg">{testimonials[activeTestimonial].role}</p>
                      <p className="text-blue-300 font-semibold">{testimonials[activeTestimonial].company}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    {Object.entries(testimonials[activeTestimonial].metrics).map(([key, value], i) => (
                      <motion.div
                        key={key}
                        className="text-center p-4 bg-white/10 rounded-2xl backdrop-blur-xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <div className="text-2xl font-bold text-green-400">{value}</div>
                        <div className="text-sm text-slate-300 capitalize">{key}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="flex justify-center mt-12 space-x-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-4 rounded-full transition-all duration-300 ${
                    activeTestimonial === index 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 w-12' 
                      : 'bg-white/30 w-4 hover:bg-white/50'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Pricing */}
      <section className="py-32 px-6" id="pricing">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl font-bold text-white mb-8">
              Simple, <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Transparent</span> Pricing
            </h2>
            <p className="text-2xl text-slate-300">Choose the perfect plan for your fleet size</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.03, rotateY: 5 }}
                className={`relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-8 border-2 ${plan.color} ${
                  plan.popular ? 'shadow-2xl shadow-blue-500/25 md:-mt-4' : 'shadow-xl'
                } transition-all duration-300`}
              >
                {plan.popular && (
                  <motion.div
                    className="absolute -top-6 left-1/2 transform -translate-x-1/2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-full text-sm font-bold shadow-xl">
                      🚀 Most Popular
                    </span>
                  </motion.div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-3">{plan.name}</h3>
                  <p className="text-slate-300 mb-6 text-lg">{plan.description}</p>
                  <div className="flex items-baseline justify-center mb-2">
                    <motion.span 
                      className="text-6xl font-black text-white"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.6 }}
                    >
                      {plan.price}
                    </motion.span>
                    <span className="text-slate-300 ml-3 text-xl">{plan.period}</span>
                  </div>
                  {plan.popular && (
                    <motion.div
                      className="text-green-400 font-semibold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                    >
                      Save 40% annually
                    </motion.div>
                  )}
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.li 
                      key={featureIndex} 
                      className="flex items-center space-x-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: featureIndex * 0.1 }}
                    >
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                      <span className="text-slate-300 text-lg">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <motion.button
                  className={`w-full py-4 ${plan.buttonColor} text-white rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl relative z-10`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onGetStarted}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                </motion.button>

                {plan.popular && (
                  <motion.div
                    className="absolute inset-0 rounded-3xl -z-10 opacity-50"
                    style={{
                      background: 'linear-gradient(45deg, #3B82F6, #8B5CF6, #EC4899, #3B82F6)',
                      backgroundSize: '400% 400%',
                    }}
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-2xl rounded-3xl p-16 border border-white/20 text-center shadow-2xl relative overflow-hidden"
          >
            {/* Animated background elements */}
            <motion.div
              className="absolute inset-0 opacity-30"
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full border-4 border-dashed border-white/20 rounded-3xl"></div>
            </motion.div>
            
            <motion.h2 
              className="text-6xl font-bold text-white mb-8"
              initial={{ scale: 0.5 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              Ready to <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Transform</span> Your Fleet?
            </motion.h2>
            
            <motion.p 
              className="text-2xl text-slate-300 mb-12 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Join the most innovative transport companies using RoadPulse for next-generation logistics
            </motion.p>
            
            <div className="flex items-center justify-center space-x-12 mb-12">
              {[
                { icon: CheckCircle, text: "30-day free trial", color: "text-green-400" },
                { icon: Zap, text: "Instant setup", color: "text-blue-400" },
                { icon: Shield, text: "Enterprise security", color: "text-purple-400" },
                { icon: Headphones, text: "24/7 AI support", color: "text-orange-400" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <item.icon className={`w-8 h-8 ${item.color}`} />
                  <span className="text-lg font-semibold text-white">{item.text}</span>
                </motion.div>
              ))}
            </div>
            
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(59, 130, 246, 0.4)',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="px-20 py-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-3xl font-bold text-2xl hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-300 shadow-2xl relative overflow-hidden group"
            >
              <motion.span
                className="relative z-10"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Start Your AI Journey Today
              </motion.span>
              
              {/* Button shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-20 px-6 border-t border-white/20 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <motion.div 
                className="flex items-center space-x-4 mb-8"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
                  <Truck className="w-8 h-8 text-white" />
                </div>
                <div>
                  <span className="text-3xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                    RoadPulse<span className="text-cyan-400">.ai</span>
                  </span>
                  <p className="text-sm text-blue-200 font-medium">Next-Gen Fleet Intelligence</p>
                </div>
              </motion.div>
              <p className="text-slate-400 leading-relaxed max-w-md text-lg">
                Revolutionizing the transport industry with AI-powered logistics solutions. 
                Trusted by thousands of companies across 47 countries worldwide.
              </p>
              
              <div className="flex space-x-6 mt-8">
                {['Twitter', 'LinkedIn', 'GitHub', 'Discord'].map((social, index) => (
                  <motion.a
                    key={social}
                    href="#"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Globe className="w-5 h-5 text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
            
            {[
              {
                title: "Product",
                links: ["Features", "Pricing", "API", "Integrations", "Security", "Enterprise"]
              },
              {
                title: "Resources", 
                links: ["Documentation", "Help Center", "Blog", "Community", "Status", "Changelog"]
              },
              {
                title: "Company",
                links: ["About", "Careers", "Press", "Partners", "Contact", "Legal"]
              }
            ].map((section, index) => (
              <div key={section.title}>
                <h4 className="font-bold text-white mb-6 text-lg">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <motion.li key={link}>
                      <motion.a 
                        href="#" 
                        className="text-slate-400 hover:text-white transition-colors text-lg"
                        whileHover={{ x: 5, color: '#60A5FA' }}
                      >
                        {link}
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <motion.div 
            className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <div className="text-slate-400 mb-4 md:mb-0 text-lg">
              © 2024 RoadPulse.ai. All rights reserved. Made with ❤️ for the future of logistics.
            </div>
            <div className="flex items-center space-x-8 text-slate-400">
              {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item, index) => (
                <motion.a 
                  key={item}
                  href="#" 
                  className="hover:text-white transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </footer>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50"
            onClick={() => setIsVideoPlaying(false)}
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              className="bg-white rounded-3xl p-8 max-w-4xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                <div className="text-center text-white">
                  <Play className="w-20 h-20 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold">Demo Video</h3>
                  <p>Experience the future of fleet management</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LandingPage;