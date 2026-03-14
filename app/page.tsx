"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Bot, FileText, Search, ArrowRight, CheckCircle2, Sparkles,
  Zap, Shield, ChevronRight, Linkedin, Twitter, Settings, MessageSquare,
  TrendingUp, AlertCircle, Sun, ZapIcon, Calculator, HardHat, Droplets,
  Play, Pause, RotateCw, Menu, X,
} from "lucide-react";

/* ─────────────────── Types ─────────────────── */
interface AgentType {
  id: string;
  icon: React.ElementType;
  title: string;
  tagline: string;
  useCases: string[];
  color: string;
  bg: string;
}

interface Industry {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  painPoints: string[];
  solutions: string[];
  stat: string;
  statLabel: string;
}

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  industry: string;
  metric: string;
}

/* ─────────────────── Static Data ─────────────────── */
const agentTypes: AgentType[] = [
  {
    id: "document",
    icon: FileText,
    title: "Document Agent",
    tagline: "Process documents at machine speed",
    useCases: [
      "Invoice extraction & processing",
      "Contract analysis & review",
      "Receipt categorization",
      "Form data extraction",
    ],
    color: "text-purple-400",
    bg: "bg-purple-500/20",
  },
  {
    id: "communication",
    icon: MessageSquare,
    title: "Communication Agent",
    tagline: "Never miss a message again",
    useCases: [
      "Email triage & responses",
      "Meeting scheduling",
      "Client follow-ups",
      "Status updates",
    ],
    color: "text-blue-400",
    bg: "bg-blue-500/20",
  },
  {
    id: "operations",
    icon: Settings,
    title: "Operations Agent",
    tagline: "Automate your workflows end-to-end",
    useCases: [
      "Data entry automation",
      "Inventory tracking",
      "Report generation",
      "Quality checks",
    ],
    color: "text-emerald-400",
    bg: "bg-emerald-500/20",
  },
  {
    id: "research",
    icon: Search,
    title: "Research Agent",
    tagline: "Intelligence delivered on autopilot",
    useCases: [
      "Market research",
      "Compliance monitoring",
      "Competitor tracking",
      "Regulatory updates",
    ],
    color: "text-orange-400",
    bg: "bg-orange-500/20",
  },
];

const industries: Industry[] = [
  {
    id: "accounting",
    name: "Accounting",
    icon: Calculator,
    description: "Transform document-heavy workflows into automated processes",
    painPoints: [
      "Manual data entry from invoices",
      "Client onboarding paperwork",
      "Tax document organization",
      "Month-end reconciliation",
    ],
    solutions: [
      "Automated invoice processing",
      "Smart document classification",
      "Client communication automation",
      "Real-time reconciliation",
    ],
    stat: "80%",
    statLabel: "reduction in processing time",
  },
  {
    id: "wealth",
    name: "Wealth Management",
    icon: TrendingUp,
    description: "Focus on client relationships while AI handles the admin",
    painPoints: [
      "Portfolio rebalancing paperwork",
      "Client reporting",
      "Compliance documentation",
      "Meeting scheduling overhead",
    ],
    solutions: [
      "Automated client reporting",
      "Compliance monitoring",
      "Client communication",
      "Document aggregation",
    ],
    stat: "60%",
    statLabel: "more client-facing time",
  },
  {
    id: "construction",
    name: "Construction",
    icon: HardHat,
    description: "Keep projects moving with automated document workflows",
    painPoints: [
      "Permit processing delays",
      "Change order management",
      "Subcontractor communications",
      "Safety compliance tracking",
    ],
    solutions: [
      "Permit status monitoring",
      "Automated change orders",
      "Subcontractor coordination",
      "Safety documentation",
    ],
    stat: "40%",
    statLabel: "faster project completion",
  },
  {
    id: "solar",
    name: "Solar",
    icon: Sun,
    description: "Scale faster with intelligent automation",
    painPoints: [
      "Site assessment reports",
      "Incentive paperwork",
      "Utility interconnection docs",
      "Customer status communications",
    ],
    solutions: [
      "Automated site reports",
      "Incentive processing",
      "Utility coordination",
      "Customer update automation",
    ],
    stat: "3x",
    statLabel: "faster installation cycles",
  },
  {
    id: "electric",
    name: "Electric",
    icon: ZapIcon,
    description: "Power through paperwork with intelligent agents",
    painPoints: [
      "Service order processing",
      "Parts procurement",
      "Customer scheduling",
      "Compliance reporting",
    ],
    solutions: [
      "Automated service orders",
      "Smart procurement",
      "Scheduling optimization",
      "Compliance automation",
    ],
    stat: "50%",
    statLabel: "faster response times",
  },
  {
    id: "oilgas",
    name: "Oil & Gas",
    icon: Droplets,
    description: "Streamline complex operational workflows",
    painPoints: [
      "Field report processing",
      "Regulatory filing",
      "Equipment documentation",
      "Vendor management",
    ],
    solutions: [
      "Field report automation",
      "Regulatory monitoring",
      "Equipment tracking",
      "Vendor coordination",
    ],
    stat: "65%",
    statLabel: "admin time savings",
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "OpenAgent's Document Agent processes our site assessments instantly. What took our team 2 days now happens in minutes. We've scaled 3x without adding admin staff.",
    author: "Marcus Rodriguez",
    role: "Operations Director",
    company: "SunRise Solar Installations",
    industry: "Solar",
    metric: "3x faster installs",
  },
  {
    quote:
      "The Communication Agent handles all our customer scheduling and follow-ups. Our electricians focus on the work, not the phone. Customer satisfaction is at an all-time high.",
    author: "Jennifer Walsh",
    role: "Owner",
    company: "Walsh Electric Co.",
    industry: "Electric",
    metric: "50% faster response",
  },
  {
    quote:
      "During tax season, our Document Agents process thousands of documents while we sleep. The team arrives to pre-categorized, data-extracted files ready for review.",
    author: "Sarah Chen",
    role: "Managing Partner",
    company: "Chen & Associates CPA",
    industry: "Accounting",
    metric: "80% time savings",
  },
];

const painStats = [
  { label: "Hours/week lost to manual data entry", value: 40, color: "bg-red-500", textColor: "text-red-500", suffix: "+ hrs" },
  { label: "Documents still processed by hand", value: 85, color: "bg-orange-500", textColor: "text-orange-500", suffix: "%" },
  { label: "Hours to respond to client inquiries", value: 24, color: "bg-yellow-500", textColor: "text-yellow-500", suffix: "+ hrs" },
  { label: "Revenue lost to operational inefficiency", value: 30, color: "bg-red-600", textColor: "text-red-600", suffix: "%" },
];

/* ─────────────────── Inline SVG icons for dashboard ─────────────────── */
function AgentSVG({ type }: { type: string }) {
  if (type === "document") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
      <polyline points="14 2 14 8 20 8"/>
      <path d="m9 15 2 2 4-4"/>
    </svg>
  );
  if (type === "communication") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  );
  if (type === "operations") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/>
      <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.35-4.35"/>
    </svg>
  );
}

/* ─────────────────── Main Component ─────────────────── */
export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState(industries[0]);
  const [activeAgent, setActiveAgent] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubmitted(true);
        setEmail("");
      }
    } catch (error) {
      console.error("Error:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => setActiveAgent((p) => (p + 1) % 4), 3000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const dashboardAgents = [
    { id: "document",      name: "Document Agent",      status: "Processing invoice #2847",       progress: 78,  color: "text-purple-400", bg: "bg-purple-500/20",  bar: "bg-purple-500"  },
    { id: "communication", name: "Communication Agent", status: "Sent 12 follow-up emails",        progress: 100, color: "text-blue-400",   bg: "bg-blue-500/20",    bar: "bg-blue-500"    },
    { id: "operations",    name: "Operations Agent",    status: "Generating Q4 reports",           progress: 45,  color: "text-emerald-400",bg: "bg-emerald-500/20", bar: "bg-emerald-500" },
    { id: "research",      name: "Research Agent",      status: "Monitoring compliance updates",   progress: 92,  color: "text-orange-400", bg: "bg-orange-500/20",  bar: "bg-orange-500"  },
  ];

  const recentActivity = [
    { time: "2 min ago",  action: "Extracted data from 47 invoices",   agent: "Document Agent",      type: "document"      },
    { time: "5 min ago",  action: "Responded to 9 client inquiries",   agent: "Communication Agent", type: "communication" },
    { time: "8 min ago",  action: "Updated inventory records",          agent: "Operations Agent",    type: "operations"    },
    { time: "12 min ago", action: "Flagged new regulatory update",      agent: "Research Agent",      type: "research"      },
  ];

  return (
    <main className="min-h-screen bg-[#050507] text-white overflow-x-hidden">

      {/* ── BACKGROUND LAYER ── */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.15) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[180px]" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 w-[800px] h-[600px] bg-purple-900/10 rounded-full blur-[150px]" />
      </div>

      {/* ══════════════════════════════════════════
          NAV
      ══════════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050507]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">OpenAgent</span>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            {["#agents","#industries","#how-it-works","#testimonials"].map((href, i) => (
              <a key={href} href={href} className="hover:text-white transition-colors">
                {["Agents","Industries","How it Works","Testimonials"][i]}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <Button
              variant="outline"
              className="border-zinc-700 hover:border-purple-500/60 hover:bg-purple-500/10"
              onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
            >
              Join Waitlist
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-zinc-800/60"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5 bg-[#050507]/98 backdrop-blur-xl"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {["#agents","#industries","#how-it-works","#testimonials"].map((href, i) => (
                  <a
                    key={href}
                    href={href}
                    className="text-zinc-300 hover:text-white text-base"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {["Agents","Industries","How it Works","Testimonials"][i]}
                  </a>
                ))}
                <Button
                  className="w-full bg-purple-600 hover:bg-purple-700"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Join Waitlist
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section className="relative pt-32 pb-20 lg:pt-52 lg:pb-36 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm mb-8"
            >
              <Sparkles className="w-4 h-4" />
              <span>Now accepting early access partners</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05] mb-6">
              <span className="bg-gradient-to-br from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                AI Agents That
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-purple-500 bg-clip-text text-transparent">
                Automate Manual Tasks
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-10 leading-relaxed">
              Deploy autonomous AI workers that handle the repetitive work
              bogging down your business—so your team can focus on growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-6 text-lg shadow-lg shadow-purple-500/20"
                onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
              >
                Join the Waitlist
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-zinc-700 hover:border-zinc-500 px-8 py-6 text-lg"
                onClick={() => document.getElementById("agents")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Agents
              </Button>
            </div>
          </motion.div>

          {/* ── INTERACTIVE DASHBOARD PREVIEW ── */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
            className="mt-20 relative"
          >
            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050507] to-transparent z-10 pointer-events-none rounded-b-2xl" />

            <div className="relative rounded-2xl border border-white/8 bg-zinc-900/70 backdrop-blur-2xl overflow-hidden shadow-2xl shadow-purple-500/10">
              {/* Titlebar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5 bg-zinc-950/60">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  <span className="ml-3 text-xs text-zinc-500 font-mono tracking-wider">openagent — live dashboard</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    4 agents running
                  </div>
                  <button
                    onClick={() => setIsRunning(!isRunning)}
                    className="p-1.5 rounded hover:bg-zinc-800 transition-colors"
                  >
                    {isRunning
                      ? <Pause className="w-3.5 h-3.5 text-zinc-400" />
                      : <Play className="w-3.5 h-3.5 text-green-400" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
                {/* Agent panels */}
                <div className="lg:col-span-2 p-5 space-y-2">
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Active Agents</p>
                  {dashboardAgents.map((agent, i) => (
                    <motion.button
                      key={agent.id}
                      onClick={() => setActiveAgent(i)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                        activeAgent === i
                          ? "border-purple-500/40 bg-purple-500/10"
                          : "border-white/5 bg-zinc-950/40 hover:border-white/10"
                      }`}
                      whileHover={{ scale: 1.005 }}
                      whileTap={{ scale: 0.997 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-lg ${agent.bg} flex items-center justify-center flex-shrink-0 ${agent.color}`}>
                          <AgentSVG type={agent.id} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-medium text-sm text-white">{agent.name}</span>
                            <span className={`text-[11px] ${agent.color} truncate ml-2`}>{agent.status}</span>
                          </div>
                          <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full ${activeAgent === i ? agent.bar : "bg-zinc-700"}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${agent.progress}%` }}
                              transition={{ duration: 1.2, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                        {activeAgent === i && (
                          <span className="relative flex h-2 w-2 flex-shrink-0">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-60" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
                          </span>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Activity feed + stats */}
                <div className="p-5">
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">Recent Activity</p>
                  <div className="space-y-3 mb-5">
                    {recentActivity.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-2.5"
                      >
                        <div className="w-7 h-7 rounded-md bg-zinc-800 flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                        </div>
                        <div>
                          <p className="text-xs text-zinc-300 leading-snug">{item.action}</p>
                          <p className="text-[11px] text-zinc-600 mt-0.5">{item.agent} · {item.time}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="border-t border-white/5 pt-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-zinc-950/60 p-3">
                        <div className="text-xl font-bold text-white">1,247</div>
                        <div className="text-[11px] text-zinc-500 mt-0.5">Tasks completed today</div>
                      </div>
                      <div className="rounded-xl bg-zinc-950/60 p-3">
                        <div className="text-xl font-bold text-emerald-400">99.7%</div>
                        <div className="text-[11px] text-zinc-500 mt-0.5">Accuracy rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          PAIN STATS
      ══════════════════════════════════════════ */}
      <section className="py-24 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-red-700/5 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              The real cost of{" "}
              <span className="text-red-500">manual work</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Small businesses lose thousands of hours to repetitive tasks every year.
            </p>
          </motion.div>

          {/* Stat cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {painStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-white/6 bg-zinc-900/40 backdrop-blur"
              >
                <div className="text-5xl font-bold mb-1">
                  <span className={stat.textColor}>{stat.value}</span>
                  <span className="text-zinc-500 text-xl">{stat.suffix}</span>
                </div>
                <p className="text-zinc-400 text-sm leading-snug">{stat.label}</p>
                <div className="mt-4 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${stat.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(stat.value, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.3 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Before/after bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-2xl border border-white/6 bg-zinc-900/30"
          >
            <h3 className="text-xl font-semibold mb-8 text-center text-zinc-200">
              Where your team&apos;s time goes: Before vs. After OpenAgent
            </h3>
            <div className="space-y-7 max-w-2xl mx-auto">
              {[
                { label: "Manual Data Entry",  before: 42, after: 5  },
                { label: "Client-Facing Work", before: 18, after: 55 },
                { label: "Strategic Growth",   before: 8,  after: 25 },
              ].map((item, i) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-zinc-300 font-medium">{item.label}</span>
                    <div className="flex gap-4 text-xs">
                      <span className="text-red-400 tabular-nums">Before&nbsp;{item.before}%</span>
                      <span className="text-emerald-400 tabular-nums">After&nbsp;{item.after}%</span>
                    </div>
                  </div>
                  <div className="h-3 bg-zinc-800 rounded-full overflow-hidden flex gap-0.5">
                    <motion.div
                      className="h-full bg-red-500/60 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.before}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.15 }}
                    />
                    <motion.div
                      className="h-full bg-emerald-500/60 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.after}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          AGENT TYPES
      ══════════════════════════════════════════ */}
      <section id="agents" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Four agents.{" "}
              <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
                Infinite possibilities.
              </span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Specialized AI agents that work in concert to automate your entire operation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {agentTypes.map((agent, i) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative p-8 rounded-2xl border border-white/6 bg-zinc-900/30 hover:bg-zinc-900/50 hover:border-white/10 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className={`w-14 h-14 rounded-xl ${agent.bg} flex items-center justify-center mb-6 ${agent.color}`}>
                    <AgentSVG type={agent.id} />
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{agent.title}</h3>
                  <p className={`text-base mb-5 font-medium ${agent.color}`}>{agent.tagline}</p>
                  <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                    Purpose-built to handle the repetitive work that slows your team down—running 24/7 with zero oversight.
                  </p>
                  <ul className="space-y-2.5">
                    {agent.useCases.map((uc, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-sm text-zinc-300">
                        <span className={`inline-block w-1.5 h-1.5 rounded-full flex-shrink-0 ${agent.bg.replace("/20", "")} ${agent.color}`}
                          style={{ backgroundColor: "currentColor" }} />
                        {uc}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          INDUSTRY SELECTOR
      ══════════════════════════════════════════ */}
      <section id="industries" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built for{" "}
              <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
                your industry
              </span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              See exactly how OpenAgent adapts to your business.
            </p>
          </motion.div>

          {/* Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {industries.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setActiveIndustry(ind)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border font-medium text-sm transition-all ${
                  activeIndustry.id === ind.id
                    ? "border-purple-500 bg-purple-500/20 text-white shadow-md shadow-purple-500/10"
                    : "border-zinc-700 bg-zinc-900/40 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
                }`}
              >
                <ind.icon className="w-4 h-4" />
                {ind.name}
              </button>
            ))}
          </div>

          {/* Detail card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28 }}
              className="grid lg:grid-cols-3 gap-6"
            >
              {/* Left: pain + solutions */}
              <div className="lg:col-span-2 p-8 rounded-2xl border border-white/6 bg-zinc-900/50 backdrop-blur">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <activeIndustry.icon className="w-7 h-7 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{activeIndustry.name}</h3>
                    <p className="text-zinc-400 text-sm">{activeIndustry.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">Pain Points</p>
                    <ul className="space-y-3">
                      {activeIndustry.painPoints.map((p, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm">
                          <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">OpenAgent Solutions</p>
                    <ul className="space-y-3">
                      {activeIndustry.solutions.map((s, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right: impact stat */}
              <div className="p-8 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-zinc-900/30 to-transparent flex flex-col justify-center gap-4">
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">Typical impact</p>
                <div>
                  <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-violet-300 bg-clip-text text-transparent leading-none">
                    {activeIndustry.stat}
                  </div>
                  <p className="text-lg text-zinc-300 mt-2">{activeIndustry.statLabel}</p>
                </div>
                <div className="space-y-3 mt-2">
                  {["Implemented in 2–4 weeks", "No disruption to operations", "ROI typically within 30 days"].map((t) => (
                    <div key={t} className="flex items-center gap-2 text-sm text-zinc-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════ */}
      <section id="how-it-works" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Up and running in{" "}
              <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
                3 steps
              </span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              From kickoff to live agents in under a month—no technical expertise required.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-purple-500/30 via-violet-500/50 to-purple-500/30" />

            {[
              {
                step: "01",
                title: "Audit",
                subtitle: "We map your workflows",
                description:
                  "We analyze your current processes, identify the highest-impact automation opportunities, and build a custom deployment plan.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                ),
              },
              {
                step: "02",
                title: "Build",
                subtitle: "We configure your agents",
                description:
                  "Our team builds and configures AI agents tailored to your specific tools, data formats, and business rules.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
                    <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/>
                    <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/>
                  </svg>
                ),
              },
              {
                step: "03",
                title: "Deploy",
                subtitle: "Agents go live",
                description:
                  "Agents are live, handling real work from day one. We monitor, optimize, and scale as your business grows.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>
                ),
              },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative p-8 rounded-2xl border border-white/6 bg-zinc-900/30"
              >
                <div className="text-7xl font-black text-zinc-800/80 mb-4 leading-none">{step.step}</div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-5">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold mb-1">{step.title}</h3>
                <p className="text-purple-400 text-sm font-medium mb-3">{step.subtitle}</p>
                <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section id="testimonials" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Real results from real businesses
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              See what early adopters across industries are already experiencing.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="group p-7 rounded-2xl border border-white/6 bg-zinc-900/40 hover:border-purple-500/20 hover:bg-zinc-900/60 transition-all duration-300 flex flex-col"
              >
                {/* Industry badge */}
                <div className="mb-5">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold border border-purple-500/30 bg-purple-500/10 text-purple-400">
                    {t.industry}
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="text-zinc-300 leading-relaxed text-sm flex-1 mb-5">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white text-sm">{t.author}</div>
                    <div className="text-zinc-500 text-xs">{t.role}, {t.company}</div>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <span className="text-emerald-400 text-xs font-bold">{t.metric}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          WAITLIST CTA
      ══════════════════════════════════════════ */}
      <section id="waitlist" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl border border-purple-500/20 bg-zinc-900/50 p-12 text-center overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-violet-500/10" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-purple-500/15 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Limited spots — Q2 2026 cohort</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Ready to deploy your{" "}
                <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
                  AI Workforce?
                </span>
              </h2>
              <p className="text-xl text-zinc-400 mb-8 max-w-xl mx-auto">
                Join the waitlist. We&apos;ll reach out to schedule your free workflow audit.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 max-w-sm mx-auto"
                  >
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-emerald-400 mb-1">You&apos;re on the list!</h3>
                    <p className="text-zinc-400 text-sm">We&apos;ll be in touch soon to schedule your audit.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                  >
                    <Input
                      type="email"
                      placeholder="Enter your work email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1 bg-zinc-800/60 border-zinc-700 text-white placeholder:text-zinc-500 h-12 focus:border-purple-500"
                    />
                    <Button
                      type="submit"
                      disabled={loading}
                      className="bg-purple-600 hover:bg-purple-500 text-white h-12 px-7 shadow-lg shadow-purple-500/20 whitespace-nowrap"
                    >
                      {loading ? "Joining..." : "Join Waitlist"}
                      <ChevronRight className="ml-1 w-4 h-4" />
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>

              <div className="flex items-center justify-center gap-8 mt-7 text-sm text-zinc-500">
                <div className="flex items-center gap-2"><Shield className="w-4 h-4" /> No spam, ever</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Unsubscribe anytime</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">OpenAgent</span>
            </div>

            <div className="flex items-center gap-6 text-zinc-500 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>

            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-zinc-800/60 hover:bg-zinc-700/60 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4 text-zinc-400" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-zinc-800/60 hover:bg-zinc-700/60 flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4 text-zinc-400" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 text-center text-sm text-zinc-600">
            © 2026 OpenAgent. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
