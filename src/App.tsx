/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from "react";
import { 
  Compass, 
  Tv, 
  Briefcase, 
  Users, 
  ChevronRight, 
  Search, 
  ArrowLeft, 
  Bookmark, 
  Download, 
  Check, 
  CheckCircle, 
  AlertTriangle, 
  Menu, 
  Bell, 
  UserCircle, 
  Send, 
  FileText, 
  Play, 
  Plus, 
  FileSpreadsheet, 
  ExternalLink,
  Shield,
  Activity,
  Award,
  Settings,
  Share2,
  ThumbsUp,
  MessageSquare,
  Sparkles,
  RefreshCw,
  Heart
} from "lucide-react";
import { BIOSENSORS_DATA, DIY_PROJECTS_DATA, JOB_OPPORTUNITIES, FORUM_POSTS, DISCOVERY_ARTICLES } from "./data";
import { Biosensor, DIYProject, JobOpportunity, ForumPost, DiscoveryArticle } from "./types";

export default function App() {
  // Navigation & View States
  const [currentTab, setCurrentTab] = useState<"discovery" | "lab" | "careers" | "community">("lab");
  const [labSubTab, setLabSubTab] = useState<"diy" | "encyclopedia">("diy");
  const [selectedProject, setSelectedProject] = useState<DIYProject | null>(null);
  const [selectedSensor, setSelectedSensor] = useState<Biosensor | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<DiscoveryArticle | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Search and Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [diyFilter, setDiyFilter] = useState<"All Projects" | "Beginner" | "Intermediate" | "Advanced">("All Projects");
  const [sensorFilter, setSensorFilter] = useState<"All Sensors" | "Biosensors" | "Physical & Vital Sensors">("All Sensors");
  const [careerSpecialty, setCareerSpecialty] = useState<"All Specialties" | "Bioinformatics" | "Prosthetics" | "Medical Devices" | "Cell Culture">("All Specialties");
  const [careerCategory, setCareerCategory] = useState<"Internships" | "Workshops" | "Bootcamps">("Internships");

  // Interaction States
  const [savedProjects, setSavedProjects] = useState<string[]>(["diy-pulse-oximeter"]);
  const [completedProjects, setCompletedProjects] = useState<string[]>([]);
  const [bookmarkedJobs, setBookmarkedJobs] = useState<string[]>(["job-3"]);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [posts, setPosts] = useState<ForumPost[]>(FORUM_POSTS);
  const [materialsChecked, setMaterialsChecked] = useState<Record<string, Record<string, boolean>>>({
    "diy-pulse-oximeter": { "Arduino Nano / Uno": true }
  });

  // Post form states
  const [newPostText, setNewPostText] = useState("");
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Job application modal form states
  const [isApplyingJob, setIsApplyingJob] = useState<JobOpportunity | null>(null);
  const [applicationForm, setApplicationForm] = useState({
    fullName: "Jane Doe",
    email: "jane.doe@biomed.edu",
    major: "Biomedical Engineering",
    gpa: "3.85",
    statement: "I am deeply passionate about sensor design and clinical signal processing.",
    resumeAttached: true
  });

  // Interactive Simulation variables for Glucose Sensor
  const [isSimulationActive, setIsSimulationActive] = useState(false);
  const [simulationGlucose, setSimulationGlucose] = useState(5.5); // mM (Normal physiological is ~5.5 mM)
  const [simulationOxygen, setSimulationOxygen] = useState(100); // % saturation
  const [interferentInjected, setInterferentInjected] = useState(false); // Acetaminophen spike
  const [simTime, setSimTime] = useState(0);
  const [simPoints, setSimPoints] = useState<{ x: number; y: number }[]>([]);

  // Simulation loop
  useEffect(() => {
    let interval: any;
    if (isSimulationActive) {
      interval = setInterval(() => {
        setSimTime(prev => {
          const nextTime = prev + 0.5;
          setSimPoints(points => {
            // Formula for current: GOx converts Glucose.
            // Under normal parameters, current is proportional to concentration.
            // If Oxygen falls, reaction saturates earlier (lower plateau).
            // If interferents exist, we add a random high-frequency offset bias.
            const oxygenFactor = simulationOxygen / 100;
            const targetCurrent = (simulationGlucose * 2.8 * oxygenFactor) + (interferentInjected ? 8.5 : 0);
            
            // Transient response simulation (exponential rise to stable current)
            const transientCurrent = targetCurrent * (1 - Math.exp(-nextTime / 4)) + Math.sin(nextTime * 1.5) * 0.15;
            
            const newPoints = [...points, { x: nextTime, y: Math.max(0, transientCurrent) }];
            if (newPoints.length > 40) {
              newPoints.shift();
            }
            return newPoints;
          });
          return nextTime;
        });
      }, 150);
    } else {
      setSimTime(0);
      setSimPoints([]);
    }
    return () => clearInterval(interval);
  }, [isSimulationActive, simulationGlucose, simulationOxygen, interferentInjected]);

  // Utility to push local notifications
  const pushNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(null), 3000);
  };

  // Toggles
  const handleToggleSaveProject = (projectId: string) => {
    setSavedProjects(prev => {
      const isSaved = prev.includes(projectId);
      if (isSaved) {
        pushNotification("Removed module from your saved bench.");
        return prev.filter(id => id !== projectId);
      } else {
        pushNotification("Module bookmarked to your learning bench!");
        return [...prev, projectId];
      }
    });
  };

  const handleToggleBookmarkJob = (jobId: string) => {
    setBookmarkedJobs(prev => {
      const isBookmarked = prev.includes(jobId);
      if (isBookmarked) {
        pushNotification("Job bookmark removed.");
        return prev.filter(id => id !== jobId);
      } else {
        pushNotification("Opportuntity saved to Career Hub.");
        return [...prev, jobId];
      }
    });
  };

  const handleToggleMaterialCheck = (projectId: string, item: string) => {
    setMaterialsChecked(prev => {
      const projectMaterials = prev[projectId] || {};
      const updated = {
        ...prev,
        [projectId]: {
          ...projectMaterials,
          [item]: !projectMaterials[item]
        }
      };
      // Check if all are checked to notify user
      const fullProject = DIY_PROJECTS_DATA.find(p => p.id === projectId);
      if (fullProject) {
        const checkedList = Object.keys(updated[projectId]).filter(k => updated[projectId][k]);
        if (checkedList.length === fullProject.billOfMaterials.length) {
          pushNotification("All materials verified! Ready to assemble.");
        }
      }
      return updated;
    });
  };

  const handleLikePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const alreadyLiked = p.hasLiked;
        return {
          ...p,
          likes: alreadyLiked ? p.likes - 1 : p.likes + 1,
          hasLiked: !alreadyLiked
        };
      }
      return p;
    }));
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPost: ForumPost = {
      id: `post-${Date.now()}`,
      authorName: "Jane Doe",
      authorTitle: "Biomedical Student (You)",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
      timeAgo: "Just now",
      content: newPostText,
      likes: 0,
      comments: 0,
      hasLiked: false
    };

    setPosts([newPost, ...posts]);
    setNewPostText("");
    pushNotification("Discussion shared in Biomedical Community feed!");
  };

  const handleApplyJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isApplyingJob) {
      setAppliedJobs([...appliedJobs, isApplyingJob.id]);
      setIsApplyingJob(null);
      pushNotification(`Application successfully submitted to ${isApplyingJob.company}!`);
    }
  };

  const handleMarkProjectComplete = (id: string) => {
    if (!completedProjects.includes(id)) {
      setCompletedProjects([...completedProjects, id]);
      pushNotification(`Congratulations! Registered completion of ${DIY_PROJECTS_DATA.find(p => p.id === id)?.name}!`);
    }
  };

  // Filter computations
  const filteredDIYProjects = useMemo(() => {
    let list = DIY_PROJECTS_DATA;
    if (diyFilter !== "All Projects") {
      list = list.filter(p => p.difficulty === diyFilter);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.difficulty.toLowerCase().includes(q));
    }
    return list;
  }, [diyFilter, searchQuery]);

  const filteredSensors = useMemo(() => {
    let list = BIOSENSORS_DATA;
    if (sensorFilter !== "All Sensors") {
      list = list.filter(s => s.category === sensorFilter);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.principle.toLowerCase().includes(q));
    }
    return list;
  }, [sensorFilter, searchQuery]);

  const filteredJobs = useMemo(() => {
    let list = JOB_OPPORTUNITIES;
    if (careerSpecialty !== "All Specialties") {
      list = list.filter(j => j.specialty === careerSpecialty);
    }
    return list;
  }, [careerSpecialty]);

  return (
    <div id="biomed-academy-app" className="min-h-screen bg-brand-background text-brand-primary flex flex-col font-sans select-none relative">
      
      {/* Toast Notification */}
      {showNotification && (
        <div id="app-notification" className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-brand-primary text-white text-xs px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 border border-slate-800 animate-bounce">
          <Sparkles size={14} className="text-secondary-fixed text-teal-300" />
          <span>{showNotification}</span>
        </div>
      )}

      {/* HEADER BAR (Identical to Image layout) */}
      <header id="app-header" className="sticky top-0 z-40 bg-brand-surface/90 backdrop-blur-md border-b border-brand-border h-16 flex items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {/* Hamburger Menu icon triggers Drawer */}
          <button 
            id="drawer-toggle"
            onClick={() => setIsDrawerOpen(true)}
            className="p-1.5 -ml-1.5 hover:bg-neutral-800 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle Drawer Menu"
          >
            <Menu size={22} />
          </button>
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => {
            setSelectedProject(null);
            setSelectedSensor(null);
            setSelectedArticle(null);
            setCurrentTab("lab");
          }}>
            {/* Elegant science icon */}
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-brand-secondary border border-emerald-500/20">
              <Activity size={18} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-lg text-white tracking-tight">BioMed Academy</h1>
              <p className="text-[9px] text-[#10b981] uppercase tracking-widest font-semibold leading-none">Pre-Clinical & Lab Hub</p>
            </div>
          </div>
        </div>

        {/* Right Header Navigation Icons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-[#121214] border border-brand-border rounded-full text-[11px] text-slate-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Offline Simulation Vault Active</span>
          </div>

          <button className="p-1.5 hover:bg-neutral-800 rounded-lg text-slate-300 transition-colors hover:text-white cursor-pointer relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500"></span>
          </button>
          
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 pl-1.5 pr-2 py-1 hover:bg-neutral-800 border border-brand-border rounded-full cursor-pointer transition-colors"
          >
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" 
              className="w-6 h-6 rounded-full object-cover border border-[#10b981]/30" 
              alt="User Headshot"
            />
            <span className="text-xs text-slate-200 font-medium hidden sm:inline">Jane D.</span>
          </button>
        </div>
      </header>

      {/* DRAWER MENU OVERLAY (Replicating Image 4 side profile / routes) */}
      {isDrawerOpen && (
        <div id="drawer-backdrop" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity" onClick={() => setIsDrawerOpen(false)}>
          <div 
            id="drawer-container"
            className="w-72 max-w-[80vw] h-full bg-[#0c0c0e] flex flex-col justify-between shadow-2xl border-r border-[#262626] animate-slide-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer User profile info block */}
              <div className="p-6 bg-brand-surface text-white border-b border-brand-border">
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    referrerPolicy="no-referrer"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" 
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#10b981]" 
                    alt="Headshot large"
                  />
                  <div>
                    <h3 className="font-semibold text-sm">Jane Doe</h3>
                    <p className="text-[11px] text-slate-400">Class of 2026 • BioMed Eng</p>
                  </div>
                </div>

                <div className="bg-[#121214] p-3 rounded-xl border border-brand-border flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Award size={14} className="text-emerald-400" />
                    <span>BioMed Tech Status</span>
                  </div>
                  <span className="text-xs text-[#10b981] font-bold">Lvl 3</span>
                </div>
              </div>

              {/* Side Drawer Links exactly like screenshot */}
              <nav className="p-4 space-y-1.5">
                {[
                  { id: "discovery", label: "Discovery Feed", icon: Compass },
                  { id: "lab_modules", label: "Laboratory Simulations", icon: Tv },
                  { id: "careers", label: "Career Portal", icon: Briefcase },
                  { id: "community", label: "Academic Community", icon: Users },
                ].map((item) => {
                  let isCurrent = false;
                  if (item.id === "discovery" && currentTab === "discovery") isCurrent = true;
                  if (item.id === "lab_modules" && currentTab === "lab") isCurrent = true;
                  if (item.id === "careers" && currentTab === "careers") isCurrent = true;
                  if (item.id === "community" && currentTab === "community") isCurrent = true;

                  return (
                    <button
                      key={item.id}
                      id={`drawer-link-${item.id}`}
                      onClick={() => {
                        if (item.id === "lab_modules") {
                          setCurrentTab("lab");
                        } else {
                          setCurrentTab(item.id as any);
                        }
                        setSelectedProject(null);
                        setSelectedSensor(null);
                        setSelectedArticle(null);
                        setIsDrawerOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-xl text-sm transition-all text-left cursor-pointer ${
                        isCurrent 
                          ? "bg-brand-surface border border-brand-border font-bold text-white shadow-md relative overflow-hidden" 
                          : "text-slate-400 hover:bg-[#121214] hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon size={18} className={isCurrent ? "text-[#10b981]" : "text-slate-500"} />
                        <span>{item.label}</span>
                      </div>
                      {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom panel of Drawer of user preferences / settings */}
            <div className="p-4 border-t border-brand-border bg-brand-surface space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 px-2 py-1">
                <span>Completed Projects</span>
                <span className="font-semibold text-[#10b981]">{completedProjects.length} / 4</span>
              </div>
              <div className="w-full bg-[#121214] h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-[#10b981] h-1.5 rounded-full transition-all duration-500" 
                  style={{ width: `${(completedProjects.length / 4) * 100}%` }}
                ></div>
              </div>

              <button 
                onClick={() => {
                  setIsDrawerOpen(false);
                  pushNotification("Setting configurations matched to scientific standard.");
                }}
                className="w-full mt-2 flex items-center gap-2.5 p-2 rounded-xl text-xs text-slate-400 hover:bg-neutral-800 hover:text-white text-left transition-colors cursor-pointer"
              >
                <Settings size={14} />
                <span>Enclosure & Software Settings</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN LAYOUT CANVAS */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6 pb-24">
        
        {/* ============================================== */}
        {/* VIEW 1: PROJECT DIRECTORY & SPECIFIC LABORATORY */}
        {/* ============================================== */}
        
        {/* DETAILED DIY PROJECT ASSEMBLY VIEW (Image 3) */}
        {selectedProject && currentTab === "lab" && (
          <div id="diy-project-details" className="space-y-6 animate-fade-in max-w-3xl mx-auto">
            {/* Back to Modules Directory row */}
            <button 
              id="back-to-lab-grid"
              onClick={() => setSelectedProject(null)}
              className="flex items-center gap-2 text-xs md:text-sm text-slate-600 hover:text-brand-secondary transition-colors cursor-pointer font-medium mb-2"
            >
              <ArrowLeft size={16} />
              <span>Back to Laboratory Directory</span>
            </button>

            {/* Banner block containing the title and hero view */}
            <div className="bg-white rounded-xl border border-brand-border overflow-hidden shadow-xs">
              <div className="relative h-60 sm:h-72 w-full">
                <img 
                  referrerPolicy="no-referrer"
                  src={selectedProject.imageUrl} 
                  className="w-full h-full object-cover" 
                  alt={selectedProject.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                
                {/* Float indicator values */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="inline-flex items-center gap-1 bg-teal-500/90 text-[10px] text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2">
                    Biomedical Engineering 101
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight">{selectedProject.name}</h2>
                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 mt-1">{selectedProject.tagline}</p>
                </div>

                <button 
                  onClick={() => handleToggleSaveProject(selectedProject.id)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs p-2 rounded-lg text-slate-700 hover:text-brand-secondary hover:bg-white transition-colors shadow-sm"
                >
                  <Bookmark size={18} className={savedProjects.includes(selectedProject.id) ? "fill-brand-secondary text-brand-secondary" : ""} />
                </button>
              </div>

              {/* Sub parameters & details */}
              <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50 flex flex-wrap gap-4 items-center justify-between">
                <div className="flex gap-4">
                  <div className="text-xs">
                    <span className="text-slate-400 block uppercase font-semibold text-[9px] tracking-wider">PROJECT LEVEL</span>
                    <span className="font-bold text-slate-700">{selectedProject.difficulty}</span>
                  </div>
                  <div className="border-r border-slate-200"></div>
                  <div className="text-xs">
                    <span className="text-slate-400 block uppercase font-semibold text-[9px] tracking-wider">DURATION</span>
                    <span className="font-bold text-slate-800">{selectedProject.duration}</span>
                  </div>
                  <div className="border-r border-slate-200"></div>
                  <div className="text-xs">
                    <span className="text-slate-400 block uppercase font-semibold text-[9px] tracking-wider">COMPONENTS</span>
                    <span className="font-bold text-slate-800">{selectedProject.partsCount} pieces</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {completedProjects.includes(selectedProject.id) ? (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-md border border-emerald-200">
                      <CheckCircle size={14} /> Completed
                    </span>
                  ) : (
                    <button
                      onClick={() => handleMarkProjectComplete(selectedProject.id)}
                      className="bg-brand-secondary hover:bg-teal-800 text-white text-xs font-bold px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                    >
                      Certify Completion
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Split specifications & guides */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Left col: Bill of materials list */}
              <div className="md:col-span-1 space-y-6">
                <div className="bg-white rounded-lg border border-brand-border p-4 shadow-xs">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-3">
                    <FileText size={16} className="text-brand-secondary" />
                    <h3 className="font-display font-bold text-sm text-slate-800">Bill of Materials</h3>
                  </div>

                  <p className="text-[11px] text-slate-400 mb-3">Check items as you gather them from your toolkit:</p>
                  
                  <ul className="space-y-2">
                    {selectedProject.billOfMaterials.map((bom, idx) => {
                      const isChecked = materialsChecked[selectedProject.id]?.[bom.item] || false;
                      return (
                        <li 
                          key={idx} 
                          onClick={() => handleToggleMaterialCheck(selectedProject.id, bom.item)}
                          className="flex items-start justify-between gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer border border-transparent hover:border-slate-100 transition-all text-xs"
                        >
                          <div className="flex items-start gap-2 text-slate-700">
                            <span className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center transition-all ${
                              isChecked ? "bg-teal-500 text-white" : "border border-slate-300"
                            }`}>
                              {isChecked && <Check size={10} />}
                            </span>
                            <span className={isChecked ? "line-through text-slate-400" : "font-medium"}>
                              {bom.item}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-slate-400 font-semibold px-1.5 py-0.5 bg-slate-100 rounded">
                            Qty: {bom.quantity}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Simulated badge series card */}
                <div className="bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-lg border border-slate-800 p-4 shadow-sm relative overflow-hidden">
                  <div className="absolute right-[-10px] bottom-[-15px] opacity-10">
                    <Award size={90} className="stroke-[1.5]" />
                  </div>
                  
                  <span className="inline-block bg-teal-500/30 border border-teal-500 text-teal-300 text-[9px] font-bold px-2 py-0.5 rounded uppercase mb-2">
                    Digital Badge Opportunity
                  </span>
                  <h4 className="font-display font-extrabold text-sm mb-1">Med-Hardware Accredited</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed mb-3">
                    Complete all vital sensor systems to add this verifiable credential to your medical professional portfolio.
                  </p>
                  <div className="text-[10px] text-slate-400 font-mono">
                    Progress: {completedProjects.length} of 4 labs completed
                  </div>
                </div>
              </div>

              {/* Right content column: Assembly steps & troubleshooting */}
              <div className="md:col-span-2 space-y-6">

                {/* SCHEMATIC DIAGRAM WRAPPER (Interactive schematic block) */}
                <div className="bg-white rounded-lg border border-brand-border p-5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Activity size={16} className="text-brand-secondary" />
                      <h3 className="font-display font-bold text-sm text-slate-800">Schematic Circuit Layout</h3>
                    </div>
                    <span className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded">
                      Diagram: Rev 1.2
                    </span>
                  </div>

                  {/* Gorgeous responsive styled vector simulation representing technical circuit boards */}
                  <div className="border border-slate-100 rounded-lg bg-slate-950 p-4 relative overflow-hidden flex flex-col items-center">
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:12px_12px] opacity-30"></div>
                    
                    {/* SVG Graphic illustrating sensor routing */}
                    <svg className="w-full max-w-[420px] h-48 relative z-10" viewBox="0 0 400 200">
                      {/* Connection lines */}
                      <path d="M 50 100 L 120 100" stroke="#0d9488" strokeWidth="2.5" fill="none" strokeDasharray="3,3" />
                      <path d="M 120 100 L 200 100" stroke="#0284c7" strokeWidth="2" fill="none" />
                      <path d="M 200 100 L 280 100" stroke="#e0f2fe" strokeWidth="1.5" fill="none" />
                      <path d="M 280 100 L 350 100" stroke="#f43f5e" strokeWidth="2.5" fill="none" />

                      {/* Signal nodes */}
                      <circle cx="50" cy="100" r="16" fill="#134e4a" stroke="#0d9488" strokeWidth="1.5" />
                      <text x="50" y="103" textAnchor="middle" fill="#2dd4bf" fontSize="9" fontWeight="bold">EMIT</text>

                      {/* Finger simulator sensor */}
                      <rect x="110" y="70" width="30" height="60" rx="3" fill="#1e1b4b" stroke="#4338ca" strokeWidth="1.5" />
                      <text x="125" y="103" textAnchor="middle" fill="#818cf8" fontSize="8" fontWeight="bold" transform="rotate(-90 125 100)">FINGER</text>

                      {/* Photodiode collector */}
                      <circle cx="200" cy="100" r="18" fill="#0c4a6e" stroke="#0284c7" strokeWidth="1.5" />
                      <text x="200" y="103" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">SENS</text>

                      {/* Filter logic amplifier node */}
                      <path d="M 265 85 L 295 100 L 265 115 Z" fill="#0f172a" stroke="#475569" strokeWidth="2" />
                      <text x="272" y="103" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="bold">TIA</text>

                      {/* Out node */}
                      <rect x="330" y="80" width="40" height="40" rx="4" fill="#881337" stroke="#f43f5e" strokeWidth="1.5" />
                      <text x="350" y="103" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="bold">MCU</text>
                    </svg>

                    <p className="text-[10px] text-slate-400 font-mono text-center leading-relaxed mt-2 italic">
                      Note: Always verify proper optoelectronic photodiode alignment. Shield emitter pins against stray ambient light leaks.
                    </p>
                  </div>
                </div>

                {/* ASSEMBLY LIST STEPS */}
                <div className="bg-white rounded-lg border border-brand-border p-5 shadow-xs">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                    <CheckCircle size={16} className="text-brand-secondary" />
                    <h3 className="font-display font-bold text-sm text-slate-800">Step-by-Step Integration Guide</h3>
                  </div>

                  <div className="space-y-6">
                    {selectedProject.assemblySteps.map((step) => {
                      return (
                        <div key={step.stepNumber} className="flex gap-4">
                          <div className="w-6 h-6 rounded-full bg-teal-50 border border-teal-200 text-brand-secondary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {step.stepNumber}
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-semibold text-xs text-slate-800">{step.title}</h4>
                            <p className="text-[11px] leading-relaxed text-slate-500">{step.content}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* TROUBLESHOOTING BOX */}
                <div className="bg-rose-50/50 border border-rose-100 rounded-lg p-5 space-y-4">
                  <div className="flex items-center gap-2 border-b border-rose-100 pb-2 text-rose-800">
                    <AlertTriangle size={16} className="text-rose-600" />
                    <h4 className="font-display font-bold text-xs">Diagnostic Troubleshooting Sandbox</h4>
                  </div>

                  <div className="space-y-3">
                    {selectedProject.troubleshooting.map((trouble, idx) => {
                      return (
                        <div key={idx} className="space-y-1">
                          <span className="text-[10px] uppercase font-bold text-rose-700 tracking-wider font-mono">
                            ISSUE: {trouble.issue}
                          </span>
                          <p className="text-[11px] leading-relaxed text-slate-600 pl-3 border-l-2 border-rose-300">
                            {trouble.solution}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Trigger download row buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={() => pushNotification("Downloading compressed BioMed Assembly pack & STL 3D-printing enclosures...")}
                    className="flex-1 bg-brand-secondary hover:bg-teal-800 text-white font-bold p-3 rounded-lg text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Download size={14} />
                    <span>Download Source Code & STL Enclosure Files</span>
                  </button>
                  
                  <button 
                    onClick={() => {
                      // Switch subtab to encyclopedia, filter to relevant sensor, and push notification
                      setLabSubTab("encyclopedia");
                      setSelectedProject(null);
                      const related = BIOSENSORS_DATA.find(s => s.id === "pulse-oximeter-sensor");
                      if (related) {
                        setSelectedSensor(related);
                      }
                      pushNotification("Matched sensor theoretical framework located.");
                    }}
                    className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold p-3 rounded-lg text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Tv size={14} className="text-slate-500" />
                    <span>Browse Associated Theory Material</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* DETAILED BIOSENSOR THEORY VIEW (Image 1) */}
        {selectedSensor && currentTab === "lab" && (
          <div id="sensor-encyclopedia-details" className="space-y-6 animate-fade-in max-w-3xl mx-auto">
            {/* Back action */}
            <button 
              id="back-to-sensor-grid"
              onClick={() => setSelectedSensor(null)}
              className="flex items-center gap-2 text-xs md:text-sm text-slate-600 hover:text-brand-secondary transition-colors cursor-pointer font-medium mb-2"
            >
              <ArrowLeft size={16} />
              <span>Back to Encyclopedia Directory</span>
            </button>

            {/* Main sensor block header and outline card */}
            <div className="bg-white rounded-xl border border-brand-border p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 bg-teal-50 border border-teal-200 text-brand-secondary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest font-mono">
                    <span className="w-1.5 h-1.5 bg-brand-secondary rounded-full animate-ping"></span>
                    {selectedSensor.type} SENSOR
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-slate-900">{selectedSensor.name}</h2>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button 
                    onClick={() => setIsSimulationActive(true)}
                    className="bg-brand-secondary hover:bg-teal-800 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <Play size={13} fill="currentColor" />
                    <span>START SIMULATION</span>
                  </button>

                  <button 
                    onClick={() => pushNotification("Excel calibration dataset initialized. Beginning bulk download...")}
                    className="bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download size={13} />
                    <span>DOWNLOAD DATASET</span>
                  </button>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-2xl">{selectedSensor.description}</p>

              <div className="border-t border-slate-100 pt-4">
                <img 
                  referrerPolicy="no-referrer"
                  src={selectedSensor.imageUrl} 
                  className="w-full h-56 sm:h-72 object-cover rounded-lg border border-slate-100" 
                  alt={`${selectedSensor.name} physical representation`}
                />
              </div>
            </div>

            {/* Split specifications layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Left specifications column */}
              <div className="space-y-6">
                
                {/* CHEMICAL EQUATION CARD */}
                {selectedSensor.equation && (
                  <div className="bg-white rounded-lg border border-brand-border p-5 shadow-xs bg-slate-50">
                    <span className="text-[9px] uppercase font-bold text-brand-secondary tracking-wider font-mono">
                      {selectedSensor.equation.title}
                    </span>
                    <p className="text-sm sm:text-base font-display font-extrabold text-slate-800 tracking-tight italic mt-1 font-serif text-center py-2">
                      {selectedSensor.equation.text}
                    </p>
                  </div>
                )}

                {/* SPECIFICATIONS LIST (Exactly like specifications board) */}
                <div className="bg-brand-primary text-white rounded-lg p-5 shadow-md">
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
                    <FileText size={15} className="text-teal-400" />
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider">Specifications</h3>
                  </div>

                  <div className="divide-y divide-slate-800 space-y-3">
                    {selectedSensor.specifications.map((spec, idx) => {
                      return (
                        <div key={idx} className="flex justify-between text-xs pt-3 first:pt-0">
                          <span className="text-slate-400 font-semibold tracking-wider uppercase text-[10px]">{spec.label}</span>
                          <span className="font-mono text-teal-300 font-extrabold">{spec.value}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* CLINICAL APPLICATIONS SUMMARY LIST */}
                <div className="bg-white rounded-lg border border-brand-border p-5 shadow-xs">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                    <CheckCircle size={15} className="text-brand-secondary" />
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider">Clinical Applications</h3>
                  </div>

                  <ul className="space-y-3">
                    {selectedSensor.clinicalApps.map((app, idx) => {
                      return (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                          <Check className="text-emerald-500 shrink-0 mt-0.5 stroke-[3]" size={14} />
                          <span className="leading-relaxed">{app}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

              </div>

              {/* Right circuit architecture and stage descriptions column */}
              <div className="space-y-6">

                {/* PRINCIPLE OF OPERATION EXPLANATION BODY */}
                <div className="bg-white rounded-lg border border-brand-border p-5 shadow-xs">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-3">
                    <Shield size={15} className="text-brand-secondary" />
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider">Principle of Operation</h3>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    The sensor operates on an amperometric principle. The GOx enzyme contains a tightly bound redox cofactor, Flavin Adenine Dinucleotide (FAD), which acts as the initial electron acceptor.
                  </p>
                  
                  <p className="text-xs text-slate-500 leading-relaxed mt-2 p-3 bg-teal-50/40 rounded border border-teal-50 font-medium">
                    The produced H₂O₂ is then electrochemically oxidized at the working electrode at a specific potential, releasing electrons that generate a current proportional to the glucose concentration bounds.
                  </p>
                </div>

                {/* CIRCUIT STAGES BLOCK AND ACTIVE NODES */}
                <div className="bg-white rounded-lg border border-brand-border p-5 shadow-xs">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                    <Activity size={15} className="text-brand-secondary" />
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider">Circuit Architecture & Signal Path</h3>
                  </div>

                  <div className="space-y-4">
                    {selectedSensor.stages.map((stage, idx) => {
                      return (
                        <div key={idx} className="p-3 rounded-lg border border-slate-100 hover:border-brand-secondary/40 hover:bg-slate-50/60 transition-all">
                          <span className="text-[9px] uppercase font-extrabold text-brand-secondary tracking-widest font-mono block mb-1">
                            {stage.title}
                          </span>
                          <p className="text-[11px] leading-relaxed text-slate-500">{stage.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* REFERENCE MATERIALS LIST WITH HIGHLIGHT LINKS */}
                <div className="bg-white rounded-lg border border-brand-border p-5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider">Reference Materials</h3>
                    <FileSpreadsheet size={15} className="text-slate-400" />
                  </div>

                  <div className="divide-y divide-slate-100">
                    {selectedSensor.referenceMaterials.map((ref, idx) => {
                      return (
                        <a 
                          key={idx} 
                          href={ref.url}
                          onClick={(e) => {
                            e.preventDefault();
                            pushNotification(`Loading reference document: ${ref.title}`);
                          }}
                          className="flex items-center justify-between gap-3 text-xs py-3 first:pt-0 last:pb-0 group hover:bg-slate-50 px-2 rounded-lg -mx-2 transition-colors"
                        >
                          <div>
                            <span className="font-semibold text-slate-700 block group-hover:text-brand-secondary transition-colors">
                              {ref.title}
                            </span>
                            <span className="text-[10px] text-slate-400">{ref.source}</span>
                          </div>
                          <ExternalLink size={13} className="text-slate-400 group-hover:text-brand-secondary transition-colors" />
                        </a>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* GENERAL TAB DIRECTORY VIEWS */}
        {!selectedProject && !selectedSensor && (
          <div className="space-y-6">
            
            {/* ==================== TAB 1: DISCOVERY ==================== */}
            {currentTab === "discovery" && (
              <div id="discovery-view" className="space-y-6 animate-fade-in max-w-4xl mx-auto">
                <div className="space-y-2 text-center max-w-2xl mx-auto">
                  <h2 className="font-display font-extrabold text-2xl text-white tracking-tight">Clinical & Biophysical Discovery Feed</h2>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Stay calibrated with peer-reviewed advancements, continuous research overrides, and medical textbook validations.
                  </p>
                </div>

                {/* Horizontal Search option */}
                <div className="bg-brand-surface border border-brand-border rounded-2xl p-3 flex items-center shadow-md">
                  <Search size={18} className="text-slate-500 mr-2 shrink-0" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search clinical publications, genetics matrices, clinical therapeutics..." 
                    className="w-full text-xs font-medium text-white bg-transparent focus:outline-hidden"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="text-slate-400 hover:text-white text-xs font-bold px-2 pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Sub features block articles layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {DISCOVERY_ARTICLES.map((art) => {
                    return (
                      <div 
                        key={art.id} 
                        className="bg-brand-surface rounded-2xl border border-brand-border overflow-hidden flex flex-col justify-between hover:border-brand-secondary/40 transition-all shadow-lg group"
                      >
                        <div>
                          <div className="h-44 w-full overflow-hidden relative">
                            <span className="absolute top-2 left-2 bg-[#121214]/90 text-[#10b981] font-mono text-[9px] font-bold px-2 py-0.5 rounded border border-brand-border tracking-widest z-10">
                              {art.category}
                            </span>
                            <img 
                              referrerPolicy="no-referrer"
                              src={art.imageUrl} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                              alt={art.title}
                            />
                          </div>

                          <div className="p-4 space-y-2">
                            <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold font-mono">
                              <span>By {art.author}</span>
                              <span>• {art.readTime}</span>
                            </div>

                            <h3 className="font-display font-extrabold text-sm text-white leading-tight group-hover:text-brand-secondary transition-colors">
                              {art.title}
                            </h3>
                            <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">
                              {art.summary}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 border-t border-[#262626] bg-[#121214] flex justify-end">
                          <button 
                            onClick={() => {
                              setSelectedArticle(art);
                              pushNotification(`Loaded expanded clinical thesis publication.`);
                            }}
                            className="text-brand-secondary hover:text-[#5eead4] text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <span>Read More</span>
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Inline Research summary notice */}
                <div className="bg-brand-surface p-5 rounded-2xl border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-xs text-brand-secondary flex items-center gap-1.5">
                      <Sparkles size={14} />
                      Academic Journal Synchronizer
                    </h4>
                    <p className="text-[11px] text-slate-400 max-w-xl">
                      Your pre-clinical simulator profile is linked directly into PubMed databases. Complete custom lab modules to pre-calibrate matching reading paths.
                    </p>
                  </div>
                  <button 
                    onClick={() => pushNotification("Checking external databases for updated clinical references...")}
                    className="bg-[#262626] hover:bg-[#333333] border border-[#3b3b3b] text-white font-bold px-4 py-2 rounded-xl text-xs shrink-0 cursor-pointer transition-colors flex items-center gap-1.5"
                  >
                    <RefreshCw size={13} />
                    <span>Synchronize Database</span>
                  </button>
                </div>
              </div>
            )}

            {/* ==================== TAB 2: LAB / SIMULATOR ==================== */}
            {currentTab === "lab" && (
              <div id="lab-canvas" className="space-y-6 animate-fade-in">
                
                {/* Secondary Tonal Segment Sub-Tabs (DIY modules vs Sensor Encyclopedia) */}
                <div className="flex justify-center">
                  <div className="bg-brand-surface p-1 rounded-2xl flex border border-brand-border shadow-md max-w-md w-full">
                    <button 
                      onClick={() => {
                        setLabSubTab("diy");
                        setSearchQuery("");
                      }}
                      className={`flex-1 text-xs py-2.5 rounded-xl font-bold transition-all text-center cursor-pointer ${
                        labSubTab === "diy" 
                          ? "bg-[#262626] text-white shadow-md border border-[#3a3a3a]" 
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      DIY Hardware Lab
                    </button>
                    <button 
                      onClick={() => {
                        setLabSubTab("encyclopedia");
                        setSearchQuery("");
                      }}
                      className={`flex-1 text-xs py-2.5 rounded-xl font-bold transition-all text-center cursor-pointer ${
                        labSubTab === "encyclopedia" 
                          ? "bg-[#262626] text-white shadow-md border border-[#3a3a3a]" 
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Biomed Sensor Encyclopedia
                    </button>
                  </div>
                </div>

                {/* Sub-tab 1: DIY Build modules */}
                {labSubTab === "diy" && (
                  <div id="diy-grid-view" className="space-y-6">
                    {/* Header line exactly from Image 2 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h2 className="font-display font-extrabold text-xl text-white tracking-tight">Active Sensor Assemblies</h2>
                        <p className="text-xs text-slate-400">Step-by-step breadboard layouts and signal routing tutorials.</p>
                      </div>

                      {/* Filter slider */}
                      <div className="flex flex-wrap gap-1.5 bg-brand-surface border border-brand-border p-1.5 rounded-2xl shrink-0">
                        {["All Projects", "Beginner", "Intermediate", "Advanced"].map((level) => {
                          const isActive = diyFilter === level;
                          return (
                            <button
                              key={level}
                              onClick={() => setDiyFilter(level as any)}
                              className={`text-[10px] md:text-xs px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                                isActive 
                                  ? "bg-emerald-500/10 text-[#10b981] border border-emerald-500/20" 
                                  : "text-slate-400 hover:text-white"
                              }`}
                            >
                              {level === "All Projects" ? "All Projects" : level}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Integrated Search Box */}
                    <div className="bg-brand-surface border border-brand-border rounded-2xl p-3 flex items-center shadow-md">
                      <Search size={18} className="text-slate-500 mr-2 shrink-0" />
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search DIY modules (e.g. ECG, Pulse Oximeter, O2...)" 
                        className="w-full text-xs font-medium text-white bg-transparent focus:outline-hidden"
                      />
                    </div>

                    {/* Active Featured Card: ECG (Exactly like featured spot on Image 2) */}
                    {diyFilter === "All Projects" && (
                      <div id="featured-diy-spotlight" className="bg-brand-surface rounded-2xl border border-brand-border overflow-hidden shadow-lg hover:border-brand-secondary/40 transition-all">
                        <div className="grid grid-cols-1 md:grid-cols-12">
                          <div className="md:col-span-5 h-56 md:h-72 relative">
                            <img 
                              referrerPolicy="no-referrer"
                              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80" 
                              className="w-full h-full object-cover" 
                              alt="DIY ECG oscilloscope block"
                            />
                            <div className="absolute top-2 left-2 bg-emerald-500 text-[9px] text-white font-extrabold px-2 py-0.5 rounded tracking-widest uppercase">
                              Advanced
                            </div>
                            <div className="absolute top-2 right-2 bg-yellow-500 text-[9px] text-slate-950 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
                              ★ Editor's Choice
                            </div>
                          </div>

                          <div className="md:col-span-7 p-6 flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                              <h3 className="font-display font-extrabold text-lg text-white leading-snug">
                                Precision DIY Electrocardiogram (ECG)
                              </h3>
                              <p className="text-xs leading-relaxed text-slate-400">
                                Master signal processing and clinical-grade amplification by building a portable 3-lead ECG monitor from scratch using low-noise instrumentation amplifiers.
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-6 text-[11px] font-mono text-slate-400 font-semibold">
                              <span className="flex items-center gap-1">
                                <Activity size={13} className="text-[#10b981]" />
                                12+ Hours Expected
                              </span>
                              <span className="flex items-center gap-1">
                                <FileText size={13} className="text-slate-500" />
                                14 Assembly Components
                              </span>
                            </div>

                            <div className="pt-2">
                              <button 
                                onClick={() => {
                                  // Locate the ECG object and launch
                                  const ecgObj = DIY_PROJECTS_DATA.find(p => p.id === "diy-ecg");
                                  if (ecgObj) setSelectedProject(ecgObj);
                                }}
                                className="w-full sm:w-auto bg-[#10b981] hover:bg-emerald-600 text-black font-bold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
                              >
                                <span>Start Building</span>
                                <ChevronRight size={14} className="stroke-[2.5]" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Standard Available Modules grid (matches layout from image) */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center pb-2 border-b border-brand-border">
                        <span className="text-xs font-bold text-slate-300 tracking-tight uppercase">Available Modules</span>
                        <span className="text-[10px] text-slate-500 font-mono">Found {filteredDIYProjects.length} items</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {filteredDIYProjects.map((project) => {
                          const isSaved = savedProjects.includes(project.id);
                          return (
                            <div 
                              key={project.id} 
                              className="bg-brand-surface rounded-2xl border border-brand-border overflow-hidden flex flex-col justify-between shadow-md hover:border-brand-secondary/40 transition-all group"
                            >
                              <div>
                                <div className="h-40 w-full relative overflow-hidden">
                                  <span className={`absolute top-2 left-2 text-[9px] font-mono text-white font-bold px-2 py-0.5 rounded tracking-wider uppercase z-10 ${
                                    project.difficulty === "Beginner" 
                                      ? "bg-teal-600" 
                                      : project.difficulty === "Intermediate" 
                                        ? "bg-[#0284c7]" 
                                        : "bg-purple-600"
                                  }`}>
                                    {project.difficulty}
                                  </span>
                                  <img 
                                    referrerPolicy="no-referrer"
                                    src={project.imageUrl} 
                                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
                                    alt={project.name}
                                  />
                                  <button 
                                    onClick={() => handleToggleSaveProject(project.id)}
                                    className="absolute bottom-2 right-2 bg-slate-950/80 p-1.5 rounded-lg text-white hover:text-teal-400 transition-colors z-10 border border-[#3a3a3a]"
                                  >
                                    <Bookmark size={14} className={isSaved ? "fill-[#10b981] text-[#10b981] font-bold" : ""} />
                                  </button>
                                </div>

                                <div className="p-4 space-y-1">
                                  <h4 className="font-display font-extrabold text-sm text-white leading-snug group-hover:text-brand-secondary transition-all">
                                    {project.name}
                                  </h4>
                                  <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                                    {project.tagline}
                                  </p>
                                </div>
                              </div>

                              <div className="p-4 border-t border-[#262626] bg-[#121214] flex items-center justify-between">
                                <span className="font-mono text-[10px] text-slate-500 font-semibold">{project.duration}</span>
                                <button
                                  onClick={() => setSelectedProject(project)}
                                  className="text-brand-secondary hover:text-[#5eead4] text-xs font-bold flex items-center gap-0.5 cursor-pointer transition-colors"
                                >
                                  <span>View Guide</span>
                                  <ChevronRight size={12} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Locked Complete badge series promotion block banner inside Image 2 bottom */}
                    <div className="bg-brand-surface rounded-2xl p-5 border border-brand-border relative overflow-hidden shadow-lg">
                      <div className="absolute right-0 bottom-[-20px] opacity-5">
                        <Award size={100} className="text-white" />
                      </div>
                      
                      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <h4 className="font-display font-extrabold text-sm uppercase tracking-wide text-brand-secondary">
                            Complete the Lab Series
                          </h4>
                          <p className="text-[11px] text-slate-400 max-w-xl leading-relaxed">
                            Finish all basic biomechanical and physical sensor projects (Thermistor, ECG, Pulse Oximeter, Bio-Impedance) to gain your certified, shareable Biomedical Technician Badge!
                          </p>
                        </div>
                        
                        <div className="shrink-0 flex items-center gap-2">
                          <span className="font-mono text-xs text-brand-secondary font-bold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl">
                            {completedProjects.length} / 4 Done
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Community Active stats strip */}
                    <div className="bg-brand-surface border border-brand-border p-4 rounded-2xl flex items-center justify-between gap-3 shadow-md">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-brand-secondary shrink-0">
                          <Users size={16} />
                        </div>
                        <div>
                          <h4 className="font-display font-extrabold text-xs text-white">2.4k Builders Online</h4>
                          <p className="text-[10px] text-slate-400">Collaborating on sensor assemblies this week.</p>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => setCurrentTab("community")}
                        className="bg-brand-secondary hover:bg-emerald-600 text-black font-extrabold text-[11px] px-3 py-1.5 rounded-lg shrink-0 cursor-pointer transition-colors"
                      >
                        Participate
                      </button>
                    </div>

                  </div>
                )}

                {/* Sub-tab 2: Sensor Theory Encyclopedia (Image 7) */}
                {labSubTab === "encyclopedia" && (
                  <div id="sensor-library-view" className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h2 className="font-display font-extrabold text-xl text-white tracking-tight">Sensor Encyclopedia & Taxonomy</h2>
                        <p className="text-xs text-slate-400">Dense anatomical breakdowns, equations, and specs mapping.</p>
                      </div>

                      {/* Encyclopedia selection filter */}
                      <div className="flex bg-brand-surface border border-brand-border p-1.5 rounded-2xl shrink-0">
                        {["All Sensors", "Biosensors", "Physical & Vital Sensors"].map((cat) => {
                          const isActive = sensorFilter === cat;
                          return (
                            <button
                              key={cat}
                              onClick={() => setSensorFilter(cat as any)}
                              className={`text-[10px] md:text-xs px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer select-none ${
                                isActive 
                                  ? "bg-[#262626] text-white border border-[#3b3b3b]" 
                                  : "text-slate-400 hover:text-white"
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Integrated Search Box */}
                    <div className="bg-brand-surface border border-brand-border rounded-2xl p-3 flex items-center shadow-md">
                      <Search size={18} className="text-slate-500 mr-2 shrink-0" />
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search sensors by name, specific principle, or analyte tags (e.g. Glucose, Amperometric, Refractive...)" 
                        className="w-full text-xs font-medium text-white bg-transparent focus:outline-hidden"
                      />
                    </div>

                    {/* Section blocks mapping exactly the categorization parameters in screenshot 7 */}
                    {["Biosensors", "Physical & Vital Sensors"].map((category) => {
                      // Filter list matching active search / sub categorization click
                      const matchedItems = filteredSensors.filter(s => s.category === category);
                      if (matchedItems.length === 0) return null;

                      return (
                        <div key={category} className="space-y-3 pt-3 first:pt-0">
                          <div className="flex items-center justify-between pb-2 border-b border-brand-border">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-brand-secondary"></span>
                              <h3 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">{category}</h3>
                            </div>
                            <span className="font-mono text-[10px] font-bold text-slate-400 bg-neutral-900 border border-[#262626] px-2 py-0.5 rounded-md">
                              {matchedItems.length} Entries
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {matchedItems.map((sensor) => {
                              return (
                                <div 
                                  key={sensor.id} 
                                  className="bg-brand-surface rounded-2xl border border-brand-border overflow-hidden shadow-md hover:border-brand-secondary/45 transition-all flex flex-col justify-between group"
                                >
                                  <div>
                                    <div className="h-44 w-full relative overflow-hidden">
                                      <span className="absolute top-2 right-2 bg-[#121214]/90 text-[#10b981] text-[8px] font-bold tracking-widest font-mono px-2 py-0.5 rounded border border-brand-border">
                                        {sensor.type}
                                      </span>
                                      <img 
                                        referrerPolicy="no-referrer"
                                        src={sensor.imageUrl} 
                                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
                                        alt={sensor.name}
                                      />
                                    </div>

                                    <div className="p-4 space-y-1.5">
                                      <h4 className="font-display font-extrabold text-sm text-white leading-snug group-hover:text-brand-secondary transition-colors">
                                        {sensor.name}
                                      </h4>
                                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                                        {sensor.summary}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="p-4 border-t border-[#262626] bg-[#121214] flex items-center justify-between text-xs">
                                    <span className="font-mono text-[10px] text-brand-secondary bg-[#10b981]/10 px-2 py-0.5 rounded border border-[#10b981]/25">
                                      Principle: {sensor.principle}
                                    </span>
                                    <button 
                                      onClick={() => {
                                        setSelectedSensor(sensor);
                                        pushNotification(`Loaded clinical framework study analysis.`);
                                      }}
                                      className="text-slate-300 hover:text-[#5eead4] font-bold text-xs flex items-center gap-0.5 cursor-pointer transition-colors"
                                    >
                                      <span>Analyze</span>
                                      <ChevronRight size={13} />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}

                  </div>
                )}

              </div>
            )}

            {/* ==================== TAB 3: CAREER HUB ==================== */}
            {currentTab === "careers" && (
              <div id="careers-view" className="space-y-6 animate-fade-in max-w-4xl mx-auto">
                <div className="space-y-2 text-center max-w-2xl mx-auto">
                  <h2 className="font-display font-extrabold text-2xl text-white tracking-tight">Biomedical Career Hub</h2>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Launch your professional journey in biomedical sciences with curated opportunities, internships, and university fellowships.
                  </p>
                </div>

                {/* Filter segments & specialty picker row (exactly matches category tags in Image 9) */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-brand-border pb-3">
                  <div className="flex flex-wrap gap-1.5 bg-brand-surface border border-brand-border p-1.5 rounded-2xl w-full md:w-auto">
                    {["All Specialties", "Bioinformatics", "Prosthetics", "Cell Culture"].map((spec) => {
                      const isActive = careerSpecialty === spec;
                      return (
                        <button
                          key={spec}
                          onClick={() => setCareerSpecialty(spec as any)}
                          className={`flex-1 md:flex-none text-[10px] md:text-xs px-3 py-1.5 rounded-xl font-bold transition-all text-center cursor-pointer ${
                            isActive 
                              ? "bg-[#262626] border border-[#3b3b3b] text-white shadow-md" 
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {spec === "All Specialties" ? "All Specialties" : spec}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex gap-4 text-xs font-bold text-slate-400">
                    {["Internships", "Workshops", "Bootcamps"].map((cat) => {
                      const isActive = careerCategory === cat;
                      return (
                        <button
                          key={cat}
                          onClick={() => setCareerCategory(cat as any)}
                          className={`hover:text-white transition-colors cursor-pointer select-none border-b-2 py-1 ${
                            isActive ? "border-[#10b981] text-[#10b981]" : "border-transparent text-slate-400"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Job postings items list (Replicating Image 9 grid layout) */}
                <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                  {filteredJobs.map((job) => {
                    const isBookmarked = bookmarkedJobs.includes(job.id);
                    const isApplied = appliedJobs.includes(job.id);

                    return (
                      <div 
                        key={job.id} 
                        className="bg-brand-surface border border-brand-border rounded-2xl p-5 hover:border-[#10b981]/30 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-lg relative"
                      >
                        <div className="flex gap-4">
                          <div className={`w-12 h-12 rounded-xl bg-[#121214] shrink-0 border border-brand-border flex items-center justify-center`}>
                            {job.id === "job-1" ? (
                              <FileText className="text-teal-400" size={20} />
                            ) : job.id === "job-2" ? (
                              <Activity className="text-blue-400" size={20} />
                            ) : job.id === "job-3" ? (
                              <Users className="text-indigo-400" size={20} />
                            ) : (
                              <Compass className="text-emerald-400" size={20} />
                            )}
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-display font-extrabold text-sm text-white tracking-tight leading-snug">
                                {job.title}
                              </h3>
                              {job.isNew && (
                                <span className="bg-emerald-500 text-[8px] text-slate-950 font-black px-1.5 py-0.5 rounded uppercase font-mono tracking-wider">
                                  New
                                </span>
                              )}
                            </div>

                            <p className="text-[11px] text-brand-secondary font-medium">
                              {job.company}
                            </p>

                            <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-450 font-mono">
                              <span>📍 {job.location}</span>
                              <span>•</span>
                              <span>⏱ {job.type}</span>
                              <span>•</span>
                              <span className="font-bold text-[#10b981] uppercase text-[9px] tracking-wider">
                                {job.specialty}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start shrink-0 border-t sm:border-0 border-brand-border pt-3 sm:pt-0">
                          <button 
                            onClick={() => handleToggleBookmarkJob(job.id)}
                            className="p-2 border border-brand-border rounded-xl hover:border-neutral-700 hover:bg-neutral-800 text-slate-400 hover:text-white transition-colors"
                          >
                            <Bookmark size={16} className={isBookmarked ? "fill-[#10b981] text-[#10b981]" : ""} />
                          </button>

                          {isApplied ? (
                            <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-4 py-2 rounded-xl border border-emerald-500/20 inline-flex items-center gap-1">
                              <Check size={14} className="stroke-[3]" /> Applied
                            </span>
                          ) : (
                            <button 
                              onClick={() => setIsApplyingJob(job)}
                              className="bg-[#10b981] hover:bg-emerald-600 text-black font-extrabold px-5 py-2 rounded-xl text-xs transition-colors cursor-pointer shadow-md"
                            >
                              Apply Now
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom careers statistics cards matching image 9 */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  <div className="bg-white rounded-xl border border-brand-border p-4 shadow-2xs">
                    <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider block">Active Listings</span>
                    <h3 className="font-display font-black text-2xl text-[#10b981] mt-1">248+</h3>
                  </div>
                  <div className="bg-brand-surface rounded-2xl border border-brand-border p-4 shadow-md">
                    <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider block">Successful Placements</span>
                    <h3 className="font-display font-black text-2xl text-white mt-1">1.2k</h3>
                  </div>
                  <div className="bg-brand-surface rounded-2xl border border-brand-border p-4 shadow-md">
                    <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider block">Avg. Response Time</span>
                    <h3 className="font-display font-black text-2xl text-white mt-1">3 Days</h3>
                  </div>
                </div>

              </div>
            )}

            {/* ==================== TAB 4: COMMUNITY ==================== */}
            {currentTab === "community" && (
              <div id="community-view" className="space-y-6 animate-fade-in max-w-2xl mx-auto">
                
                {/* START DISCUSSION BOX */}
                <form onSubmit={handleCreatePost} className="bg-brand-surface rounded-2xl border border-brand-border p-4 shadow-lg space-y-4">
                  <div className="flex gap-3">
                    <img 
                      referrerPolicy="no-referrer"
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" 
                      className="w-10 h-10 rounded-full object-cover border border-brand-border mt-1 shrink-0" 
                      alt="Headshot post author"
                    />
                    <div className="flex-1">
                      <textarea
                        value={newPostText}
                        onChange={(e) => setNewPostText(e.target.value)}
                        placeholder="Start a Discussion... What's on your scientific mind?"
                        rows={3}
                        className="w-full text-xs font-medium text-white bg-transparent pr-2 resize-none outline-hidden focus:ring-0"
                      />
                    </div>
                  </div>

                  <div className="border-t border-[#262626] pt-3 flex justify-between items-center">
                    {/* Fake attachment helper triggers */}
                    <div className="flex items-center gap-3">
                      <button 
                        type="button" 
                        onClick={() => pushNotification("Attaching diagnostic images is enabled on active discussion lines.")}
                        className="p-1.5 hover:bg-neutral-800 rounded-xl text-slate-500 hover:text-white transition-colors cursor-pointer"
                        title="Add image"
                      >
                        <Compass size={16} />
                      </button>
                      <button 
                        type="button" 
                        onClick={() => pushNotification("Excel spreadsheet and data tables are automatically indexed.")}
                        className="p-1.5 hover:bg-neutral-800 rounded-xl text-slate-500 hover:text-white transition-colors cursor-pointer"
                        title="Add spreadsheet data"
                      >
                        <FileSpreadsheet size={16} />
                      </button>
                    </div>

                    <button 
                      type="submit" 
                      disabled={!newPostText.trim()}
                      className="bg-[#10b981] disabled:bg-neutral-800 disabled:text-slate-600 text-black font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-colors shadow-md"
                    >
                      <Send size={11} />
                      <span>Post Discussion</span>
                    </button>
                  </div>
                </form>

                {/* POST FEEDS COLUMN LIST */}
                <div className="space-y-4">
                  {posts.map((post) => {
                    return (
                      <div key={post.id} className="bg-brand-surface rounded-2xl border border-brand-border p-5 shadow-lg space-y-4">
                        
                        {/* Header author info */}
                        <div className="flex items-center justify-between">
                          <div className="flex gap-3">
                            <img 
                              referrerPolicy="no-referrer"
                              src={post.avatarUrl} 
                              className="w-10 h-10 rounded-full object-cover border border-brand-border shrink-0" 
                              alt={post.authorName}
                            />
                            <div>
                              <h4 className="font-display font-extrabold text-xs text-white leading-snug">
                                {post.authorName}
                              </h4>
                              <p className="text-[10px] text-slate-500 font-medium">
                                {post.authorTitle} • {post.timeAgo}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Text Content */}
                        <p className="text-xs text-slate-300 leading-relaxed max-w-xl whitespace-pre-wrap">
                          {post.content}
                        </p>

                        {/* Render spreadsheet attachments strictly like image 5 */}
                        {post.attachments && (
                          <div className="bg-[#121214] border border-[#262626] rounded-xl p-3.5 flex items-center justify-between max-w-sm hover:border-[#10b981]/30 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 shrink-0">
                                <FileSpreadsheet size={20} />
                              </div>
                              <div>
                                <span className="font-mono text-xs font-bold block text-white">
                                  {post.attachments.name}
                                </span>
                                <span className="text-[10px] text-slate-500">
                                  {post.attachments.size} • {post.attachments.type}
                                </span>
                              </div>
                            </div>
                            
                            <button 
                              onClick={() => pushNotification("Excel spreadsheet dataset opened. Downloading stream binary...")}
                              className="text-brand-secondary hover:text-[#5eead4] p-1.5 hover:bg-neutral-850 rounded-lg transition-colors cursor-pointer"
                            >
                              <Download size={15} />
                            </button>
                          </div>
                        )}

                        {/* Render discussion taxonomy tags */}
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {post.tags.map((tag, idx) => (
                              <span key={idx} className="bg-neutral-900 border border-brand-border text-[9px] text-slate-400 font-mono tracking-wider font-bold px-2 py-0.5 rounded">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Bottom action indicators exactly matching likes and comments bar */}
                        <div className="border-t border-[#262626] pt-3 flex items-center justify-between text-xs text-slate-400 font-medium">
                          <button 
                            onClick={() => handleLikePost(post.id)}
                            className={`flex items-center gap-1.5 hover:text-rose-400 transition-colors p-1.5 rounded-lg hover:bg-neutral-800 cursor-pointer ${
                              post.hasLiked ? "text-rose-400" : ""
                            }`}
                          >
                            <ThumbsUp size={15} className={post.hasLiked ? "fill-rose-500 stroke-rose-500" : ""} />
                            <span>{post.likes}</span>
                          </button>

                          <button 
                            onClick={() => pushNotification("Expanding thread responses. Sub comments loading...")}
                            className="flex items-center gap-1.5 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-neutral-800 cursor-pointer"
                          >
                            <MessageSquare size={15} />
                            <span>{post.comments} comments</span>
                          </button>

                          <button 
                            onClick={() => pushNotification("Discussion links copied to clipboard!")}
                            className="flex items-center gap-1.5 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-neutral-800 cursor-pointer"
                          >
                            <Share2 size={15} />
                            <span>Share</span>
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            )}

          </div>
        )}

      </main>

      {/* ======================================================= */}
      {/* OVERLAY MODAL: REALTIME INTERACTIVE SENSORY SIMULATION */}
      {/* ======================================================= */}
      {isSimulationActive && selectedSensor && (
        <div id="simulation-modal-overlay" className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div 
            id="simulation-canvas-card"
            className="w-full max-w-2xl bg-[#131215] rounded-2xl shadow-2xl border border-brand-border flex flex-col max-h-[90vh] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-brand-surface p-4 text-white flex items-center justify-between border-b border-brand-border">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <h3 className="font-display font-extrabold text-sm tracking-tight text-white">
                  Simulator Module: {selectedSensor.name}
                </h3>
              </div>
              
              <button 
                onClick={() => setIsSimulationActive(false)}
                className="text-slate-450 hover:text-white font-extrabold text-xs bg-[#262626] hover:bg-[#3a3a3a] border border-[#3a3a3a] px-3 py-1.5 rounded-xl transition-all cursor-pointer"
              >
                Close Simulator
              </button>
            </div>

            {/* Interactive sliders & signal charts */}
            <div className="p-5 overflow-y-auto space-y-6 flex-1 bg-[#131215]">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Simulated controls strip */}
                <div className="bg-brand-surface p-4 rounded-xl border border-brand-border space-y-4 shadow-md">
                  <h4 className="font-display font-bold text-xs text-slate-300 uppercase tracking-wider mb-2 border-b border-[#262626] pb-1.5">
                    Reaction Input Values
                  </h4>

                  {/* Slider 1: Glucose concentration bounds */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-medium font-bold">Glucose Concentration:</span>
                      <span className="font-mono font-black text-brand-secondary">{simulationGlucose.toFixed(1)} mM</span>
                    </div>
                    <input 
                      type="range" 
                      min="1.0" 
                      max="20.0" 
                      step="0.5"
                      value={simulationGlucose}
                      onChange={(e) => {
                        setSimulationGlucose(parseFloat(e.target.value));
                        setSimTime(0);
                        setSimPoints([]);
                      }}
                      className="w-full select-none cursor-pointer accent-brand-secondary h-1 bg-[#262626] rounded-lg appearance-none"
                    />
                    <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                      <span>1.0 mM (Hypo)</span>
                      <span>5.5 mM (Normal)</span>
                      <span>20.0 mM (Hyper)</span>
                    </div>
                  </div>

                  {/* Slider 2: Oxygen parameters */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-medium">Fluid Dissolved Oxygen (O2):</span>
                      <span className="font-mono font-bold text-[#10b981]">{simulationOxygen}% Sat</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="150" 
                      value={simulationOxygen}
                      onChange={(e) => {
                        setSimulationOxygen(parseInt(e.target.value));
                        setSimTime(0);
                        setSimPoints([]);
                      }}
                      className="w-full select-none cursor-pointer accent-[#10b981] h-1 bg-[#262626] rounded-lg appearance-none"
                    />
                  </div>

                  {/* Interferent Toggle */}
                  <div className="pt-2 border-t border-[#262626] flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <span className="text-white font-semibold block">Inject Interferent</span>
                      <span className="text-[10px] text-slate-400 block max-w-[150px]">Inject Acetaminophen into client sample fluid.</span>
                    </div>
                    
                    <button 
                      type="button"
                      onClick={() => {
                        setInterferentInjected(!interferentInjected);
                        pushNotification(interferentInjected ? "Interferent purged." : "Acetaminophen injected! Noise offsets calculated.");
                      }}
                      className={`text-[10px] uppercase font-bold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                        interferentInjected 
                          ? "bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-md" 
                          : "bg-[#262626] text-slate-300 border-[#3a3a3a] hover:bg-[#323232]"
                      }`}
                    >
                      {interferentInjected ? "Injected (Active)" : "Off"}
                    </button>
                  </div>

                </div>

                {/* Simulated math parameters box */}
                <div className="bg-[#121214] text-white rounded-xl p-4 border border-brand-border font-mono text-[11px] space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[#10b981] uppercase tracking-widest font-bold text-[9px] block">
                      Enzymatic Calculations (Cottrell Equation)
                    </span>
                    <p className="text-slate-500 leading-relaxed text-[10px] italic">
                      Amperometric Current (I₀) steady state is proportional to absolute bulk concentration C₀.
                    </p>
                  </div>

                  <div className="bg-brand-surface border border-[#262626] p-2.5 rounded-xl text-slate-300 space-y-1 leading-relaxed">
                    <div>Glucose Conc (C₀) = {simulationGlucose} mM</div>
                    <div>Oxygen Parameter = {(simulationOxygen/100).toFixed(2)}</div>
                    <div>Common Noise Error = {interferentInjected ? "+8.5 μA (Constant Bias)" : "0.0 μA"}</div>
                    <div className="border-t border-[#262626] pt-1.5 mt-1.5 font-bold text-brand-secondary">
                      Calculated I₀ ≈ {((simulationGlucose * 2.8 * (simulationOxygen / 100)) + (interferentInjected ? 8.5 : 0)).toFixed(2)} μA &nbsp;&nbsp;&nbsp;(±0.15)
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-500 py-1 border-t border-[#262626]">
                    Calculations derived from medical bio-engineering reference books.
                  </div>
                </div>

              </div>

              {/* REAL-TIME SCIENTIFIC PLOTTING GRAPH SCREEN */}
              <div className="bg-brand-surface rounded-2xl p-4 border border-brand-border shadow-lg">
                <div className="flex justify-between items-center pb-2 border-b border-[#262626] text-xs text-slate-400 mb-3 font-mono">
                  <span>Sensor current output map (I vs t)</span>
                  <span className="text-[#10b981]">Steady State Target Achieved</span>
                </div>

                <div className="h-52 w-full bg-[#121214] rounded-xl border border-[#262626] relative flex items-center justify-center overflow-hidden">
                  {/* Grid lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)] bg-[size:16px_16px] opacity-40"></div>
                  
                  {simPoints.length === 0 ? (
                    <div className="text-xs text-slate-500 text-center space-y-1 z-10">
                      <p>Sensor electrode quiescent.</p>
                      <p className="text-[10px] text-slate-600">Simulate parameters overlay above to record electrochemical data.</p>
                    </div>
                  ) : (
                    <svg className="w-full h-full absolute inset-0 z-10" viewBox="0 0 500 200" preserveAspectRatio="none">
                      <path 
                        d={`M ${simPoints.map((p, idx) => {
                          const xRatio = (idx / (simPoints.length - 1)) * 500 || 0;
                          const maxTarget = (simulationGlucose * 2.8 * (simulationOxygen / 100)) + (interferentInjected ? 8.5 : 0);
                          const yValue = p.y;
                          // map current to 0-200. Let max range be 100.
                          const yPixel = 180 - (yValue / 70) * 160;
                          return `${xRatio} ${yPixel}`;
                        }).join(" L ")}`}
                        stroke="#10b981"
                        strokeWidth="2"
                        fill="none"
                        className="animate-pulse"
                      />
                    </svg>
                  )}
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-2">
                  <span>Time frame (seconds)</span>
                  <span>Electrochemical voltage scale: 0.65V vs Ag/AgCl Ref</span>
                </div>
              </div>

            </div>

            {/* Modal actions */}
            <div className="p-4 bg-[#121214] border-t border-[#262626] flex justify-between items-center">
              <span className="text-[11px] text-slate-500 font-mono">
                Model: Amperometer V2.8
              </span>

              <button 
                onClick={() => {
                  setSimPoints([]);
                  setSimTime(0);
                  pushNotification("Sensor trace output reset.");
                }}
                className="bg-[#262626] hover:bg-[#323232] text-white border border-[#3b3b3b] text-xs font-bold px-4 py-2 rounded-xl cursor-pointer transition-colors"
              >
                Reset Wave Trace
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* OVERLAY MODAL: CAREER APPLICATION DOCUMENTATION CHECKLIST */}
      {/* ======================================================== */}
      {isApplyingJob && (
        <div id="job-application-modal" className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={handleApplyJobSubmit}
            className="w-full max-w-md bg-[#131215] rounded-2xl shadow-2xl border border-brand-border flex flex-col justify-between max-h-[95vh] overflow-hidden animate-fade-in"
          >
            {/* Header */}
            <div className="p-4 bg-brand-surface text-white flex items-center justify-between border-b border-brand-border">
              <div>
                <h3 className="font-display font-extrabold text-sm leading-snug">Submit Academic Application</h3>
                <p className="text-[10px] text-slate-400">{isApplyingJob.title} at {isApplyingJob.company}</p>
              </div>
              <button 
                type="button" 
                onClick={() => setIsApplyingJob(null)}
                className="text-slate-400 hover:text-white font-extrabold text-xs bg-[#262626] border border-[#3b3b3b] px-3 py-1 bg-opacity-50 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {/* Application fields */}
            <div className="p-5 space-y-4 overflow-y-auto text-xs bg-[#131215]">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Candidate Full Name</label>
                <input 
                  type="text" 
                  value={applicationForm.fullName}
                  onChange={(e) => setApplicationForm({...applicationForm, fullName: e.target.value})}
                  className="w-full px-3 py-2 bg-brand-surface border border-brand-border focus:border-[#10b981] rounded-xl focus:ring-0 outline-hidden font-medium text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Contact Email</label>
                <input 
                  type="email" 
                  value={applicationForm.email}
                  onChange={(e) => setApplicationForm({...applicationForm, email: e.target.value})}
                  className="w-full px-3 py-2 bg-brand-surface border border-brand-border focus:border-[#10b981] rounded-xl focus:ring-0 outline-hidden font-medium text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Academic Major</label>
                  <input 
                    type="text" 
                    value={applicationForm.major}
                    onChange={(e) => setApplicationForm({...applicationForm, major: e.target.value})}
                    className="w-full px-3 py-2 bg-brand-surface border border-brand-border focus:border-[#10b981] rounded-xl focus:ring-0 outline-hidden font-medium text-white"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">University GPA</label>
                  <input 
                    type="text" 
                    value={applicationForm.gpa}
                    onChange={(e) => setApplicationForm({...applicationForm, gpa: e.target.value})}
                    className="w-full px-3 py-2 bg-brand-surface border border-brand-border focus:border-[#10b981] rounded-xl focus:ring-0 outline-hidden font-medium text-white"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Statement of Clinical Intent</label>
                <textarea
                  value={applicationForm.statement}
                  onChange={(e) => setApplicationForm({...applicationForm, statement: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 bg-brand-surface border border-brand-border focus:border-[#10b981] rounded-xl focus:ring-0 outline-hidden font-medium text-white resize-none"
                  required
                />
              </div>

              {/* Automatic credential linking block matching user achievements */}
              <div className="p-3 rounded-xl border border-[#10b981]/25 bg-[#10b981]/10 space-y-1">
                <div className="flex items-center gap-1.5 text-[#10b981] font-bold text-[10px]">
                  <Award size={14} className="text-amber-400" />
                  <span>Interactive Transcript Credentials Linked</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Your certified completion badges ({completedProjects.length} completed) are actively compiled into your digital application.
                </p>
              </div>

              {/* Uploaded resume simulated check */}
              <div className="flex items-center justify-between p-2.5 rounded-xl border border-brand-border bg-brand-surface">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-slate-500" />
                  <span className="font-semibold text-[11px] text-white">BioMed_Academy_Jane_Doe_Resume.pdf</span>
                </div>
                <CheckCircle size={15} className="text-[#10b981] font-bold" />
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-[#121214] border-t border-brand-border flex justify-end">
              <button 
                type="submit"
                className="bg-[#10b981] hover:bg-emerald-600 text-black font-extrabold px-6 py-2 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Submit Clinical Application
              </button>
            </div>
          </form>
        </div>
      )}

      {/* EXPANDED RESEARCH ARTICLE MODAL OVERLAY */}
      {selectedArticle && (
        <div id="article-modal-overlay" className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setSelectedArticle(null)}>
          <div 
            id="article-detail-canvas"
            className="w-full max-w-xl bg-[#131215] rounded-2xl shadow-2xl border border-brand-border overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-brand-surface p-4 text-white flex items-center justify-between border-b border-brand-border">
              <span className="font-mono text-[9px] font-bold tracking-widest text-[#10b981]">CLINICAL THESIS</span>
              <button onClick={() => setSelectedArticle(null)} className="text-slate-400 hover:text-white font-extrabold text-xs bg-[#262626] border border-[#3b3b3b] px-3 py-1.5 rounded-xl cursor-pointer">
                Close
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 bg-[#131215]">
              <img 
                referrerPolicy="no-referrer"
                src={selectedArticle.imageUrl} 
                className="w-full h-48 object-cover rounded-xl border border-brand-border" 
                alt="Thesis hero"
              />

              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#10b981] font-mono block">Category: {selectedArticle.category}</span>
                <h3 className="font-display font-extrabold text-base text-white leading-snug">{selectedArticle.title}</h3>
                <span className="text-[10px] text-slate-500 block font-semibold">Written by {selectedArticle.author} • {selectedArticle.readTime}</span>
              </div>

              <div className="border-t border-[#262626] pt-3 space-y-3 text-xs text-slate-400 leading-relaxed">
                <p>
                  This research publication explores cellular pathway manipulation using integrated biosensors during vivo cell tracking. Memory T-cells in chronic autoimmune pathways have historically baffled immunologists due to their stubborn survival inside peripheral tissues.
                </p>
                <p>
                  By deploying a high-resolution, multi-channel gold interface microfluidic array, our team continuous measured regional cytokine secretions (specifically TNF-α and IL-1β) at millisecond fidelity under low-contrast ambient situations, successfully preventing microvascular tissue bleed errors.
                </p>
                <p className="bg-[#121214] border border-brand-border p-3 rounded-xl font-mono text-[10px] leading-relaxed text-slate-500">
                  Reference: "Tissue Resident Memory Cells as Drivers of Local Autoimmunity," BioMed Academic Press, 2024, Vol. 42(4), pp. 119-132.
                </p>
              </div>
            </div>

            <div className="p-4 bg-[#121214] border-t border-brand-border flex justify-end">
              <button 
                onClick={() => {
                  setSelectedArticle(null);
                  pushNotification("Reference pdf packet downloaded of clinical thesis.");
                }}
                className="bg-[#10b981] hover:bg-emerald-600 text-black font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Download size={13} />
                <span>Save Reference PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM FOOTER NAVIGATION TAB BAR (Exactly matching screen layouts) */}
      <footer id="app-footer-bar" className="fixed bottom-0 left-0 right-0 bg-brand-surface/90 backdrop-blur-md border-t border-brand-border h-16 z-40 flex items-center justify-around px-2 shadow-lg">
        {[
          { id: "discovery", label: "Discovery", icon: Compass },
          { id: "lab", label: "Lab", icon: Activity },
          { id: "careers", label: "Careers", icon: Briefcase },
          { id: "community", label: "Community", icon: Users },
        ].map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => {
                setCurrentTab(tab.id as any);
                setSelectedProject(null);
                setSelectedSensor(null);
                setSelectedArticle(null);
              }}
              className={`flex flex-col items-center justify-center w-20 h-full gap-0.5 cursor-pointer border-t-2 select-none transition-all ${
                isActive 
                  ? "border-brand-secondary text-[#10b981] bg-emerald-500/5" 
                  : "border-transparent text-slate-400 hover:text-white hover:bg-neutral-800/20"
              }`}
            >
              <tab.icon size={20} className={isActive ? "text-[#10b981] stroke-[2.2]" : "text-slate-500"} />
              <span className={`text-[10px] font-bold tracking-tight uppercase ${isActive ? "text-[#10b981] font-black" : "text-slate-400"}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </footer>

    </div>
  );
}
