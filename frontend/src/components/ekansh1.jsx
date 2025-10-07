import React, { useState } from 'react';
import { Database, Server, Shield, ArrowLeft, Github, Linkedin, Mail, Lock, Layers, Activity } from 'lucide-react';

const Ekansh1Portfolio = () => {
  const [selectedTab, setSelectedTab] = useState('overview');

  const architecture = [
    { layer: 'Machine Learning Specialization', tech: 'REST APIs, GraphQL', color: 'border-l-blue-500' },
    { layer: 'Introduction To Machine Learning', tech: 'Node.js, Express, Django', color: 'border-l-emerald-500' },
    ];

  const projects = [
    {
      title: 'Medical Abbreviation Explainer',
      desc: 'This project implements a Generative AI model and uses it to explain the various acronyms that are present in a Medical report. This project was made entirely using open source tools.',
      metrics: { uptime: '99.99%', latency: '45ms', throughput: '10K/s' }
    },
    {
      title: 'Calorie Prediction',
      desc: 'This project uses a Random Forest Regressor to predict the number of calories burned in a workout this model has an accuracy of 97%',
      metrics: { uptime: '99.95%', latency: '120ms', throughput: '5K/s' }
    },
    {
      title: 'Phishing Detection',
      desc: ' This project uses a Random Forest Classifier to predict if a sms or email is likely to be a phishing message this model has an accuracy of 96%',
      metrics: { uptime: '99.98%', latency: '30ms', throughput: '8K/s' }
    }
  ];

  const expertise = [
    { name: 'DBMS', icon: Database },
    { name: 'Java', icon: Server },
    { name: 'Security', icon: Shield },
    { name: 'TensorFlow', icon: Layers },
    { name: 'Python', icon: Activity },
    { name: 'Data Science', icon: Lock }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 text-white">
      {/* Blueprint Grid Background */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(16,185,129,0.3) 2px, transparent 2px),
            linear-gradient(90deg, rgba(16,185,129,0.3) 2px, transparent 2px),
            linear-gradient(rgba(16,185,129,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16,185,129,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 100px 100px, 20px 20px, 20px 20px'
        }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-slate-900/80 backdrop-blur border-b border-emerald-500/30">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <a href="/" className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-semibold">Return Home</span>
            </a>
            <div className="flex gap-8 text-sm">
              <a href="#architecture" className="hover:text-emerald-400 transition-colors">Certification</a>
              <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
              <a href="#expertise" className="hover:text-emerald-400 transition-colors">Expertise</a>
              <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Technical Blueprint Style */}
      <div className="relative pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 rounded text-sm font-mono mb-4">
                Data Scientist
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Building Robust
                <span className="block text-emerald-400">Data Structures</span>
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Specialized in designing scalable Data systems, optimizing database performance, 
                and ensuring rock-solid security.
              </p>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all hover:scale-105">
                  View Projects
                </button>
                <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg border border-emerald-500/30 transition-all">
                  Download Resume
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-slate-800/50 backdrop-blur border-2 border-emerald-500/30 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-700">
                  <Server className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-mono text-slate-400">Education</span>
                </div>
                <div className="space-y-2 font-mono text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">●</span>
                    <span className="text-slate-300">Internship: <span className="text-emerald-400">Tata Digital</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">●</span>
                    <span className="text-slate-300">Graduation: <span className="text-emerald-400">BVPCOEP</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">●</span>
                    <span className="text-slate-300">HSC: <span className="text-emerald-400">Mumbai</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">●</span>
                    <span className="text-slate-300">SSC: <span className="text-emerald-400">Brussels</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Section */}
      <div className="relative py-20 px-6" id="architecture">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
            <Layers className="w-10 h-10 text-emerald-400" />
            System Architecture
          </h2>
          
          <div className="space-y-4">
            {architecture.map((item, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 backdrop-blur border-l-4 ${item.color} border-r border-t border-b border-slate-700 rounded-r-lg p-6 hover:bg-slate-800 transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.layer}</h3>
                    <p className="text-slate-400 font-mono text-sm">{item.tech}</p>
                  </div>
                  <div className="text-emerald-400 text-2xl font-bold">0{index + 1}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="relative py-20 px-6 bg-slate-900/30" id="projects">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
            <Database className="w-10 h-10 text-emerald-400" />
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-1 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur border border-emerald-500/30 rounded-xl p-8 hover:border-emerald-500 transition-all group"
              >
                <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-300 mb-6">{project.desc}</p>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-emerald-400 mb-1">{project.metrics.uptime}</div>
                    <div className="text-xs text-slate-400">Uptime</div>
                  </div>
                  <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-emerald-400 mb-1">{project.metrics.latency}</div>
                    <div className="text-xs text-slate-400">Avg Latency</div>
                  </div>
                  <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-emerald-400 mb-1">{project.metrics.throughput}</div>
                    <div className="text-xs text-slate-400">Throughput</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expertise Section */}
      <div className="relative py-20 px-6" id="expertise">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Core Expertise</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-800/50 backdrop-blur border border-emerald-500/30 rounded-xl p-6 text-center hover:border-emerald-500 hover:bg-slate-800 transition-all group"
                >
                  <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-all">
                    <Icon className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-bold">{item.name}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="relative py-20 px-6" id="contact">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 backdrop-blur border border-emerald-500/50 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-6">Let's Build Together</h2>
            <p className="text-xl text-slate-300 mb-8">
              Need a reliable backend engineer for your next project?
              Let's discuss how I can help scale your infrastructure.
            </p>
            
            <div className="flex justify-center gap-4">
              <a href="#" className="w-14 h-14 bg-slate-800 hover:bg-emerald-600 rounded-full flex items-center justify-center transition-all hover:scale-110">
                <Mail className="w-6 h-6" />
              </a>
              <a href="#" className="w-14 h-14 bg-slate-800 hover:bg-emerald-600 rounded-full flex items-center justify-center transition-all hover:scale-110">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="w-14 h-14 bg-slate-800 hover:bg-emerald-600 rounded-full flex items-center justify-center transition-all hover:scale-110">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative border-t border-emerald-500/30 py-8 px-6">
        <div className="container mx-auto text-center text-slate-400">
          <p>© 2025 Member Three | Backend Developer | Built with precision and performance in mind</p>
        </div>
      </div>
    </div>
  );
};

export default Ekansh1Portfolio;