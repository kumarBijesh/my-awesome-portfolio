import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  User, 
  Briefcase, 
  Terminal, 
  Award, 
  ShieldCheck, 
  ArrowRight,
  GraduationCap
} from "lucide-react";

const stats = [
  {
    value: "2+",
    label: "Years Experience",
    description: "Full Stack & Security Audits",
    icon: Briefcase,
    color: "text-accent border-accent/20 bg-accent/5"
  },
  {
    value: "15+",
    label: "Projects Completed",
    description: "Deployed SaaS & AI Toolkits",
    icon: Terminal,
    color: "text-indigo-400 border-indigo-500/25 bg-indigo-500/5"
  },
  {
    value: "25+",
    label: "Technologies",
    description: "Languages, Libraries & Databases",
    icon: ShieldCheck,
    color: "text-emerald-400 border-emerald-500/25 bg-emerald-500/5"
  },
  {
    value: "6+",
    label: "Certifications",
    description: "Google, Meta & TryHackMe Certified",
    icon: Award,
    color: "text-amber-400 border-amber-500/25 bg-amber-500/5"
  }
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleScrollToNext = () => {
    const element = document.getElementById("projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      ref={ref}
      className="py-16 sm:py-24 lg:py-32 bg-muted/10 relative overflow-hidden border-t border-white/5"
    >
      {/* Background glow points */}
      <div className="absolute top-1/3 left-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-accent/4 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/3 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-indigo-500/4 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="container mx-auto px-5 sm:px-6 relative z-10 w-full max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-12 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-[10px] font-black uppercase tracking-wider mb-4"
          >
            <User className="w-3.5 h-3.5" />
            My Profile
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black mb-4 sm:mb-6 tracking-tight">
            About <span className="gradient-text">Me</span>
          </h2>
          
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans font-medium">
            Building fast websites, user-friendly web applications, and secure code.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Story Dossier (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-6 text-left">
              <h3 className="text-3xl font-display font-black flex items-center gap-3">
                <span className="w-1.5 h-7 bg-accent rounded-full shadow-glow-sm" />
                My Background
              </h3>
              
              <p className="text-foreground/90 font-sans text-base sm:text-lg leading-relaxed font-medium">
                I am a dedicated <strong className="text-foreground font-black">Full Stack Software Developer</strong> who loves building web apps and learning about <strong className="text-foreground font-black">Cybersecurity & Safe Systems</strong>. Studying for my Master of Computer Applications (MCA) at <strong className="text-accent font-black">Lovely Professional University</strong>, I built a strong foundation in programming, web development, and database management.
              </p>
              
              <p className="text-foreground/90 font-sans text-base leading-relaxed font-medium">
                In my work at <strong className="text-foreground font-black">MusB Research</strong>, I built secure APIs, improved database performance by 20%, and protected the platform against invalid inputs and safety risks.
              </p>

              <p className="text-foreground/90 font-sans text-base leading-relaxed font-medium">
                I build frontend apps using React and backends with Node/Express, while making sure the code is clean, fast, and secure.
              </p>
            </div>

            {/* Academic pill block */}
            <div className="p-6 bg-card/60 backdrop-blur-md border border-border/80 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-soft">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/25 text-accent flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground uppercase font-black tracking-widest leading-none">Education</p>
                  <p className="text-sm font-black text-foreground mt-1">LPU • Master of Computer Applications</p>
                </div>
              </div>
              <div className="px-4 py-1.5 rounded-full bg-primary/5 border border-border text-xs font-black uppercase text-accent tracking-wider shadow-sm shrink-0">
                Grade: 7.6 CGPA
              </div>
            </div>

            {/* Action CTA */}
            <div className="text-left">
              <Button
                variant="gradient"
                size="lg"
                onClick={handleScrollToNext}
                className="rounded-full px-8 h-12 font-bold text-xs uppercase tracking-wider group shadow-soft"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Bento Stats Cards (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-5 w-full">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                >
                  <Card className="group relative overflow-hidden bg-card/60 backdrop-blur-md border border-border/80 p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] hover:border-accent/40 hover:scale-[1.02] transition-all duration-500 shadow-soft h-full">
                    {/* Glow backdrop inside cards */}
                    <div className="absolute -right-8 -top-8 w-24 h-24 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors" />

                    <div className="flex flex-col h-full justify-between gap-3.5 sm:gap-6 text-left">
                      <div className="flex justify-between items-center">
                        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center ${stat.color} shadow-sm group-hover:scale-105 transition-transform`}>
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                      </div>
                      
                      <div className="space-y-1 sm:space-y-1.5">
                        <h4 className="text-3xl sm:text-5xl font-display font-black tracking-tight group-hover:text-accent transition-colors leading-none">
                          {stat.value}
                        </h4>
                        <p className="text-xs sm:text-sm font-black text-foreground tracking-wide font-sans leading-tight">{stat.label}</p>
                        <p className="text-[11px] sm:text-xs text-muted-foreground font-sans leading-snug sm:leading-relaxed font-medium">{stat.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;