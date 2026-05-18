'use client';

import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Database, Zap, Shield, BarChart3, Workflow, Cloud, Check, Play, ChevronDown } from 'lucide-react';
import Image from 'next/image';


export default function Home() {
  const [activeFeature, setActiveFeature] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [animatedMetrics, setAnimatedMetrics] = useState({ sources: 0, uptime: 0, fraud: 0 });
  const [hoveredUseCase, setHoveredUseCase] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState(0);
  const [showModal, setShowModal] = useState<null | 'trial' | 'demo'>(null);
  const [activeMetric, setActiveMetric] = useState<null | 'sources' | 'uptime' | 'fraud'>(null);
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const animIntervalRef = useRef<number | null>(null);

  // Track scroll progress for fallback trigger
  useEffect(() => {
    const handleScroll = () => {
      setScrollProgress((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Start/stop animation helpers
  const startAnim = () => {
  if (animIntervalRef.current != null) return;

  animIntervalRef.current = window.setInterval(() => {
    setAnimatedMetrics((prev) => {
      const next = {
        sources: Math.min(prev.sources + 10, 500),
        uptime: Math.min(prev.uptime + 0.5, 99.99),
        fraud: Math.min(prev.fraud + 0.2, 2.8),
      };

      if (next.sources >= 500 && next.uptime >= 99.99 && next.fraud >= 2.8) {
        if (animIntervalRef.current != null) {
          clearInterval(animIntervalRef.current);
          animIntervalRef.current = null;
        }
      }

      return next;
    });
  }, 50);
};

useEffect(() => {
  if (scrollProgress > 15) {
    startAnim();
  }
}, [scrollProgress]);
  const stopAnim = () => {
    if (animIntervalRef.current != null) {
      clearInterval(animIntervalRef.current);
      animIntervalRef.current = null;
    }
  };

  // IntersectionObserver to trigger when metrics enter viewport
  useEffect(() => {
    const target = metricsRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting){}
           startAnim();
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
      stopAnim();
    };
  }, []);
  useEffect(() => {
  startAnim();
}, []);

  // Fallback: start animation if page scrolled past a point
  useEffect(() => {
    if (scrollProgress > 15) startAnim();
  }, [scrollProgress]);

  const features = [
    {
      title: 'Real-time Data Integration',
      description: 'Extract data from 500+ sources with sub-second latency. Transform, enrich, and load at enterprise scale.',
      icon: Database,
      details: 'Process millions of records per second across any data source',
    },
    {
      title: 'AI-Powered Optimization',
      description: 'Machine learning algorithms automatically optimize your ETL pipelines for maximum throughput.',
      icon: Zap,
      details: 'Self-healing pipelines that learn and adapt in real-time',
    },
    {
      title: 'Enterprise Security',
      description: 'End-to-end encryption, RBAC, and compliance with GDPR, HIPAA, and SOC 2.',
      icon: Shield,
      details: 'Bank-grade security with zero-trust architecture',
    },
    {
      title: 'Advanced Analytics',
      description: 'Built-in data profiling, quality monitoring, and intelligent alerting.',
      icon: BarChart3,
      details: 'Real-time data quality scoring and automated remediation',
    },
  ];

  const useCases = [
    {
      title: 'Pricing Prediction & Optimization',
      description: 'Dynamic pricing for retail reducing markdowns and increasing profits with predictive analytics',
      stats: '40% revenue ↑',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'Fraud Detection',
      description: 'ML-powered anomaly detection preventing financial fraud with real-time monitoring',
      stats: '$2.8B prevented',
      color: 'from-violet-500 to-purple-600',
    },
    {
      title: 'Hospital Readmission Risk',
      description: 'Predict high-risk readmission patients enabling early interventions and better outcomes',
      stats: '25% reduction',
      color: 'from-pink-500 to-rose-600',
    },
    {
      title: 'Sepsis Risk Prediction',
      description: 'AI-powered early detection saving lives through rapid diagnosis in surgery patients',
      stats: '80% preventable',
      color: 'from-red-500 to-orange-600',
    },
    {
      title: 'Fraud Claim Propensity',
      description: 'Insurance fraud detection preventing billions in annual losses with advanced ML',
      stats: '$80B+ saved',
      color: 'from-amber-500 to-yellow-600',
    },
    {
      title: 'Next Best Offer',
      description: 'Personalized product recommendations reducing irrelevant offers and improving customer experience',
      stats: '3x engagement',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Customer Churn Prevention',
      description: 'Predictive analytics identifying and retaining at-risk customers automatically',
      stats: '35% reduction',
      color: 'from-indigo-500 to-blue-600',
    },
    {
      title: 'Content Personalization',
      description: 'Real-time content recommendations delivering relevant information at scale',
      stats: '5x relevance',
      color: 'from-purple-500 to-pink-600',
    },
  ];

  const faqs = [
    {
      q: 'How does Easy Data Analytics handle data security?',
      a: 'We use military-grade AES-256 encryption for data at rest and in transit, with end-to-end encryption, role-based access control, and regular security audits.',
    },
    {
      q: 'What is your uptime SLA?',
      a: 'We guarantee 99.99% uptime with multi-region redundancy, automatic failover, and 24/7 monitoring to ensure your pipelines never stop.',
    },
    {
      q: 'Can I integrate with my existing tools?',
      a: 'Yes! We have 500+ pre-built connectors and a REST API for custom integrations with any data source or destination.',
    },
    {
      q: 'How do I get started?',
      a: 'Start with our free trial (no credit card required), connect your first data source, and launch your first pipeline in minutes.',
    },
  ];

  const modalContent = {
    trial: {
      title: 'Start Your Free Trial',
      content: 'Get instant access to Easy Data Analytics with a 14-day free trial. No credit card required. Set up your first pipeline in minutes.',
      features: ['14-day free trial', 'Full feature access', 'Dedicated onboarding', '24/7 support'],
    },
    demo: {
      title: 'Watch Live Demo',
      content: 'See Easy Data Analytics in action. Learn how to set up ETL pipelines, monitor data quality, and unlock insights from your data.',
      features: ['30-minute guided tour', 'Real-world use cases', 'Q&A with experts', 'Custom demo available'],
    },
  };

  const metricInfo = {
    sources: {
      title: '500+ Data Sources',
      description: 'Connect to any database, API, SaaS tool, or data warehouse. Pre-built connectors for Salesforce, Snowflake, BigQuery, and more.',
    },
    uptime: {
      title: '99.99% Uptime SLA',
      description: 'Multi-region redundancy with automatic failover. 24/7 monitoring ensures your data pipelines never stop running.',
    },
    fraud: {
      title: '$2.8B Fraud Prevented',
      description: 'Customers using our ML-powered fraud detection saved $2.8B+ in prevented losses. Industry-leading anomaly detection.',
    },
  };

  const integrationInfo = {
    Salesforce: 'Sync customer data, opportunities, and accounts in real-time for actionable insights.',
    Snowflake: 'Native integration for high-performance data warehousing and analytics.',
    BigQuery: 'Direct integration with Google Cloud for petabyte-scale analytics.',
    Redshift: 'Amazon Redshift data warehouse connector with optimized data loading.',
    PostgreSQL: 'Reliable connection to PostgreSQL databases with CDC support.',
    MongoDB: 'Flexible schema integration with MongoDB for document-based analytics.',
    Kafka: 'Stream processing with Apache Kafka for real-time data pipelines.',
    'Apache Spark': 'Distributed computing for large-scale data transformation and ML.',
  };

  return (
    <div className="w-full bg-background text-foreground overflow-hidden">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-accent via-accent to-cyan-500 z-50" style={{ width: `${scrollProgress}%` }} />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
              <Workflow className="w-6 h-6 text-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-accent to-cyan-500 bg-clip-text text-transparent">Easy Data Analytics</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Features', href: '#features' },
              { label: 'Success Stories', href: '#usecases' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <a key={item.label} href={item.href} className="text-sm hover:text-accent transition relative group">
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-accent to-cyan-500 group-hover:w-full transition-all" />
              </a>
            ))}
          </div>
          <button className="px-6 py-2 bg-gradient-to-r from-accent to-cyan-500 text-foreground font-medium rounded-lg hover:shadow-lg hover:shadow-accent/50 transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section with Interactive Elements */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-accent/20 rounded-full border border-accent/60 hover:border-accent hover:bg-accent/30 transition cursor-pointer">
            <p className="text-sm font-semibold text-accent">🚀 Enterprise Data Integration</p>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Transform Data Into{' '}
            <span className="bg-gradient-to-r from-accent via-cyan-400 to-accent bg-clip-text text-transparent animate-pulse">
              Instant Insights
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            The fastest ETL platform built for modern enterprises. Process petabytes in real-time with AI-powered automation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button onClick={() => setShowModal('trial')} className="px-8 py-3 bg-gradient-to-r from-accent to-cyan-500 text-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-accent/50 hover:scale-105 transition inline-flex items-center justify-center gap-2 group">
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </button>
            <button onClick={() => setShowModal('demo')} className="px-8 py-3 border border-accent/50 text-foreground font-semibold rounded-lg hover:bg-accent/10 hover:border-accent transition inline-flex items-center justify-center gap-2 group">
              <Play className="w-4 h-4 group-hover:scale-110 transition" />
              Watch Demo
            </button>
          </div>

          {/* Animated Metrics */}
          <div ref={metricsRef} className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto pt-8 border-t border-border/50">
            <div onClick={() => setActiveMetric('sources')} className="group cursor-pointer p-4 rounded-lg hover:bg-accent/10 transition">
              <p className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-accent to-cyan-500 bg-clip-text">
                {Math.floor(animatedMetrics.sources)}+
              </p>
              <p className="text-sm text-muted-foreground group-hover:text-accent transition">Data Sources</p>
              {activeMetric === 'sources' && (
                <p className="text-xs mt-2 text-accent animate-pulse">Click to learn more →</p>
              )}
            </div>
            <div onClick={() => setActiveMetric('uptime')} className="group cursor-pointer p-4 rounded-lg hover:bg-accent/10 transition">
              <p className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-accent to-cyan-500 bg-clip-text">
                {animatedMetrics.uptime.toFixed(2)}%
              </p>
              <p className="text-sm text-muted-foreground group-hover:text-accent transition">Uptime SLA</p>
              {activeMetric === 'uptime' && (
                <p className="text-xs mt-2 text-accent animate-pulse">Click to learn more →</p>
              )}
            </div>
            <div onClick={() => setActiveMetric('fraud')} className="group cursor-pointer p-4 rounded-lg hover:bg-accent/10 transition">
              <p className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-accent to-cyan-500 bg-clip-text">
                ${animatedMetrics.fraud.toFixed(1)}B
              </p>
              <p className="text-sm text-muted-foreground group-hover:text-accent transition">Fraud Prevented</p>
              {activeMetric === 'fraud' && (
                <p className="text-xs mt-2 text-accent animate-pulse">Click to learn more →</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-6xl mx-auto relative">
        <div className="relative rounded-2xl overflow-hidden border border-accent/30 hover:border-accent/60 transition group">
          <Image
            src="/dataflow.jpg"
            alt="DataFlow ETL Platform"
            width={1200}
            height={600}
            priority
            className="w-full h-auto group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-6">
            <button onClick={() => setShowModal('trial')} className="px-6 py-2 bg-accent/20 border border-accent/60 rounded-lg text-accent font-medium hover:bg-accent/30 transition">
              Explore Platform
            </button>
          </div>
        </div>
      </section>

      {/* Features Section with Interactive Cards */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/20 to-background border-y border-border/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powerful Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to build, deploy, and scale your data pipelines
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              const isActive = activeFeature === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveFeature(idx)}
                  onMouseLeave={() => setActiveFeature(null)}
                  className={`p-8 rounded-xl border transition-all duration-300 cursor-pointer group relative overflow-hidden ${
                    isActive ? 'bg-gradient-to-br from-accent/30 to-cyan-500/20 border-accent shadow-lg shadow-accent/20' : 'bg-card/50 border-border/50 hover:border-accent/50 hover:bg-card/80'
                  }`}
                >
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/10 rounded-full group-hover:scale-150 transition-transform duration-500" />

                  <div className={`mb-4 w-12 h-12 rounded-lg flex items-center justify-center transition-all ${isActive ? 'bg-gradient-to-br from-accent to-cyan-500 scale-110' : 'bg-accent/20'}`}>
                    <Icon className={`w-6 h-6 ${isActive ? 'text-foreground' : 'text-accent'}`} />
                  </div>

                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>

                  {isActive && (
                    <div className="pt-4 border-t border-accent/30 animate-fadeIn">
                      <p className="text-sm text-accent font-semibold">{feature.details}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Real-Time Analytics Dashboard</h2>
            <p className="text-muted-foreground mb-6">
              Monitor your entire data ecosystem in real-time with beautiful, intuitive dashboards. Track metrics, identify bottlenecks, and optimize performance instantly.
            </p>
            <ul className="space-y-4">
              {['Live pipeline monitoring', 'Custom alerts & notifications', 'Data lineage tracking', 'Performance analytics'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-accent to-cyan-500 flex items-center justify-center group-hover:scale-110 transition">
                    <Check className="w-4 h-4 text-foreground" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-accent/30 hover:border-accent/60 transition group">
            <Image src="/analytics-dashboard.jpg" alt="Real-Time Analytics Dashboard" width={600} height={400} className="w-full h-auto group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-4">
              <p className="text-sm font-semibold text-accent">Hover to explore</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="usecases" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Real-World Success</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See how enterprises transform their data operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredUseCase(idx)}
                onMouseLeave={() => setHoveredUseCase(null)}
                className={`group p-8 rounded-xl border transition-all duration-300 overflow-hidden relative hover:-translate-y-2 ${
  hoveredUseCase === idx
    ? 'border-accent/60 bg-card shadow-2xl shadow-cyan-500/20'
    : 'border-border/50 bg-card/50 hover:bg-card hover:shadow-xl hover:shadow-cyan-500/10'
}`}
              >
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${useCase.color} rounded-full group-hover:scale-150 transition-transform duration-500 opacity-10`} />

                <div className={`mb-4 inline-block px-4 py-2 rounded-lg transition-all ${hoveredUseCase === idx ? `bg-gradient-to-r ${useCase.color} text-foreground` : 'bg-accent/20 text-accent'}`}>
                  <p className="text-sm font-semibold">{useCase.stats}</p>
                </div>

                <h3 className={`text-2xl font-bold mb-3 transition-all ${hoveredUseCase === idx ? 'text-transparent bg-gradient-to-r bg-clip-text ' + useCase.color : 'text-foreground'}`}>
                  {useCase.title}
                </h3>

                <p className="text-muted-foreground relative z-10">{useCase.description}</p>

                {hoveredUseCase === idx && (
                  <div className="mt-4 pt-4 border-t border-accent/30 animate-fadeIn">
                    <button className="text-sm text-accent font-semibold hover:gap-2 inline-flex items-center gap-1 transition">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-Time Processing */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden border border-accent/30 hover:border-accent/60 transition group order-2 md:order-1">
            <Image src="/processing.jpg" alt="Real-Time Processing" width={600} height={400} className="w-full h-auto group-hover:scale-105 transition duration-500" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl font-bold mb-6">Lightning-Fast Processing</h2>
            <p className="text-muted-foreground mb-6">
              Process millions of records per second with sub-millisecond latency. Our distributed architecture scales to petabytes effortlessly.
            </p>
            <ul className="space-y-4">
              {['<100ms latency', 'Auto-scaling infrastructure', 'Fault tolerance', 'No data loss guaranteed'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-accent to-cyan-500 flex items-center justify-center group-hover:scale-110 transition">
                    <Check className="w-4 h-4 text-foreground" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">500+ Integrations</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Connect to your entire tech stack with pre-built connectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Salesforce', emoji: '☁️' },
              { name: 'Snowflake', emoji: '❄️' },
              { name: 'BigQuery', emoji: '📊' },
              { name: 'Redshift', emoji: '🔴' },
              { name: 'PostgreSQL', emoji: '🐘' },
              { name: 'MongoDB', emoji: '🍃' },
              { name: 'Kafka', emoji: '📡' },
              { name: 'Apache Spark', emoji: '⚡' },
            ].map((integration, idx) => (
              <div key={idx} onClick={() => setSelectedIntegration(integration.name)} className="p-6 rounded-lg bg-card/50 border border-border/50 hover:border-accent/50 hover:bg-gradient-to-br hover:from-accent/10 hover:to-cyan-500/10 transition group cursor-pointer flex items-center gap-3 relative">
                <span className="text-2xl">{integration.emoji}</span>
                <div className="flex-1">
                  <p className="font-semibold text-sm sm:text-base group-hover:text-accent transition">{integration.name}</p>
                  {selectedIntegration === integration.name && (
                    <p className="text-xs text-accent mt-1 animate-pulse">Learn more →</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Pipeline Architecture */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Enterprise-Grade Data Pipeline</h2>
            <p className="text-muted-foreground mb-6">
              Build complex ETL workflows with our visual pipeline designer. No coding required. Orchestrate data flows across your entire ecosystem with confidence.
            </p>
            <ul className="space-y-4">
              {['Visual pipeline builder', 'Pre-built transformation blocks', 'Error handling & retry logic', 'Data quality monitoring'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-accent to-cyan-500 flex items-center justify-center group-hover:scale-110 transition">
                    <Check className="w-4 h-4 text-foreground" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-accent/30 hover:border-accent/60 transition group">
            <Image src="/data-pipeline.jpg" alt="Data Pipeline Architecture" width={600} height={400} className="w-full h-auto group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-4">
              <p className="text-sm font-semibold text-accent">Visual workflow builder</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Predictions & ML */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden border border-accent/30 hover:border-accent/60 transition group">
            <Image src="/ai-predictions.jpg" alt="AI-Powered Predictions" width={600} height={400} className="w-full h-auto group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-4">
              <p className="text-sm font-semibold text-accent">ML-powered insights</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">AI-Powered Predictions</h2>
            <p className="text-muted-foreground mb-6">
              Leverage built-in machine learning models to predict trends, detect anomalies, and optimize business outcomes. No ML expertise required.
            </p>
            <ul className="space-y-4">
              {['Anomaly detection', 'Time-series forecasting', 'Predictive analytics', 'Automated insights generation'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-accent to-cyan-500 flex items-center justify-center group-hover:scale-110 transition">
                    <Check className="w-4 h-4 text-foreground" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-border/50 rounded-lg overflow-hidden hover:border-accent/50 transition">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? -1 : idx)}
                  className="w-full p-6 flex items-center justify-between hover:bg-card/50 transition text-left"
                >
                  <h3 className="font-semibold text-lg">{faq.q}</h3>
                  <ChevronDown className={`w-5 h-5 transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 pb-6 text-muted-foreground border-t border-border/30 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/30 rounded-full blur-3xl -translate-y-1/2 animate-pulse" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Ready to Transform Your Data?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join 5,000+ enterprises using Easy Data Analytics. Start free today, upgrade as you scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-accent to-cyan-500 text-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-accent/50 hover:scale-105 transition inline-flex items-center justify-center gap-2 group">
              Start Your Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </button>
            <button className="px-8 py-3 border border-accent/50 text-foreground font-semibold rounded-lg hover:bg-accent/10 hover:border-accent transition">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 bg-card/50 backdrop-blur-sm py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4 group">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
                  <Workflow className="w-5 h-5 text-foreground" />
                </div>
                <span className="font-bold text-transparent bg-gradient-to-r from-accent to-cyan-500 bg-clip-text">Easy Data Analytics</span>
              </div>
              <p className="text-sm text-muted-foreground">Enterprise data integration and analytics platform</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {['Features', 'Pricing', 'Security'].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-accent transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {['Documentation', 'API Docs', 'Blog'].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-accent transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {['Privacy', 'Terms', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-accent transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-border/30 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>© 2024 Easy Data Analytics. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                <a key={social} href="#" className="hover:text-accent transition">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Modal for CTA Actions */}
      {showModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-accent/30 rounded-2xl max-w-md w-full p-8 animate-fadeIn shadow-2xl shadow-accent/20">
            <h3 className="text-2xl font-bold mb-4">{modalContent[showModal].title}</h3>
            <p className="text-muted-foreground mb-6">{modalContent[showModal].content}</p>
            <div className="space-y-3 mb-8">
              {modalContent[showModal].features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-accent to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-foreground" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(null)}
                className="flex-1 px-4 py-2 border border-border rounded-lg hover:border-accent/50 hover:bg-accent/10 transition font-medium"
              >
                Close
              </button>
              <button className="flex-1 px-4 py-2 bg-gradient-to-r from-accent to-cyan-500 text-foreground rounded-lg hover:shadow-lg hover:shadow-accent/50 transition font-medium">
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Metric Info Panel */}
      {activeMetric && (
        <div className="fixed bottom-8 right-8 bg-card border border-accent/30 rounded-xl p-6 max-w-sm animate-fadeIn shadow-2xl shadow-accent/20 z-40">
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-lg font-bold text-accent">{metricInfo[activeMetric].title}</h4>
            <button onClick={() => setActiveMetric(null)} className="text-muted-foreground hover:text-foreground transition">✕</button>
          </div>
          <p className="text-sm text-muted-foreground">{metricInfo[activeMetric].description}</p>
        </div>
      )}

      {/* Integration Info Panel */}
      {selectedIntegration && (
        <div className="fixed bottom-8 left-8 bg-card border border-accent/30 rounded-xl p-6 max-w-sm animate-fadeIn shadow-2xl shadow-accent/20 z-40">
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-lg font-bold text-accent">{selectedIntegration}</h4>
            <button onClick={() => setSelectedIntegration(null)} className="text-muted-foreground hover:text-foreground transition">✕</button>
          </div>
          <p className="text-sm text-muted-foreground mb-4">{integrationInfo[selectedIntegration as keyof typeof integrationInfo]}</p>
          <button className="w-full px-4 py-2 bg-gradient-to-r from-accent to-cyan-500 text-foreground rounded-lg hover:shadow-lg hover:shadow-accent/50 transition font-medium text-sm">
            Connect Now
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
