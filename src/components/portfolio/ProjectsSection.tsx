import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ExternalLink, 
  Github, 
  ShieldAlert, 
  Activity, 
  Globe, 
  FolderGit2, 
  CheckCircle,
  FileSearch,
  BookOpen,
  ShoppingBag,
  Play,
  X,
  Volume2,
  VolumeX,
  Sparkles,
  Maximize2
} from "lucide-react";

// Public Cloudinary delivery helper (uses only the public cloud name — never secrets!)
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "dytjyuyfw";

const getCloudinaryVideoUrl = (publicId: string) =>
  `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload/f_auto,q_auto/${publicId}.mp4`;

interface ProjectCaseStudy {
  title: string;
  tagline: string;
  category: string;
  problem: string;
  solution: string;
  features: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  icon: React.ComponentType<any>;
  githubLink: string;
  liveLink?: string;
  liveText?: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
}

const projects: ProjectCaseStudy[] = [
  {
    title: "Modulive",
    tagline: "Modern Furniture E-Commerce Platform",
    category: "Full-Stack E-Commerce",
    problem: "Create a modern furniture e-commerce platform with a premium shopping experience while maintaining secure authentication, validated user input, reliable checkout, inventory handling and protected administrative workflows.",
    solution: "Built a full-stack furniture e-commerce platform using Next.js and TypeScript with MongoDB through Prisma. Features Argon2 authentication, role-based admin controls, guest/user cart, Stripe payments, and order tracking.",
    features: [
      "Argon2 password hashing & Auth.js customer/admin/super-admin access",
      "Product catalog, categories, pricing, stock levels & featured showcases",
      "Guest & authenticated shopping cart session management",
      "Stripe checkout integration & server-side order handling",
      "Zod schema input validation & Playwright end-to-end testing"
    ],
    metrics: [
      { label: "Authentication", value: "Argon2" },
      { label: "Payments", value: "Stripe" },
      { label: "Access Control", value: "RBAC" }
    ],
    tags: ["Next.js", "TypeScript", "MongoDB", "Prisma", "Auth.js", "Argon2", "Zod", "Stripe", "Tailwind CSS", "Framer Motion", "Playwright"],
    icon: ShoppingBag,
    githubLink: "https://github.com/kumarBijesh/Modulive",
    liveLink: "https://modulive-seven.vercel.app/",
    liveText: "Live Website",
    thumbnail: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    videoUrl: getCloudinaryVideoUrl("modulive"),
    duration: "0:55"
  },
  {
    title: "ThreatXray Malware Scanner",
    tagline: "Published Academic Security Research",
    category: "Cybersecurity",
    problem: "Standard malware scanners often miss hidden data inside image files and file metadata.",
    solution: "Built a tool that extracts hidden data from files and cleans unsafe metadata in real time.",
    features: [
      "Hidden data extraction and analysis",
      "Metadata cleaning and safety checks",
      "Malware scanning with custom rules",
      "Published research paper on threat detection methods"
    ],
    metrics: [
      { label: "Detection Rate", value: "99.2%" },
      { label: "Scan Time", value: "-40%" },
      { label: "Publication", value: "Approved" }
    ],
    tags: ["Python", "SQL", "YARA Rules", "Metadata Parsing", "API"],
    icon: ShieldAlert,
    githubLink: "https://github.com/kumarBijesh/ThreatXrayApp",
    liveLink: "https://ijsrem.com/download/threatxray-a-dual-layered-approach-for-advanced-steganographic-and-metadata-based-threat-detection/",
    liveText: "Read Paper",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    videoUrl: getCloudinaryVideoUrl("threatxray"),
    duration: "0:45"
  },
  {
    title: "MusB Research Platform Hardening",
    tagline: "Clinical Study Management App",
    category: "Full Stack & Security",
    problem: "Study portals suffer from security risks, slow page loads, and duplicate user signups.",
    solution: "Secured app headers, fixed OTP registration issues, and made dashboard pages load faster.",
    features: [
      "Strict security header checks",
      "Fixed OTP signup bugs for smooth user registration",
      "Caching layers for 3x faster page transitions",
      "Stopped duplicate user signups with validation rules"
    ],
    metrics: [
      { label: "Security Leaks", value: "0 Incidents" },
      { label: "Dashboard Load", value: "3x Faster" },
      { label: "Duplicate Guard", value: "100%" }
    ],
    tags: ["React", "TypeScript", "Next.js", "PostgreSQL", "TailwindCSS"],
    icon: Activity,
    githubLink: "https://github.com/kumarBijesh/my-awesome-portfolio",
    liveLink: "https://musbresearch.com",
    liveText: "Live Website",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    videoUrl: getCloudinaryVideoUrl("musb"),
    duration: "0:50"
  },
  {
    title: "Fake News Detection Engine",
    tagline: "AI News Verification App",
    category: "Machine Learning / NLP",
    problem: "Fake news spreads quickly online and can be hard to spot automatically.",
    solution: "Trained an AI text classification model to check whether news articles are real or fake.",
    features: [
      "Text feature extraction and matching",
      "Real-time news article checks via Streamlit app",
      "Headline bias and clickbait evaluation",
      "Interactive data charts and confidence scores"
    ],
    metrics: [
      { label: "Model Accuracy", value: "98.4%" },
      { label: "Response Time", value: "<500ms" },
      { label: "Articles Tested", value: "10k+" }
    ],
    tags: ["Python", "Streamlit", "Scikit-Learn", "NLP", "Pandas"],
    icon: Globe,
    githubLink: "https://github.com/kumarBijesh/python---Projct",
    thumbnail: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
    videoUrl: getCloudinaryVideoUrl("fake-news"),
    duration: "0:40"
  },
  {
    title: "Forensic File Recovery Tool",
    tagline: "Drive Scanner & Data Recovery App",
    category: "System Forensics",
    problem: "Corrupted storage drives can lose important files, and existing recovery tools are complex.",
    solution: "Built a file recovery program to scan drives and recover deleted files.",
    features: [
      "File header signature scanning",
      "Recovering multiple file formats (images, docs)",
      "Interactive visual file categories dashboard",
      "Safe storage partition checks"
    ],
    metrics: [
      { label: "Recovery Rate", value: "95%" },
      { label: "Scan Time", value: "<15s" },
      { label: "System Load", value: "Low" }
    ],
    tags: ["Python", "GUI (Tkinter)", "OS Internals", "Storage Parsing"],
    icon: FileSearch,
    githubLink: "https://github.com/kumarBijesh/Recovery-System-Tool",
    thumbnail: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80",
    videoUrl: getCloudinaryVideoUrl("forensic-recovery"),
    duration: "0:35"
  }
];

// Single card video hover helper component
const ProjectCardHeader = ({ project, onPlayClick }: { project: ProjectCaseStudy; onPlayClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isHovered) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovered]);

  return (
    <div 
      className="relative h-52 sm:h-64 w-full bg-black/80 overflow-hidden group/header cursor-pointer select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onPlayClick}
    >
      {/* Chrome Window Mockup header */}
      <div className="absolute top-0 inset-x-0 h-8 bg-black/60 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-3 sm:px-4 z-20">
        <div className="flex gap-1.5 items-center shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <div className="text-[9px] text-muted-foreground/60 font-sans tracking-wide truncate max-w-[160px] sm:max-w-[200px] font-bold">
          {project.title.toLowerCase().replace(/ /g, "-")}.sh
        </div>
        <div className="w-6 sm:w-8 shrink-0" />
      </div>

      {/* Static image thumbnail */}
      <img
        src={project.thumbnail}
        alt={project.title}
        className={`w-full h-full object-cover pt-8 transition-all duration-700 select-none ${
          isHovered ? "scale-105 opacity-0" : "scale-100 opacity-70"
        }`}
      />

      {/* Hover autoplay video player */}
      <video
        ref={videoRef}
        src={project.videoUrl}
        poster={project.thumbnail}
        loop
        muted
        playsInline
        preload="none"
        className={`absolute inset-0 pt-8 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
          isHovered ? "opacity-90" : "opacity-0"
        }`}
        onError={(e) => {
          (e.currentTarget as HTMLVideoElement).style.display = "none";
        }}
      />

      {/* Glowing play overlay */}
      <div className="absolute inset-0 pt-8 flex items-center justify-center bg-black/40 group-hover/header:bg-black/20 transition-all duration-300 z-10">
        <motion.div 
          whileHover={{ scale: 1.15 }}
          className="w-14 h-14 rounded-full bg-accent text-black flex items-center justify-center shadow-[0_0_20px_hsl(263,90%,64%,0.4)] opacity-80 group-hover/header:opacity-100 group-hover/header:scale-105 transition-all duration-300"
        >
          <Play className="w-6 h-6 fill-current ml-1" />
        </motion.div>
      </div>

      {/* Duration Badge */}
      <div className="absolute bottom-4 right-4 px-2 py-0.5 rounded bg-black/70 border border-white/10 text-[9px] font-black text-accent tracking-widest z-15">
        {project.duration} MIN
      </div>

      {/* Category Tag */}
      <div className="absolute bottom-4 left-4 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/10 text-[8px] font-black tracking-widest uppercase text-white z-15">
        {project.category}
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [isModalMuted, setIsModalMuted] = useState(true);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  // Focus locking for accessibility when modal opens
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section 
      id="projects" 
      ref={ref} 
      className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-muted/20 border-t border-white/5"
    >
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      
      {/* Large visual grid overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[900px] h-[500px] sm:h-[900px] bg-accent/3 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 w-full max-w-7xl">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 sm:mb-20 gap-6">
            <div className="max-w-2xl text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-[10px] font-black uppercase tracking-wider mb-4"
              >
                <FolderGit2 className="w-3.5 h-3.5" />
                Featured Projects
              </motion.div>
              
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black leading-tight tracking-tight">
                Featured <span className="gradient-text">Projects</span>
              </h2>
              
              <p className="text-muted-foreground text-base sm:text-lg mt-4 leading-relaxed font-sans font-medium">
                A showcase of web applications, security tools, and software projects I have built.
              </p>
            </div>
            
            <div className="pb-1 hidden md:block">
              <Badge variant="outline" className="border-accent/30 text-accent uppercase tracking-widest text-[9px] font-black px-4 py-2 bg-accent/5 rounded-full">
                {projects.length} Featured Projects
              </Badge>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {projects.map((project, index) => {
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                  className="h-full min-w-0"
                >
                  <Card className="group relative h-full w-full min-w-0 flex flex-col justify-between overflow-hidden bg-card/60 backdrop-blur-xl border border-border/80 rounded-3xl sm:rounded-[2.5rem] p-0 shadow-soft hover:shadow-strong hover:border-accent/40 transition-all duration-500">
                    
                    {/* Upper Interactive Browser Frame Mockup */}
                    <ProjectCardHeader 
                      project={project} 
                      onPlayClick={() => setSelectedProject(project)} 
                    />

                    {/* Content Details */}
                    <div className="p-5 sm:p-8 md:p-10 flex-1 flex flex-col justify-between space-y-6 sm:space-y-8 min-w-0">
                      <div className="space-y-5 sm:space-y-6 min-w-0">
                        
                        {/* Title Block */}
                        <div className="space-y-1.5 text-left min-w-0">
                          <h3 className="text-xl sm:text-2xl font-display font-black leading-tight group-hover:text-accent transition-colors text-foreground break-words">
                            {project.title}
                          </h3>
                          <p className="text-accent text-[11px] sm:text-xs font-bold uppercase tracking-wider font-sans">
                            {project.tagline}
                          </p>
                        </div>

                        {/* Problem / Solution Block */}
                        <div className="space-y-3.5 sm:space-y-4 font-sans text-left">
                          <div className="space-y-1">
                            <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-black">Problem</p>
                            <p className="text-[13px] sm:text-sm font-medium text-foreground/80 leading-relaxed break-words">{project.problem}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-[9px] uppercase tracking-widest text-accent font-black">Solution</p>
                            <p className="text-[13px] sm:text-sm font-semibold text-foreground leading-relaxed break-words">{project.solution}</p>
                          </div>
                        </div>

                        {/* Bullet Highlights */}
                        <div className="space-y-2.5 text-left">
                          <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-black">Core Features</p>
                          <div className="space-y-1.5">
                            {project.features.slice(0,3).map((feat, featIdx) => (
                              <div key={featIdx} className="flex items-start gap-2 text-xs font-semibold text-foreground/80 leading-normal font-sans">
                                <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                                <span className="break-words min-w-0">{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tech Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-1 sm:pt-2">
                          {project.tags.map((tag, tagIdx) => (
                            <Badge 
                              key={tagIdx} 
                              variant="secondary" 
                              className="bg-primary/5 border border-border text-foreground font-bold text-[9px] tracking-wider px-2 py-0.5 transition-colors hover:border-accent/30"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Lower Metrics & Impact Strip */}
                      <div className="space-y-4 sm:space-y-6">
                        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 py-3 px-2.5 sm:px-4 rounded-2xl bg-primary/5 border border-border">
                          {project.metrics.map((metric, metricIdx) => (
                            <div key={metricIdx} className="text-center space-y-0.5 min-w-0">
                              <div className="text-sm sm:text-base font-display font-black text-accent truncate">{metric.value}</div>
                              <div className="text-[7.5px] sm:text-[8px] uppercase tracking-wider text-muted-foreground font-bold leading-tight">{metric.label}</div>
                            </div>
                          ))}
                        </div>

                        {/* Control Buttons */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                          <Button 
                            variant="outline" 
                            size="lg"
                            className="w-full sm:flex-1 rounded-xl bg-transparent border-border hover:border-accent text-xs uppercase tracking-wider font-bold h-11"
                            asChild
                          >
                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              GitHub Code
                            </a>
                          </Button>
                          
                          {project.liveLink ? (
                            <Button 
                              variant="gradient" 
                              size="lg"
                              className="w-full sm:flex-1 rounded-xl font-bold text-xs uppercase tracking-wider h-11"
                              asChild
                            >
                              <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                {project.liveText || "Live Website"}
                              </a>
                            </Button>
                          ) : (
                            <Button 
                              variant="ghost" 
                              size="lg"
                              disabled
                              className="w-full sm:flex-1 rounded-xl text-[10px] text-muted-foreground bg-primary/5 uppercase font-bold h-11"
                            >
                              Local Exec Only
                            </Button>
                          )}
                        </div>
                      </div>

                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Cinematic Walkthrough Video Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-card/95 border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Close Button */}
              <button 
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center hover:bg-accent hover:text-black transition-colors z-30 shadow-md"
                onClick={() => setSelectedProject(null)}
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video Player Box (7 cols) */}
              <div className="relative md:col-span-8 aspect-video md:h-full bg-black flex items-center justify-center">
                <video
                  ref={modalVideoRef}
                  src={selectedProject.videoUrl}
                  poster={selectedProject.thumbnail}
                  autoPlay
                  loop
                  muted={isModalMuted}
                  playsInline
                  controls
                  className="w-full h-full object-cover"
                />
                
                {/* Volume Controller overlay */}
                <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                  <button 
                    className="p-2.5 rounded-xl bg-black/75 border border-white/10 text-accent hover:bg-white hover:text-black transition-colors"
                    onClick={() => setIsModalMuted(!isModalMuted)}
                  >
                    {isModalMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
                  </button>
                </div>

                <div className="absolute bottom-4 right-4 z-20 px-3 py-1 bg-black/75 rounded text-[8px] tracking-[0.2em] font-black uppercase border border-white/10 text-white">
                  Autoplay Enabled
                </div>
              </div>

              {/* Meta Detail Panels (4 cols) */}
              <div className="p-8 md:col-span-4 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4 text-left">
                  <div className="space-y-1">
                    <Badge variant="outline" className="border-accent/40 text-accent uppercase text-[8px] font-black px-2 py-0.5 tracking-widest bg-accent/5 rounded-full">
                      {selectedProject.category}
                    </Badge>
                    <h3 className="text-xl font-display font-black leading-tight tracking-tight mt-1">{selectedProject.title}</h3>
                  </div>
                  
                  <p className="text-muted-foreground font-sans font-medium text-xs leading-relaxed">
                    {selectedProject.tagline}. This walkthrough reviews data processing schemas, API handshakes, and platform optimizations.
                  </p>

                  <div className="space-y-1 bg-white/[0.02] border border-white/5 p-3.5 rounded-xl">
                    <p className="text-[8px] uppercase tracking-widest text-accent font-black">Impact Metric</p>
                    <p className="text-lg font-display font-black text-white">{selectedProject.metrics[0].value}</p>
                    <p className="text-[9px] text-muted-foreground font-semibold leading-tight mt-0.5 uppercase tracking-wider">{selectedProject.metrics[0].label}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button 
                    variant="gradient"
                    className="w-full rounded-xl py-3 h-12 font-bold text-xs uppercase tracking-wider shadow-soft"
                    asChild
                  >
                    <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Inspect GitHub
                    </a>
                  </Button>
                  
                  {selectedProject.liveLink && (
                    <Button 
                      variant="outline"
                      className="w-full rounded-xl py-3 h-12 font-bold text-xs uppercase tracking-wider border-white/10 hover:border-accent hover:text-accent bg-transparent"
                      asChild
                    >
                      <a href={selectedProject.liveLink} target="_blank" rel="noopener noreferrer">
                        <BookOpen className="w-4 h-4 mr-2" />
                        {selectedProject.liveText || "Live Demo"}
                      </a>
                    </Button>
                  )}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;