import React, { useState, useEffect } from 'react';
import { Code, Terminal, Zap, ArrowLeft, Github, Linkedin, Mail, Cpu } from 'lucide-react';

const Kshitij1Portfolio = () => {
  const [text, setText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  const fullText = '> Building the future, one line at a time_';

  useEffect(() => {
    if (text.length < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.slice(0, text.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [text]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(v => !v);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const techStack = [
    { name: 'React', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'C++', level: 88 },
    { name: 'Tailwind', level: 92 },
    { name: 'Node.js', level: 80 }
  ];

  const projects = [
    { name: 'Forever™ Clothing Brand', tech: 'React, Node.js, API', status: 'Live' },
    { name: 'NewsDaily', tech: 'MERN', status: 'Live' },
    { name: 'OverCloud', tech: 'React, Redux', status: 'Beta' },
    { name: 'RAG', tech: 'React, API Integration', status: 'Live' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-green-400 font-mono">
      {/* Cyberpunk Grid Background */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0,255,0,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0,255,0,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-green-500/30 bg-slate-950/80 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <a href="/" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>cd ..</span>
            </a>
            <div className="flex gap-6">
              <a href="#projects" className="hover:text-cyan-400 transition-colors">/projects</a>
              <a href="#skills" className="hover:text-cyan-400 transition-colors">/skills</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">/contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Terminal Style */}
      <div className="relative pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-slate-900 border-2 border-green-500/50 rounded-lg shadow-2xl shadow-green-500/20">
            {/* Terminal Header */}
            <div className="bg-slate-800 border-b border-green-500/30 px-4 py-2 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-4 text-sm text-slate-400">developer@portfolio:~</span>
            </div>
            
            {/* Terminal Content */}
            <div className="p-8">
              <div className="mb-4 text-cyan-400">$ whoami</div>
              <div className="mb-8">
                <span className="text-green-400">&gt;</span> Frontend Developer | React Specialist | UI Enthusiast
              </div>
              
              <div className="mb-4 text-cyan-400">$ cat introduction.txt</div>
              <div className="mb-8 text-slate-300 leading-relaxed">
                Hey there! I'm a frontend developer who loves turning coffee into code.
                <br/>I specialize in building fast, responsive, and beautiful web applications.
                <br/>Let's create something awesome together! 🚀
              </div>

              <div className="mb-2 text-cyan-400">$ echo $MISSION</div>
              <div className="text-green-400 text-xl">
                {text}
                <span className={`${cursorVisible ? 'opacity-100' : 'opacity-0'}`}>█</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-slate-900 border border-green-500/30 rounded-lg p-6 hover:border-cyan-400 transition-colors">
              <div className="text-3xl font-bold text-cyan-400 mb-2">1000+</div>
              <div className="text-sm text-slate-400">Commits This Year</div>
            </div>
            <div className="bg-slate-900 border border-green-500/30 rounded-lg p-6 hover:border-cyan-400 transition-colors">
              <div className="text-3xl font-bold text-cyan-400 mb-2">40+</div>
              <div className="text-sm text-slate-400">Projects Completed</div>
            </div>
            <div className="bg-slate-900 border border-green-500/30 rounded-lg p-6 hover:border-cyan-400 transition-colors">
              <div className="text-3xl font-bold text-cyan-400 mb-2">99.9%</div>
              <div className="text-sm text-slate-400">Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="relative py-20 px-6" id="projects">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-cyan-400" />
            <span className="text-cyan-400">$</span> ls projects/
          </h2>
          
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-green-500/30 rounded-lg p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition-all group cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Code className="w-5 h-5 text-green-400" />
                      <h3 className="text-xl font-bold text-green-400 group-hover:text-cyan-400 transition-colors">
                        {project.name}
                      </h3>
                    </div>
                    <p className="text-slate-400 mb-3">Tech Stack: {project.tech}</p>
                    <div className="flex gap-4">
                      <span className="text-xs px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full text-green-400">
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-cyan-400 group-hover:translate-x-2 transition-transform">→</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="relative py-20 px-6 bg-slate-900/50" id="skills">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-cyan-400" />
            <span className="text-cyan-400">$</span> cat skills.json
          </h2>
          
          <div className="bg-slate-950 border border-green-500/30 rounded-lg p-8">
            <div className="space-y-6">
              {techStack.map((tech, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-green-400">{tech.name}</span>
                    <span className="text-cyan-400">{tech.level}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-cyan-500 rounded-full transition-all duration-1000"
                      style={{ width: `${tech.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="relative py-20 px-6" id="contact">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Zap className="w-8 h-8 text-cyan-400" />
            <span className="text-cyan-400">$</span> get-in-touch
          </h2>
          
          <div className="bg-slate-900 border border-green-500/30 rounded-lg p-8">
            <p className="text-slate-300 mb-6 leading-relaxed">
              Looking for a developer who can bring your ideas to life?
              <br/>Let's connect and build something amazing together!
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="text-cyan-400">Email:</span>
                <span className="text-green-400">kshitij.kamdiz@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-cyan-400">Location:</span>
                <span className="text-green-400">Available for Remote Work</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-cyan-400">Status:</span>
                <span className="text-green-400 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Available for Freelance
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="#" className="px-6 py-3 bg-green-500/20 border border-green-500 text-green-400 rounded hover:bg-green-500/30 transition-all flex items-center gap-2">
                <Github className="w-5 h-5" />
                GitHub
              </a>
              <a href="#" className="px-6 py-3 bg-cyan-500/20 border border-cyan-500 text-cyan-400 rounded hover:bg-cyan-500/30 transition-all flex items-center gap-2">
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
              <a href="#" className="px-6 py-3 bg-green-500/20 border border-green-500 text-green-400 rounded hover:bg-green-500/30 transition-all flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Email
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative border-t border-green-500/30 py-8 px-6">
        <div className="container mx-auto text-center">
          <p className="text-slate-500">$ exit 0 | © 2025 Member Two | Built with React & Coffee</p>
        </div>
      </div>
    </div>
  );
};

export default Kshitij1Portfolio;