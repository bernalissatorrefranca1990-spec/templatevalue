// Copy the ENTIRE artifact code here (the full ProductivityTemplateGenerator component)import React, { useState, useEffect } from 'react';
import { Play, Users, TrendingUp, Target, Lightbulb, Search, Menu, X, Calendar, BookOpen, Video, Download, Plus, Edit2, Check, Trash2, ChevronDown, ChevronUp, Clock, BarChart3, FileText, Wand2, Loader2, ImageIcon, Layout } from 'lucide-react';

const YouTubeChannelApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [videos, setVideos] = useState([]);
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [expandedPillar, setExpandedPillar] = useState(null);
  const [generatingScript, setGeneratingScript] = useState(false);
  const [selectedVideoForScript, setSelectedVideoForScript] = useState(null);
  const [generatedScript, setGeneratedScript] = useState(null);
  const [scriptType, setScriptType] = useState('youtube-growth');
  
  const [videoForm, setVideoForm] = useState({
    title: '',
    pillar: '',
    duration: '',
    status: 'planning',
    scheduledDate: '',
    notes: ''
  });

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      const result = await window.storage.get('youtube-videos');
      if (result && result.value) {
        setVideos(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('No saved videos yet');
    }
  };

  const saveVideos = async (updatedVideos) => {
    try {
      await window.storage.set('youtube-videos', JSON.stringify(updatedVideos));
      setVideos(updatedVideos);
    } catch (error) {
      console.error('Failed to save videos:', error);
    }
  };

  const addVideo = () => {
    if (!videoForm.title || !videoForm.pillar) return;
    
    const newVideo = {
      id: Date.now(),
      ...videoForm,
      createdAt: new Date().toISOString()
    };
    
    const updatedVideos = [...videos, newVideo];
    saveVideos(updatedVideos);
    
    setVideoForm({
      title: '',
      pillar: '',
      duration: '',
      status: 'planning',
      scheduledDate: '',
      notes: ''
    });
    setShowAddVideo(false);
  };

  const updateVideo = () => {
    if (!editingVideo) return;
    
    const updatedVideos = videos.map(v => 
      v.id === editingVideo.id ? { ...editingVideo, updatedAt: new Date().toISOString() } : v
    );
    
    saveVideos(updatedVideos);
    setEditingVideo(null);
  };

  const deleteVideo = (id) => {
    const updatedVideos = videos.filter(v => v.id !== id);
    saveVideos(updatedVideos);
  };

  const generateScript = async (video) => {
    setGeneratingScript(true);
    setSelectedVideoForScript(video);
    
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          messages: [
            {
              role: "user",
              content: `You are a YouTube script writer for a channel called "Digital Product Rescue" that solves digital product pain points.

Create a detailed video script for: "${video.title}"
Content Pillar: ${video.pillar}
Target Duration: ${video.duration || '12-15'} minutes

The script should include:
1. Hook (first 10 seconds) - attention-grabbing opening
2. Introduction - what problem we're solving
3. Main Content - 3-5 key points with examples
4. Solution/Action Steps - practical takeaways
5. Conclusion & CTA

For each section, also provide:
- Visual suggestions (what to show on screen)
- B-roll ideas
- Graphics/animations needed
- On-screen text suggestions

Format your response as JSON with this structure:
{
  "title": "video title",
  "hook": "hook text",
  "hookVisuals": "visual description",
  "introduction": "intro text",
  "introVisuals": "visual description",
  "sections": [
    {
      "title": "section title",
      "content": "section script",
      "visuals": "what to show",
      "broll": "b-roll suggestions",
      "graphics": "graphics needed"
    }
  ],
  "conclusion": "conclusion text",
  "conclusionVisuals": "visual description",
  "cta": "call to action",
  "estimatedDuration": "X minutes",
  "keyTakeaways": ["takeaway1", "takeaway2", "takeaway3"]
}

Make it engaging, data-driven, and actionable. Use storytelling and real examples.`
            }
          ]
        })
      });

      const data = await response.json();
      const scriptText = data.content
        .filter(block => block.type === "text")
        .map(block => block.text)
        .join("\n");
      
      const cleanText = scriptText.replace(/```json\n?|\n?```/g, '').trim();
      const scriptData = JSON.parse(cleanText);
      
      setGeneratedScript(scriptData);
      
      // Save script to video
      const updatedVideos = videos.map(v => 
        v.id === video.id ? { ...v, script: scriptData, hasScript: true } : v
      );
      saveVideos(updatedVideos);
      
    } catch (error) {
      console.error('Script generation error:', error);
      alert('Failed to generate script. Please try again.');
    } finally {
      setGeneratingScript(false);
    }
  };

  const contentPillars = [
    {
      title: "UX/UI Nightmares Solved",
      icon: Target,
      color: "bg-red-500",
      borderColor: "border-red-500",
      topics: [
        "The 7 Deadly Sins of App Design (And How to Fix Them)",
        "Why Users Rage Quit Your App - Navigation Deep Dive",
        "Form Design: Stop Losing 70% of Your Users Here",
        "Mobile vs Desktop: The 50/50 Rule Everyone Ignores",
        "Accessibility = Usability: Making Digital Products for Everyone"
      ]
    },
    {
      title: "E-commerce Pain Points",
      icon: TrendingUp,
      color: "bg-blue-500",
      borderColor: "border-blue-500",
      topics: [
        "Cart Abandonment: The $4 Trillion Problem",
        "Why Your Checkout Process is Killing Sales",
        "Product Pages That Convert: The Complete Formula",
        "Search & Filter: How Users Really Find Products",
        "Inventory Management: Never Say 'Out of Stock' Again"
      ]
    },
    {
      title: "SaaS Survival Guide",
      icon: Lightbulb,
      color: "bg-green-500",
      borderColor: "border-green-500",
      topics: [
        "Onboarding That Doesn't Suck: First 5 Minutes Matter",
        "SaaS Fatigue: Why Your Users Have Too Many Tools",
        "Trial to Paid: Converting the 'Maybe' into 'Hell Yes'",
        "Integration Hell: Making Your Tools Talk to Each Other",
        "Security Without Friction: Building Trust in 2025"
      ]
    },
    {
      title: "Speed & Performance",
      icon: TrendingUp,
      color: "bg-purple-500",
      borderColor: "border-purple-500",
      topics: [
        "100ms = 7% Lost Conversions: The Speed Equation",
        "Loading Screens: Psychology of Waiting",
        "Image Optimization: The Silent Conversion Killer",
        "Database Design That Scales Without Breaking",
        "Real User Monitoring: What Actually Matters"
      ]
    },
    {
      title: "Customer Support Disasters",
      icon: Users,
      color: "bg-orange-500",
      borderColor: "border-orange-500",
      topics: [
        "52% Can't Reach Humans: The AI Support Problem",
        "Error Messages That Actually Help (Not 'Something Went Wrong')",
        "Self-Service Done Right: Empowering Users",
        "Live Chat vs Chatbots: Finding the Balance",
        "Support Metrics That Actually Improve Experience"
      ]
    },
    {
      title: "Business Strategy",
      icon: Target,
      color: "bg-indigo-500",
      borderColor: "border-indigo-500",
      topics: [
        "Know Your Users or Die: Research That Matters",
        "Pricing Psychology: Why Users Say It's 'Too Expensive'",
        "Data Privacy: Turn Compliance Into Competitive Advantage",
        "Technical Debt: The Silent Business Killer",
        "ROI of Good UX: Proving Design Decisions Work"
      ]
    }
  ];

  const uploadSchedule = [
    { day: "Monday", type: "Deep Dive", example: "Major UX pain point analysis", color: "bg-red-500" },
    { day: "Wednesday", type: "Quick Fix", example: "5-minute tactical solution", color: "bg-blue-500" },
    { day: "Friday", type: "Case Study", example: "Real company transformation", color: "bg-green-500" },
    { day: "Sunday", type: "Weekly Roundup", example: "Top 3 digital product news + community Q&A", color: "bg-purple-500" }
  ];

  const getVideoStats = () => {
    const total = videos.length;
    const planning = videos.filter(v => v.status === 'planning').length;
    const recording = videos.filter(v => v.status === 'recording').length;
    const editing = videos.filter(v => v.status === 'editing').length;
    const published = videos.filter(v => v.status === 'published').length;
    
    return { total, planning, recording, editing, published };
  };

  const stats = getVideoStats();

  const exportData = () => {
    const dataStr = JSON.stringify(videos, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'youtube-channel-data.json';
    link.click();
  };

  const getStatusColor = (status) => {
    const colors = {
      planning: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      recording: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      editing: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      published: 'bg-green-500/20 text-green-400 border-green-500/30'
    };
    return colors[status] || colors.planning;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="bg-black/50 backdrop-blur-md border-b border-purple-500/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-purple-600 rounded-full flex items-center justify-center">
                <Play className="w-6 h-6 text-white" fill="white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Digital Product Rescue</h1>
                <p className="text-xs text-gray-400">Content Management App</p>
              </div>
            </div>
            
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

            <nav className="hidden md:flex space-x-6">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'content', label: 'Content Library', icon: BookOpen },
                { id: 'schedule', label: 'Schedule', icon: Calendar },
                { id: 'videos', label: 'My Videos', icon: Video },
                { id: 'scripts', label: 'Scripts', icon: FileText }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-purple-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {menuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'content', label: 'Content Library', icon: BookOpen },
                { id: 'schedule', label: 'Schedule', icon: Calendar },
                { id: 'videos', label: 'My Videos', icon: Video },
                { id: 'scripts', label: 'Scripts', icon: FileText }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMenuOpen(false);
                  }}
                  className={`flex items-center space-x-2 w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-purple-400 bg-purple-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl p-8 border border-purple-500/30">
              <h2 className="text-3xl font-bold text-white mb-4">Channel Mission</h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                We expose the most frustrating problems in digital products and show you exactly how to fix them. 
                No theory. No fluff. Just research-backed solutions that save businesses millions and make users happy.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <div className="text-2xl font-bold text-white">{stats.total}</div>
                <div className="text-sm text-gray-400">Total Videos</div>
              </div>
              <div className="bg-blue-500/20 rounded-xl p-4 border border-blue-500/30">
                <div className="text-2xl font-bold text-blue-400">{stats.planning}</div>
                <div className="text-sm text-gray-400">Planning</div>
              </div>
              <div className="bg-yellow-500/20 rounded-xl p-4 border border-yellow-500/30">
                <div className="text-2xl font-bold text-yellow-400">{stats.recording}</div>
                <div className="text-sm text-gray-400">Recording</div>
              </div>
              <div className="bg-purple-500/20 rounded-xl p-4 border border-purple-500/30">
                <div className="text-2xl font-bold text-purple-400">{stats.editing}</div>
                <div className="text-sm text-gray-400">Editing</div>
              </div>
              <div className="bg-green-500/20 rounded-xl p-4 border border-green-500/30">
                <div className="text-2xl font-bold text-green-400">{stats.published}</div>
                <div className="text-sm text-gray-400">Published</div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">Research-Backed Pain Points</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-black/30 rounded-lg p-4">
                  <div className="text-3xl font-bold text-purple-400">52%</div>
                  <div className="text-sm text-gray-400">Users can't reach human support</div>
                </div>
                <div className="bg-black/30 rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-400">$4T</div>
                  <div className="text-sm text-gray-400">Lost to cart abandonment globally</div>
                </div>
                <div className="bg-black/30 rounded-lg p-4">
                  <div className="text-3xl font-bold text-green-400">7%</div>
                  <div className="text-sm text-gray-400">Revenue drop per 100ms delay</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <button 
                onClick={() => {
                  setActiveTab('videos');
                  setShowAddVideo(true);
                }}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add New Video</span>
              </button>
              <button 
                onClick={() => setActiveTab('content')}
                className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 px-6 rounded-xl transition-all flex items-center justify-center space-x-2"
              >
                <BookOpen className="w-5 h-5" />
                <span>Browse Content Ideas</span>
              </button>
              <button 
                onClick={exportData}
                className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 px-6 rounded-xl transition-all flex items-center justify-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Export Data</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl p-6 border border-purple-500/30">
              <h2 className="text-3xl font-bold text-white mb-2">Content Library</h2>
              <p className="text-gray-300">30+ video ideas across 6 content pillars. Click to expand and explore topics.</p>
            </div>

            <div className="grid gap-4">
              {contentPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isExpanded = expandedPillar === idx;
                
                return (
                  <div key={idx} className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden hover:border-purple-500/50 transition-all">
                    <button
                      onClick={() => setExpandedPillar(isExpanded ? null : idx)}
                      className="w-full"
                    >
                      <div className={`${pillar.color} p-4 flex items-center justify-between`}>
                        <div className="flex items-center space-x-3">
                          <Icon className="w-6 h-6 text-white" />
                          <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                        </div>
                        {isExpanded ? <ChevronUp className="w-5 h-5 text-white" /> : <ChevronDown className="w-5 h-5 text-white" />}
                      </div>
                    </button>
                    
                    {isExpanded && (
                      <div className="p-6">
                        <ul className="space-y-3">
                          {pillar.topics.map((topic, topicIdx) => (
                            <li key={topicIdx} className="flex items-start justify-between group">
                              <div className="flex items-start flex-1">
                                <Play className="w-4 h-4 mr-2 mt-1 text-purple-400 flex-shrink-0" />
                                <span className="text-gray-300 text-sm">{topic}</span>
                              </div>
                              <button
                                onClick={() => {
                                  setVideoForm({ ...videoForm, title: topic, pillar: pillar.title });
                                  setActiveTab('videos');
                                  setShowAddVideo(true);
                                }}
                                className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 rounded-full"
                              >
                                Add to Videos
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Search className="w-5 h-5 mr-2 text-purple-400" />
                High-Volume SEO Keywords
              </h3>
              <div className="grid md:grid-cols-3 gap-3">
                {[
                  'UX design mistakes',
                  'cart abandonment solutions',
                  'app performance optimization',
                  'SaaS onboarding best practices',
                  'website speed optimization',
                  'conversion rate optimization',
                  'product design tips',
                  'user experience problems',
                  'e-commerce optimization',
                  'mobile app design',
                  'customer support automation',
                  'digital product strategy'
                ].map((keyword, idx) => (
                  <div key={idx} className="bg-purple-500/10 rounded-lg px-3 py-2 text-sm text-gray-300 border border-purple-500/30">
                    {keyword}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl p-6 border border-purple-500/30">
              <h2 className="text-3xl font-bold text-white mb-2">Upload Schedule</h2>
              <p className="text-gray-300">Consistency builds trust. Follow this proven weekly rhythm.</p>
            </div>

            <div className="grid gap-4">
              {uploadSchedule.map((schedule, idx) => (
                <div key={idx} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-purple-500/50 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="mb-3 md:mb-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className={`${schedule.color} w-3 h-3 rounded-full`}></div>
                        <h3 className="text-xl font-bold text-white">{schedule.day}</h3>
                      </div>
                      <p className="text-purple-400 font-medium">{schedule.type}</p>
                    </div>
                    <div className="text-gray-300 text-sm md:text-right">
                      <span className="text-gray-500">Example: </span>
                      {schedule.example}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">90-Day Launch Strategy</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                  <Clock className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-purple-400 font-bold block mb-1">Week 1-2:</span>
                    <span className="text-gray-300">Launch with 3 high-impact videos on biggest pain points (UX mistakes, cart abandonment, slow load times)</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                  <Clock className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-blue-400 font-bold block mb-1">Week 3-6:</span>
                    <span className="text-gray-300">Establish content rhythm, engage with comments, create community-driven topics</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                  <Clock className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-green-400 font-bold block mb-1">Week 7-12:</span>
                    <span className="text-gray-300">Launch case studies, collaborate with industry experts, analyze subscriber feedback</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl p-6 border border-purple-500/30 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">My Videos</h2>
                <p className="text-gray-300">Manage your video production pipeline</p>
              </div>
              <button
                onClick={() => setShowAddVideo(!showAddVideo)}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Video</span>
              </button>
            </div>

            {showAddVideo && (
              <div className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/50">
                <h3 className="text-xl font-bold text-white mb-4">Add New Video</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Video Title *</label>
                    <input
                      type="text"
                      value={videoForm.title}
                      onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                      placeholder="Enter video title"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Content Pillar *</label>
                    <select
                      value={videoForm.pillar}
                      onChange={(e) => setVideoForm({ ...videoForm, pillar: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="">Select pillar</option>
                      {contentPillars.map((pillar, idx) => (
                        <option key={idx} value={pillar.title}>{pillar.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Duration (minutes)</label>
                    <input
                      type="text"
                      value={videoForm.duration}
                      onChange={(e) => setVideoForm({ ...videoForm, duration: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                      placeholder="e.g., 12-15"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Status</label>
                    <select
                      value={videoForm.status}
                      onChange={(e) => setVideoForm({ ...videoForm, status: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="planning">Planning</option>
                      <option value="recording">Recording</option>
                      <option value="editing">Editing</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Scheduled Date</label>
                    <input
                      type="date"
                      value={videoForm.scheduledDate}
                      onChange={(e) => setVideoForm({ ...videoForm, scheduledDate: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Notes</label>
                    <input
                      type="text"
                      value={videoForm.notes}
                      onChange={(e) => setVideoForm({ ...videoForm, notes: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                      placeholder="Additional notes"
                    />
                  </div>
                </div>
                <div className="flex space-x-3 mt-4">
                  <button
                    onClick={addVideo}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition-all flex items-center space-x-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>Save Video</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowAddVideo(false);
                      setVideoForm({
                        title: '',
                        pillar: '',
                        duration: '',
                        status: 'planning',
                        scheduledDate: '',
                        notes: ''
                      });
                    }}
                    className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-6 rounded-lg transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {videos.length === 0 ? (
              <div className="bg-slate-800/50 rounded-xl p-12 border border-slate-700 text-center">
                <Video className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No videos yet</h3>
                <p className="text-gray-400 mb-6">Start building your content pipeline by adding your first video</p>
                <button
                  onClick={() => setShowAddVideo(true)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all inline-flex items-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Your First Video</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {videos.map((video) => (
                  <div key={video.id} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-purple-500/50 transition-all">
                    {editingVideo && editingVideo.id === video.id ? (
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm text-gray-400 block mb-2">Video Title</label>
                            <input
                              type="text"
                              value={editingVideo.title}
                              onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                          <div>
                            <label className="text-sm text-gray-400 block mb-2">Content Pillar</label>
                            <select
                              value={editingVideo.pillar}
                              onChange={(e) => setEditingVideo({ ...editingVideo, pillar: e.target.value })}
                              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                            >
                              {contentPillars.map((pillar, idx) => (
                                <option key={idx} value={pillar.title}>{pillar.title}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="text-sm text-gray-400 block mb-2">Duration</label>
                            <input
                              type="text"
                              value={editingVideo.duration}
                              onChange={(e) => setEditingVideo({ ...editingVideo, duration: e.target.value })}
                              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                          <div>
                            <label className="text-sm text-gray-400 block mb-2">Status</label>
                            <select
                              value={editingVideo.status}
                              onChange={(e) => setEditingVideo({ ...editingVideo, status: e.target.value })}
                              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                            >
                              <option value="planning">Planning</option>
                              <option value="recording">Recording</option>
                              <option value="editing">Editing</option>
                              <option value="published">Published</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-sm text-gray-400 block mb-2">Scheduled Date</label>
                            <input
                              type="date"
                              value={editingVideo.scheduledDate}
                              onChange={(e) => setEditingVideo({ ...editingVideo, scheduledDate: e.target.value })}
                              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                          <div>
                            <label className="text-sm text-gray-400 block mb-2">Notes</label>
                            <input
                              type="text"
                              value={editingVideo.notes}
                              onChange={(e) => setEditingVideo({ ...editingVideo, notes: e.target.value })}
                              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                        </div>
                        <div className="flex space-x-3">
                          <button
                            onClick={updateVideo}
                            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-all flex items-center space-x-2"
                          >
                            <Check className="w-4 h-4" />
                            <span>Save Changes</span>
                          </button>
                          <button
                            onClick={() => setEditingVideo(null)}
                            className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-white mb-2">{video.title}</h3>
                            <div className="flex flex-wrap gap-2 mb-2">
                              <span className="text-sm text-purple-400">{video.pillar}</span>
                              {video.duration && <span className="text-sm text-gray-400">• {video.duration} min</span>}
                              {video.scheduledDate && <span className="text-sm text-gray-400">• {new Date(video.scheduledDate).toLocaleDateString()}</span>}
                            </div>
                            {video.notes && <p className="text-sm text-gray-400">{video.notes}</p>}
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(video.status)}`}>
                              {video.status.charAt(0).toUpperCase() + video.status.slice(1)}
                            </span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setEditingVideo(video)}
                            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-all flex items-center space-x-2 text-sm"
                          >
                            <Edit2 className="w-4 h-4" />
                            <span>Edit</span>
                          </button>
                          {video.hasScript ? (
                            <button
                              onClick={() => {
                                setGeneratedScript(video.script);
                                setSelectedVideoForScript(video);
                                setActiveTab('scripts');
                              }}
                              className="bg-green-600/20 hover:bg-green-600/30 text-green-400 px-4 py-2 rounded-lg transition-all flex items-center space-x-2 text-sm border border-green-500/30"
                            >
                              <FileText className="w-4 h-4" />
                              <span>View Script</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setSelectedVideoForScript(video);
                                setActiveTab('scripts');
                              }}
                              className="bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 px-4 py-2 rounded-lg transition-all flex items-center space-x-2 text-sm border border-purple-500/30 disabled:opacity-50"
                            >
                              <Wand2 className="w-4 h-4" />
                              <span>Create Script</span>
                            </button>
                          )}
                          <button
                            onClick={() => deleteVideo(video.id)}
                            className="bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 rounded-lg transition-all flex items-center space-x-2 text-sm border border-red-500/30"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'scripts' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl p-6 border border-purple-500/30">
              <h2 className="text-3xl font-bold text-white mb-2">AI Script Generator</h2>
              <p className="text-gray-300">Choose your script style and generate professional video scripts with visual storyboards</p>
            </div>

            {!generatedScript && selectedVideoForScript && !generatingScript && (
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-4">Select Script Style for: {selectedVideoForScript.title}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    onClick={() => generateScript(selectedVideoForScript, 'youtube-growth')}
                    className="bg-gradient-to-br from-red-500/20 to-pink-500/20 hover:from-red-500/30 hover:to-pink-500/30 border border-red-500/30 rounded-xl p-6 text-left transition-all group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-red-500 rounded-lg p-3 group-hover:scale-110 transition-transform">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg mb-2">🚀 YouTube Growth</h4>
                        <p className="text-gray-300 text-sm mb-3">Optimized for viral potential, retention, and subscriber growth. Includes hooks, pattern interrupts, and engagement triggers.</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="bg-red-500/20 text-red-300 text-xs px-2 py-1 rounded-full">High Retention</span>
                          <span className="bg-red-500/20 text-red-300 text-xs px-2 py-1 rounded-full">Viral Hooks</span>
                          <span className="bg-red-500/20 text-red-300 text-xs px-2 py-1 rounded-full">CTAs</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => generateScript(selectedVideoForScript, 'educational')}
                    className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 hover:from-blue-500/30 hover:to-cyan-500/30 border border-blue-500/30 rounded-xl p-6 text-left transition-all group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-500 rounded-lg p-3 group-hover:scale-110 transition-transform">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg mb-2">📚 Educational</h4>
                        <p className="text-gray-300 text-sm mb-3">Clear, structured learning content with step-by-step breakdowns, examples, and practice exercises.</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="bg-blue-500/20 text-blue-300 text-xs px-2 py-1 rounded-full">Step-by-Step</span>
                          <span className="bg-blue-500/20 text-blue-300 text-xs px-2 py-1 rounded-full">Examples</span>
                          <span className="bg-blue-500/20 text-blue-300 text-xs px-2 py-1 rounded-full">Teaching</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => generateScript(selectedVideoForScript, 'storytelling')}
                    className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30 rounded-xl p-6 text-left transition-all group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-purple-500 rounded-lg p-3 group-hover:scale-110 transition-transform">
                        <Lightbulb className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg mb-2">📖 Storytelling</h4>
                        <p className="text-gray-300 text-sm mb-3">Narrative-driven content using the Hero's Journey. Creates emotional connection and memorable impact.</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="bg-purple-500/20 text-purple-300 text-xs px-2 py-1 rounded-full">Narrative</span>
                          <span className="bg-purple-500/20 text-purple-300 text-xs px-2 py-1 rounded-full">Emotional</span>
                          <span className="bg-purple-500/20 text-purple-300 text-xs px-2 py-1 rounded-full">Journey</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => generateScript(selectedVideoForScript, 'problem-solution')}
                    className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 hover:from-green-500/30 hover:to-emerald-500/30 border border-green-500/30 rounded-xl p-6 text-left transition-all group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-green-500 rounded-lg p-3 group-hover:scale-110 transition-transform">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg mb-2">💡 Problem-Solution</h4>
                        <p className="text-gray-300 text-sm mb-3">Agitate pain points then provide clear solutions. Perfect for addressing specific user challenges.</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="bg-green-500/20 text-green-300 text-xs px-2 py-1 rounded-full">Pain Points</span>
                          <span className="bg-green-500/20 text-green-300 text-xs px-2 py-1 rounded-full">Solutions</span>
                          <span className="bg-green-500/20 text-green-300 text-xs px-2 py-1 rounded-full">Action Plan</span>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {generatingScript && (
              <div className="bg-slate-800/50 rounded-xl p-12 border border-purple-500/50 text-center">
                <Loader2 className="w-16 h-16 text-purple-400 mx-auto mb-4 animate-spin" />
                <h3 className="text-xl font-bold text-white mb-2">Generating Your Script...</h3>
                <p className="text-gray-400">Creating detailed script with visual storyboard for: {selectedVideoForScript?.title}</p>
              </div>
            )}

            {!generatingScript && !generatedScript && !selectedVideoForScript && (
              <div className="bg-slate-800/50 rounded-xl p-12 border border-slate-700 text-center">
                <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No Script Generated Yet</h3>
                <p className="text-gray-400 mb-6">Go to "My Videos" and click "Create Script" on any video</p>
                <button
                  onClick={() => setActiveTab('videos')}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all inline-flex items-center space-x-2"
                >
                  <Video className="w-5 h-5" />
                  <span>Go to My Videos</span>
                </button>
              </div>
            )}

            {!generatingScript && generatedScript && (
              <div className="space-y-6">
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-2xl font-bold text-white">{generatedScript.title}</h3>
                        <span className="bg-purple-500/20 text-purple-400 text-xs px-3 py-1 rounded-full border border-purple-500/30">
                          {scriptType === 'youtube-growth' && '🚀 YouTube Growth'}
                          {scriptType === 'educational' && '📚 Educational'}
                          {scriptType === 'storytelling' && '📖 Storytelling'}
                          {scriptType === 'problem-solution' && '💡 Problem-Solution'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span>⏱️ {generatedScript.estimatedDuration}</span>
                        <span>📹 {selectedVideoForScript?.pillar}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        const scriptText = JSON.stringify(generatedScript, null, 2);
                        const blob = new Blob([scriptText], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = `script-${selectedVideoForScript?.title.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.json`;
                        link.click();
                      }}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-all flex items-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Export Script</span>
                    </button>
                  </div>

                  {generatedScript.keyTakeaways && (
                    <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-500/30 mb-4">
                      <h4 className="text-white font-bold mb-2">🎯 Key Takeaways</h4>
                      <ul className="space-y-1">
                        {generatedScript.keyTakeaways.map((takeaway, idx) => (
                          <li key={idx} className="text-gray-300 text-sm">• {takeaway}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scriptType === 'youtube-growth' && generatedScript.thumbnailIdeas && (
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                        <h4 className="text-blue-400 font-bold text-sm mb-2">🖼️ Thumbnail Ideas</h4>
                        <ul className="space-y-1">
                          {generatedScript.thumbnailIdeas.map((idea, idx) => (
                            <li key={idx} className="text-gray-300 text-xs">• {idea}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
                        <h4 className="text-green-400 font-bold text-sm mb-2">📝 Title Variations</h4>
                        <ul className="space-y-1">
                          {generatedScript.titleVariations.map((title, idx) => (
                            <li key={idx} className="text-gray-300 text-xs">• {title}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-orange-500/10 rounded-lg p-4 border border-orange-500/30">
                        <h4 className="text-orange-400 font-bold text-sm mb-2">🔍 SEO Keywords</h4>
                        <div className="flex flex-wrap gap-1">
                          {generatedScript.descriptionKeywords?.map((keyword, idx) => (
                            <span key={idx} className="text-gray-300 text-xs bg-orange-500/20 px-2 py-1 rounded">
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-xl p-6 border border-red-500/30">
                  <div className="flex items-start space-x-4">
                    <div className="bg-red-500 rounded-lg p-3">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-lg mb-2">🎣 HOOK {scriptType === 'youtube-growth' ? '(0:00-0:03)' : '(0:00-0:10)'}</h4>
                      <p className="text-gray-200 mb-3 leading-relaxed">{generatedScript.hook}</p>
                      {scriptType === 'youtube-growth' && generatedScript.patternInterrupt && (
                        <div className="bg-orange-500/20 rounded-lg p-3 mb-3 border border-orange-500/30">
                          <h5 className="text-orange-400 font-semibold text-sm mb-1">⚡ Pattern Interrupt (0:03-0:10):</h5>
                          <p className="text-gray-200 text-sm">{generatedScript.patternInterrupt}</p>
                        </div>
                      )}
                      {scriptType === 'youtube-growth' && generatedScript.valueProposition && (
                        <div className="bg-yellow-500/20 rounded-lg p-3 mb-3 border border-yellow-500/30">
                          <h5 className="text-yellow-400 font-semibold text-sm mb-1">💎 Value Proposition (0:10-0:30):</h5>
                          <p className="text-gray-200 text-sm">{generatedScript.valueProposition}</p>
                        </div>
                      )}
                      <div className="bg-black/30 rounded-lg p-3">
                        <div className="flex items-start space-x-2">
                          <ImageIcon className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                          <div>
                            <span className="text-orange-400 font-semibold text-sm">Visuals: </span>
                            <span className="text-gray-300 text-sm">{generatedScript.hookVisuals}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-500/30">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-500 rounded-lg p-3">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-lg mb-2">📖 INTRODUCTION (0:10-1:00)</h4>
                      <p className="text-gray-200 mb-3 leading-relaxed">{generatedScript.introduction}</p>
                      <div className="bg-black/30 rounded-lg p-3">
                        <div className="flex items-start space-x-2">
                          <Layout className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                          <div>
                            <span className="text-cyan-400 font-semibold text-sm">Visuals: </span>
                            <span className="text-gray-300 text-sm">{generatedScript.introVisuals}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {generatedScript.sections && generatedScript.sections.map((section, idx) => (
                  <div key={idx} className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-500/30">
                    <div className="flex items-start space-x-4">
                      <div className="bg-purple-500 rounded-lg p-3">
                        <Lightbulb className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-bold text-lg mb-2">💡 SECTION {idx + 1}: {section.title}</h4>
                        <p className="text-gray-200 mb-4 leading-relaxed whitespace-pre-line">{section.content}</p>
                        
                        {scriptType === 'youtube-growth' && section.retentionLoop && (
                          <div className="bg-red-500/20 rounded-lg p-3 mb-3 border border-red-500/30">
                            <h5 className="text-red-400 font-semibold text-sm mb-1">🔄 Retention Loop:</h5>
                            <p className="text-gray-200 text-sm">{section.retentionLoop}</p>
                          </div>
                        )}
                        
                        {scriptType === 'youtube-growth' && section.engagementTrigger && (
                          <div className="bg-yellow-500/20 rounded-lg p-3 mb-3 border border-yellow-500/30">
                            <h5 className="text-yellow-400 font-semibold text-sm mb-1">💬 Engagement Trigger:</h5>
                            <p className="text-gray-200 text-sm">{section.engagementTrigger}</p>
                          </div>
                        )}
                        
                        {scriptType === 'educational' && section.example && (
                          <div className="bg-blue-500/20 rounded-lg p-3 mb-3 border border-blue-500/30">
                            <h5 className="text-blue-400 font-semibold text-sm mb-1">📋 Example:</h5>
                            <p className="text-gray-200 text-sm">{section.example}</p>
                          </div>
                        )}
                        
                        {scriptType === 'educational' && section.commonMistake && (
                          <div className="bg-orange-500/20 rounded-lg p-3 mb-3 border border-orange-500/30">
                            <h5 className="text-orange-400 font-semibold text-sm mb-1">⚠️ Common Mistake:</h5>
                            <p className="text-gray-200 text-sm">{section.commonMistake}</p>
                          </div>
                        )}
                        
                        {scriptType === 'storytelling' && section.emotionalBeat && (
                          <div className="bg-pink-500/20 rounded-lg p-3 mb-3 border border-pink-500/30">
                            <h5 className="text-pink-400 font-semibold text-sm mb-1">❤️ Emotional Beat:</h5>
                            <p className="text-gray-200 text-sm">{section.emotionalBeat}</p>
                          </div>
                        )}
                        
                        {scriptType === 'problem-solution' && section.beforeAfter && (
                          <div className="bg-green-500/20 rounded-lg p-3 mb-3 border border-green-500/30">
                            <h5 className="text-green-400 font-semibold text-sm mb-1">↔️ Before/After:</h5>
                            <p className="text-gray-200 text-sm">{section.beforeAfter}</p>
                          </div>
                        )}
                        
                        <div className="space-y-3">
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className="flex items-start space-x-2">
                              <ImageIcon className="w-4 h-4 text-pink-400 mt-1 flex-shrink-0" />
                              <div>
                                <span className="text-pink-400 font-semibold text-sm">Visuals: </span>
                                <span className="text-gray-300 text-sm">{section.visuals}</span>
                              </div>
                            </div>
                          </div>
                          
                          {section.broll && (
                            <div className="bg-black/30 rounded-lg p-3">
                              <div className="flex items-start space-x-2">
                                <Video className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                                <div>
                                  <span className="text-purple-400 font-semibold text-sm">B-Roll: </span>
                                  <span className="text-gray-300 text-sm">{section.broll}</span>
                                </div>
                              </div>
                            </div>
                          )}
                          
                          {section.graphics && (
                            <div className="bg-black/30 rounded-lg p-3">
                              <div className="flex items-start space-x-2">
                                <Layout className="w-4 h-4 text-yellow-400 mt-1 flex-shrink-0" />
                                <div>
                                  <span className="text-yellow-400 font-semibold text-sm">Graphics: </span>
                                  <span className="text-gray-300 text-sm">{section.graphics}</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-green-500/30">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-500 rounded-lg p-3">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-lg mb-2">✅ CONCLUSION</h4>
                      <p className="text-gray-200 mb-3 leading-relaxed">{generatedScript.conclusion}</p>
                      
                      {scriptType === 'youtube-growth' && generatedScript.subscriberCTA && (
                        <div className="bg-red-500/20 rounded-lg p-4 mb-3 border border-red-500/40">
                          <h5 className="text-red-400 font-bold mb-2">🔔 Subscribe CTA:</h5>
                          <p className="text-gray-200">{generatedScript.subscriberCTA}</p>
                        </div>
                      )}
                      
                      <div className="bg-black/30 rounded-lg p-3 mb-4">
                        <div className="flex items-start space-x-2">
                          <ImageIcon className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                          <div>
                            <span className="text-emerald-400 font-semibold text-sm">Visuals: </span>
                            <span className="text-gray-300 text-sm">{generatedScript.conclusionVisuals}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-green-600/20 rounded-lg p-4 border border-green-500/40">
                        <h5 className="text-green-400 font-bold mb-2">📢 Call to Action:</h5>
                        <p className="text-gray-200">{generatedScript.cta || generatedScript.finalCTA}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {(scriptType === 'educational' && generatedScript.practiceExercises) && (
                  <div className="bg-blue-500/10 rounded-xl p-6 border border-blue-500/30">
                    <h4 className="text-blue-400 font-bold text-lg mb-3">📝 Practice Exercises</h4>
                    <ul className="space-y-2">
                      {generatedScript.practiceExercises.map((exercise, idx) => (
                        <li key={idx} className="text-gray-300 flex items-start">
                          <span className="text-blue-400 mr-2">{idx + 1}.</span>
                          {exercise}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(scriptType === 'problem-solution' && generatedScript.implementationSteps) && (
                  <div className="bg-green-500/10 rounded-xl p-6 border border-green-500/30">
                    <h4 className="text-green-400 font-bold text-lg mb-3">✅ Implementation Steps</h4>
                    <ol className="space-y-2">
                      {generatedScript.implementationSteps.map((step, idx) => (
                        <li key={idx} className="text-gray-300 flex items-start">
                          <span className="text-green-400 mr-2 font-bold">{idx + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      setGeneratedScript(null);
                      setSelectedVideoForScript(null);
                    }}
                    className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center space-x-2"
                  >
                    <X className="w-5 h-5" />
                    <span>Close Script</span>
                  </button>
                  <button
                    onClick={() => {
                      setGeneratedScript(null);
                    }}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center space-x-2"
                  >
                    <Wand2 className="w-5 h-5" />
                    <span>Try Different Style</span>
                  </button>
                  <button
                    onClick={() => {
                      const scriptMarkdown = `# ${generatedScript.title}

**Duration:** ${generatedScript.estimatedDuration}
**Style:** ${scriptType}

## Hook
${generatedScript.hook}

${generatedScript.patternInterrupt ? `**Pattern Interrupt:** ${generatedScript.patternInterrupt}\n` : ''}
${generatedScript.valueProposition ? `**Value Proposition:** ${generatedScript.valueProposition}\n` : ''}

**Visuals:** ${generatedScript.hookVisuals}

## Introduction
${generatedScript.introduction}

**Visuals:** ${generatedScript.introVisuals}

${generatedScript.sections.map((section, idx) => `
## Section ${idx + 1}: ${section.title}

${section.content}

${section.retentionLoop ? `**Retention Loop:** ${section.retentionLoop}\n` : ''}
${section.engagementTrigger ? `**Engagement Trigger:** ${section.engagementTrigger}\n` : ''}
${section.example ? `**Example:** ${section.example}\n` : ''}
${section.emotionalBeat ? `**Emotional Beat:** ${section.emotionalBeat}\n` : ''}

**Visuals:** ${section.visuals}
${section.broll ? `**B-Roll:** ${section.broll}` : ''}
${section.graphics ? `**Graphics:** ${section.graphics}` : ''}
`).join('\n')}

## Conclusion
${generatedScript.conclusion}

${generatedScript.subscriberCTA ? `**Subscribe CTA:** ${generatedScript.subscriberCTA}\n` : ''}

**Visuals:** ${generatedScript.conclusionVisuals}

**Final CTA:** ${generatedScript.cta || generatedScript.finalCTA}

## Key Takeaways
${generatedScript.keyTakeaways.map((t, i) => `${i + 1}. ${t}`).join('\n')}
`;
                      const blob = new Blob([scriptMarkdown], { type: 'text/markdown' });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement('a');
                      link.href = url;
                      link.download = `script-${selectedVideoForScript?.title.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.md`;
                      link.click();
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center space-x-2"
                  >
                    <Download className="w-5 h-5" />
                    <span>Export as Markdown</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="bg-black/50 border-t border-purple-500/30 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">Your Complete Content Hub</h3>
            <p className="text-gray-400">
              Plan, track, and manage your YouTube channel from one place
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default YouTubeChannelApp;
// Make sure it starts with: import React, { useState, useEffect } from 'react';
// And ends with: export default ProductivityTemplateGenerator;  import React, { useState, useEffect } from 'react';
import { Loader, LayoutGrid, Calendar, Target, Brain, Users, Briefcase, GraduationCap, Shuffle, Copy, Check, Download, History, Trash2, AlertCircle } from 'lucide-react';

const ProductivityTemplateGenerator = () => {
const [selectedPlatform, setSelectedPlatform] = useState('');
const [selectedUseCase, setSelectedUseCase] = useState('');
const [customNeeds, setCustomNeeds] = useState('');
const [template, setTemplate] = useState('');
const [isLoading, setIsLoading] = useState(false);
const [copied, setCopied] = useState(false);
const [error, setError] = useState('');
const [showHistory, setShowHistory] = useState(false);
const [templateHistory, setTemplateHistory] = useState([]);

const platforms = [
{ id: 'notion', name: 'Notion', icon: '📝', accentColor: '#8B9A7E' },
{ id: 'airtable', name: 'Airtable', icon: '📊', accentColor: '#D4A574' },
{ id: 'trello', name: 'Trello', icon: '📋', accentColor: '#C17B5C' },
{ id: 'asana', name: 'Asana', icon: '🎯', accentColor: '#C9A3A0' },
{ id: 'clickup', name: 'ClickUp', icon: '⚡', accentColor: '#8B9A7E' },
{ id: 'monday', name: 'Monday.com', icon: '📅', accentColor: '#D4A574' },
];

const useCases = [
{ id: 'project', name: 'Project Management', icon: <Briefcase className="w-6 h-6" />, desc: 'Track projects, tasks, and deliverables' },
{ id: 'content', name: 'Content Calendar', icon: <Calendar className="w-6 h-6" />, desc: 'Plan and schedule content creation' },
{ id: 'goals', name: 'Goal Tracking', icon: <Target className="w-6 h-6" />, desc: 'Set and monitor personal or team goals' },
{ id: 'knowledge', name: 'Knowledge Base', icon: <Brain className="w-6 h-6" />, desc: 'Organize information and resources' },
{ id: 'team', name: 'Team Collaboration', icon: <Users className="w-6 h-6" />, desc: 'Coordinate team workflows' },
{ id: 'learning', name: 'Learning System', icon: <GraduationCap className="w-6 h-6" />, desc: 'Track courses, skills, and progress' },
];

useEffect(() => {
const saved = localStorage.getItem('templateHistory');
if (saved) {
try {
setTemplateHistory(JSON.parse(saved));
} catch (e) {
console.error('Failed to load history:', e);
localStorage.removeItem('templateHistory');
}
}
}, []);

const saveToHistory = (newTemplate) => {
const historyItem = {
id: Date.now(),
platform: platforms.find(p => p.id === selectedPlatform)?.name,
useCase: useCases.find(u => u.id === selectedUseCase)?.name,
template: newTemplate,
customNeeds,
date: new Date().toISOString(),
};

const newHistory = [historyItem, ...templateHistory].slice(0, 10);
setTemplateHistory(newHistory);
try {
localStorage.setItem('templateHistory', JSON.stringify(newHistory));
} catch (e) {
console.error('Failed to save history:', e);
}
};

const loadFromHistory = (item) => {
const platform = platforms.find(p => p.name === item.platform);
const useCase = useCases.find(u => u.name === item.useCase);

if (platform) setSelectedPlatform(platform.id);
if (useCase) setSelectedUseCase(useCase.id);
setCustomNeeds(item.customNeeds || '');
setTemplate(item.template);
setShowHistory(false);
};

const deleteFromHistory = (id) => {
const newHistory = templateHistory.filter(item => item.id !== id);
setTemplateHistory(newHistory);
try {
localStorage.setItem('templateHistory', JSON.stringify(newHistory));
} catch (e) {
console.error('Failed to update history:', e);
}
};

const clearHistory = () => {
setTemplateHistory([]);
localStorage.removeItem('templateHistory');
};

const generateTemplate = async () => {
if (!selectedPlatform || !selectedUseCase) return;

setIsLoading(true);
setTemplate('');
setError('');

try {
const platformName = platforms.find(p => p.id === selectedPlatform)?.name;
const useCaseName = useCases.find(u => u.id === selectedUseCase)?.name;

const prompt = `Generate a comprehensive, professional productivity template for ${platformName} focused on ${useCaseName}.

The required aesthetic is Warm, Calming, and Minimalist, utilizing a sophisticated, muted palette.

${customNeeds ? `Additional Requirements: ${customNeeds}\n` : ''}
COLOR PALETTE & STYLING GUIDE:
• Backgrounds: Lightest colors (#FAF8F5 Creamy White, #FEFDFB Icy White, #F5F0E8 Light Taupe) for all page and widget backgrounds. Always recommend transparent or #FAF8F5 for widgets.
• Text & Data: Deep grounding browns (#3D2817 Deep Chocolate, #5C4A3A Deep Espresso) for all primary text, titles, and data values.
• Rich Accents: Saturated warm colors (#D4A574 Soft Gold, #C17B5C Terracotta, #C9A3A0 Blush, #8B9A7E Sage Green) ONLY for status indicators, progress bars, highlights, and icons.
• Borders: Subtle warm borders using #E8DFD4.

Structure the output using proper Markdown headings (##, ###) and provide:

## 1. Overview & Core Philosophy
Brief description and how the warm color scheme enhances focus.

## 2. Platform Structure & Color Coding
Detailed breakdown with color recommendations:
${selectedPlatform === 'notion' ? '- Database properties (Type, Description, Color Tag using Rich Accents)\n- Views (Kanban, Calendar, Table) with visual styling\n- Key Formulas/Rollups' : ''}${selectedPlatform === 'airtable' ? '- Tables & Purposes\n- Field Types with Rich Accent colors for status fields\n- Key Automation/View suggestions' : ''}${selectedPlatform === 'trello' ? '- Lists (Workflow Stages) with recommended label colors\n- Card Templates and Custom Fields with color emphasis' : ''}${selectedPlatform === 'asana' ? '- Project Sections & Custom Fields with color coding\n- Reporting/Portfolio View setup tips' : ''}${selectedPlatform === 'clickup' ? '- Space/Folder/List hierarchy\n- Statuses with Rich Accent colors\n- Custom Fields setup' : ''}${selectedPlatform === 'monday' ? '- Board Structure and Column Types with color mapping\n- Dashboard Widget suggestions' : ''}

## 3. Workflow & Usage Guide
Daily/weekly usage with color-coded priorities.

## 4. Visual Integration & Pro Tips
Widget integration advice (Indify/Gridfiti):
• Set backgrounds to transparent or #FAF8F5
• Use #3D2817 for text
• Use Rich Accents for icons and borders
• Maintain visual minimalism while scaling

Make it detailed, practical, and immediately implementable with specific color codes.`;

const response = await fetch('https://api.anthropic.com/v1/messages', {
method: 'POST',
headers: {
'Content-Type': 'application/json',
},
body: JSON.stringify({
model: 'claude-sonnet-4-20250514',
max_tokens: 4000,
messages: [{ role: 'user', content: prompt }],
}),
});

if (!response.ok) {
throw new Error(`API error: ${response.status} - ${response.statusText}`);
}

const data = await response.json();

if (data.error) {
throw new Error(data.error.message || 'API returned an error');
}

const content = data.content?.find(item => item.type === 'text')?.text || 'Unable to generate template.';

if (data.stop_reason === 'max_tokens') {
setError('Note: Template may be incomplete due to length. Consider being more specific in your requirements.');
}

setTemplate(content);
saveToHistory(content);
} catch (error) {
setError(`Error: ${error.message}`);
console.error('Generation error:', error);
} finally {
setIsLoading(false);
}
};

const copyToClipboard = async () => {
try {
await navigator.clipboard.writeText(template);
setCopied(true);
setTimeout(() => setCopied(false), 2000);
} catch (err) {
setError('Failed to copy to clipboard. Please try again.');
console.error('Copy failed:', err);
}
};

const downloadAsMarkdown = () => {
try {
const platformName = platforms.find(p => p.id === selectedPlatform)?.name || 'Template';
const useCaseName = useCases.find(u => u.id === selectedUseCase)?.name || 'Template';
const filename = `${platformName}-${useCaseName}-Template.md`;

const blob = new Blob([template], { type: 'text/markdown' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = filename;
a.click();
URL.revokeObjectURL(url);
} catch (err) {
setError('Failed to download file. Please try again.');
console.error('Download failed:', err);
}
};

const downloadAsText = () => {
try {
const platformName = platforms.find(p => p.id === selectedPlatform)?.name || 'Template';
const useCaseName = useCases.find(u => u.id === selectedUseCase)?.name || 'Template';
const filename = `${platformName}-${useCaseName}-Template.txt`;

const blob = new Blob([template], { type: 'text/plain' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = filename;
a.click();
URL.revokeObjectURL(url);
} catch (err) {
setError('Failed to download file. Please try again.');
console.error('Download failed:', err);
}
};

const randomize = () => {
const randomPlatform = platforms[Math.floor(Math.random() * platforms.length)].id;
const randomUseCase = useCases[Math.floor(Math.random() * useCases.length)].id;
setSelectedPlatform(randomPlatform);
setSelectedUseCase(randomUseCase);
};

const reset = () => {
setSelectedPlatform('');
setSelectedUseCase('');
setCustomNeeds('');
setTemplate('');
setError('');
};

const renderMarkdown = (text) => {
return text.split('\n').map((line, index) => {
if (line.startsWith('# ')) {
return <h1 key={index} className="text-3xl font-black text-[#3D2817] mt-8 mb-4 border-b-2 border-[#E8DFD4] pb-2">{line.substring(2)}</h1>;
}
if (line.match(/^\*\*.*\*\*$/)) {
return <h2 key={index} className="text-2xl font-bold text-[#5C4A3A] mt-6 mb-3">{line.replace(/\*\*/g, '')}</h2>;
}
if (line.startsWith('## ')) {
return <h2 key={index} className="text-2xl font-bold text-[#5C4A3A] mt-6 mb-3">{line.substring(3)}</h2>;
}
if (line.startsWith('### ')) {
return <h3 key={index} className="text-xl font-bold text-[#8B9A7E] mt-4 mb-2">{line.substring(4)}</h3>;
}
if (line.trim().match(/^[-*•]/)) {
return (
<div key={index} className="flex gap-3 mb-2 ml-4">
<span className="text-[#C17B5C] font-bold text-lg leading-6">•</span>
<span className="flex-1 text-[#3D2817]">{line.trim().substring(1).trim()}</span>
</div>
);
}
if (line.trim().match(/^\d+\./)) {
const match = line.trim().match(/^(\d+)\.\s*(.*)/);
if (match) {
return (
<div key={index} className="flex gap-3 mb-2 ml-4">
<span className="text-[#D4A574] font-bold min-w-[1.5rem]">{match[1]}.</span>
<span className="flex-1 text-[#3D2817]">{match[2]}</span>
</div>
);
}
}
if (line.includes('**')) {
const parts = line.split(/(\*\*.*?\*\*)/g);
return (
<p key={index} className="mb-3 text-[#3D2817]">
{parts.map((part, i) =>
part.startsWith('**') && part.endsWith('**') ?
<strong key={i} className="font-bold text-[#5C4A3A]">{part.slice(2, -2)}</strong> :
part
)}
</p>
);
}
if (line.trim()) {
return <p key={index} className="mb-3 text-[#3D2817]">{line}</p>;
}
return <br key={index} />;
});
};

return (
<div className="min-h-screen bg-[#FAF8F5] p-6">
<div className="max-w-6xl mx-auto">
<div className="text-center mb-12">
<div className="inline-flex items-center gap-3 mb-4">
<div className="p-2 rounded-xl bg-gradient-to-br from-[#C17B5C] to-[#D4A574]">
<LayoutGrid className="w-10 h-10 text-white" />
</div>
<h1 className="text-5xl font-black text-[#3D2817]">Template Builder</h1>
</div>
<p className="text-xl text-[#5C4A3A] max-w-2xl mx-auto leading-relaxed">
Generate professional productivity templates with a warm, calming aesthetic
</p>

{templateHistory.length > 0 && (
<button
onClick={() => setShowHistory(!showHistory)}
className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#FEFDFB] hover:bg-[#F5F0E8] rounded-xl text-sm font-semibold text-[#5C4A3A] transition-all shadow-sm border border-[#E8DFD4]"
>
<History className="w-4 h-4 text-[#C17B5C]" />
History ({templateHistory.length})
</button>
)}
</div>

{showHistory && (
<div className="bg-[#FEFDFB] rounded-3xl shadow-sm p-8 mb-8 border border-[#E8DFD4]">
<div className="flex justify-between items-center mb-6">
<h2 className="text-2xl font-bold text-[#3D2817]">Template History</h2>
<button
onClick={clearHistory}
className="flex items-center gap-2 px-4 py-2 bg-[#FEFDFB] hover:bg-[#F5F0E8] border border-[#C17B5C] rounded-xl text-sm font-semibold text-[#C17B5C] transition-all"
>
<Trash2 className="w-4 h-4" />
Clear All
</button>
</div>
<div className="space-y-3 max-h-96 overflow-y-auto">
{templateHistory.length === 0 ? (
<p className="text-center text-[#5C4A3A] py-4">No history yet. Generate a template to save it here!</p>
) : (
templateHistory.map((item) => (
<div
key={item.id}
className="flex items-center justify-between p-5 bg-[#F9F6F1] rounded-xl hover:bg-[#F5F0E8] transition-colors border border-[#E8DFD4]"
>
<div className="flex-1">
<div className="font-bold text-[#3D2817] text-lg mb-1">
{item.platform} - {item.useCase}
</div>
<div className="text-sm text-[#8B9A7E]">
{new Date(item.date).toLocaleString()}
</div>
</div>
<div className="flex gap-2">
<button
onClick={() => loadFromHistory(item)}
className="px-4 py-2 bg-[#8B9A7E] hover:bg-[#7A8970] text-white rounded-xl text-sm font-semibold transition-colors shadow-sm"
>
Load
</button>
<button
onClick={() => deleteFromHistory(item.id)}
className="px-3 py-2 bg-[#FEFDFB] hover:bg-[#F5F0E8] border border-[#C17B5C] text-[#C17B5C] rounded-xl transition-colors"
>
<Trash2 className="w-4 h-4" />
</button>
</div>
</div>
))
)}
</div>
</div>
)}

<div className="bg-[#FEFDFB] rounded-3xl shadow-sm p-8 mb-8 border border-[#E8DFD4]">
<div className="mb-8">
<div className="flex items-center justify-between mb-4">
<h2 className="text-2xl font-bold text-[#3D2817]">Choose Platform</h2>
<button
onClick={randomize}
className="flex items-center gap-2 px-4 py-2 bg-[#F9F6F1] hover:bg-[#F5F0E8] rounded-xl text-sm font-semibold text-[#5C4A3A] transition-all border border-[#E8DFD4]"
>
<Shuffle className="w-4 h-4 text-[#D4A574]" />
Surprise Me
</button>
</div>
<div className="grid grid-cols-3 gap-4">
{platforms.map((platform) => (
<button
key={platform.id}
onClick={() => setSelectedPlatform(platform.id)}
className={`p-6 rounded-2xl border-2 transition-all duration-200 transform hover:scale-105 ${
selectedPlatform === platform.id
? 'bg-[#F5F0E8] shadow-md'
: 'border-[#E8DFD4] hover:border-[#D4C4B4] bg-[#FEFDFB]'
}`}
style={{
borderColor: selectedPlatform === platform.id ? platform.accentColor : undefined
}}
>
<div className="text-4xl mb-3">{platform.icon}</div>
<div className="font-bold text-lg text-[#3D2817]">{platform.name}</div>
{selectedPlatform === platform.id && (
<div className="mt-2 h-1 rounded-full" style={{ backgroundColor: platform.accentColor }}></div>
)}
</button>
))}
</div>
</div>

<div className="mb-8">
<h2 className="text-2xl font-bold text-[#3D2817] mb-4">Select Use Case</h2>
<div className="grid grid-cols-2 gap-4">
{useCases.map((useCase) => (
<button
key={useCase.id}
onClick={() => setSelectedUseCase(useCase.id)}
className={`p-6 rounded-2xl border-2 transition-all duration-200 text-left ${
selectedUseCase === useCase.id
? 'border-[#C9A3A0] bg-[#F5F0E8] shadow-md'
: 'border-[#E8DFD4] hover:border-[#D4C4B4] bg-[#FEFDFB]'
}`}
>
<div className="flex items-start gap-4">
<div
className={`p-3 rounded-xl transition-colors ${
selectedUseCase === useCase.id
? 'text-white'
: 'bg-[#F9F6F1] text-[#5C4A3A]'
}`}
style={{
backgroundColor: selectedUseCase === useCase.id ? '#C9A3A0' : undefined
}}
>
{useCase.icon}
</div>
<div className="flex-1">
<div className="font-bold text-lg text-[#3D2817] mb-1">{useCase.name}</div>
<div className="text-sm text-[#5C4A3A]">{useCase.desc}</div>
</div>
</div>
</button>
))}
</div>
</div>

<div className="mb-8">
<label className="block text-lg font-bold text-[#3D2817] mb-3">
Additional Requirements <span className="text-[#8B9A7E] font-normal text-base">(optional)</span>
</label>
<textarea
value={customNeeds}
onChange={(e) => setCustomNeeds(e.target.value)}
placeholder="e.g., Include budget tracking, integrate with Slack, focus on remote teams..."
className="w-full px-4 py-3 border-2 border-[#E8DFD4] rounded-xl focus:border-[#8B9A7E] focus:outline-none text-[#3D2817] placeholder-[#A89885] resize-none bg-[#FEFDFB] transition-colors"
rows="3"
/>
</div>

{error && (
<div className="mb-6 p-4 bg-[#F9F6F1] border-2 border-[#D4A574] rounded-xl flex items-start gap-3">
<AlertCircle className="w-5 h-5 text-[#C17B5C] mt-0.5 flex-shrink-0" />
<p className="text-sm text-[#5C4A3A]">{error}</p>
</div>
)}

<button
onClick={generateTemplate}
disabled={!selectedPlatform || !selectedUseCase || isLoading}
className="w-full py-5 rounded-2xl text-xl font-bold transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-md text-white disabled:opacity-50"
style={{
background: (!selectedPlatform || !selectedUseCase || isLoading)
? '#D4C4B4'
: 'linear-gradient(135deg, #C17B5C 0%, #D4A574 100%)'
}}
>
{isLoading ? (
<>
<Loader className="w-6 h-6 animate-spin" />
Generating Your Template...
</>
) : (
'Generate Template'
)}
</button>
</div>

{template && (
<div className="bg-[#FEFDFB] rounded-3xl shadow-sm p-8 border border-[#E8DFD4]">
<div className="flex justify-between items-center mb-6 flex-wrap gap-4">
<h3 className="text-3xl font-black text-[#3D2817]">Your Custom Template</h3>
<div className="flex gap-2 flex-wrap">
<button
onClick={copyToClipboard}
className="flex items-center gap-2 px-4 py-2.5 bg-[#F9F6F1] hover:bg-[#F5F0E8] border border-[#8B9A7E] rounded-xl text-sm font-bold transition-colors text-[#8B9A7E]"
>
{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
{copied ? 'Copied!' : 'Copy'}
</button>
<button
onClick={downloadAsMarkdown}
className="flex items-center gap-2 px-4 py-2.5 bg-[#F9F6F1] hover:bg-[#F5F0E8] border border-[#D4A574] rounded-xl text-sm font-bold transition-colors text-[#C17B5C]"
>
<Download className="w-4 h-4" />
Markdown
</button>
<button
onClick={downloadAsText}
className="flex items-center gap-2 px-4 py-2.5 bg-[#F9F6F1] hover:bg-[#F5F0E8] border border-[#C9A3A0] rounded-xl text-sm font-bold transition-colors text-[#C9A3A0]"
>
<Download className="w-4 h-4" />
Text
</button>
<button
onClick={reset}
className="px-4 py-2.5 bg-[#F9F6F1] hover:bg-[#F5F0E8] border border-[#E8DFD4] rounded-xl text-sm font-bold transition-colors text-[#5C4A3A]"
>
Create Another
</button>
</div>
</div>

<div className="mb-6 p-4 bg-[#F9F6F1] rounded-xl border border-[#E8DFD4]">
<h4 className="text-sm font-bold text-[#3D2817] mb-3">Color Palette Applied:</h4>
<div className="flex flex-wrap gap-3">
<div className="flex items-center gap-2">
<div className="w-4 h-4 rounded bg-[#FAF8F5] border border-[#E8DFD4]"></div>
<span className="text-xs text-[#5C4A3A]">Backgrounds</span>
</div>
<div className="flex items-center gap-2">
<div className="w-4 h-4 rounded bg-[#3D2817]"></div>
<span className="text-xs text-[#5C4A3A]">Text</span>
</div>
<div className="flex items-center gap-2">
<div className="w-4 h-4 rounded bg-[#D4A574]"></div>
<span className="text-xs text-[#5C4A3A]">Soft Gold</span>
</div>
<div className="flex items-center gap-2">
<div className="w-4 h-4 rounded bg-[#C17B5C]"></div>
<span className="text-xs text-[#5C4A3A]">Terracotta</span>
</div>
<div className="flex items-center gap-2">
<div className="w-4 h-4 rounded bg-[#C9A3A0]"></div>
<span className="text-xs text-[#5C4A3A]">Blush</span>
</div>
<div className="flex items-center gap-2">
<div className="w-4 h-4 rounded bg-[#8B9A7E]"></div>
<span className="text-xs text-[#5C4A3A]">Sage</span>
</div>
</div>
</div>

<div className="prose prose-lg max-w-none">
<div className="bg-gradient-to-br from-[#FAF8F5] to-[#F5F0E8] rounded-2xl p-8 border border-[#E8DFD4]">
<div className="whitespace-pre-wrap text-[#3D2817] leading-relaxed">
{renderMarkdown(template)}
</div>
</div>
</div>
</div>
)}
</div>
</div>
);
};


export default ProductivityTemplateGenerator;
