import React, { useState } from 'react';
import { Palette, Sparkles, Award, Mail, Github, Linkedin, ArrowLeft, Eye, Heart } from 'lucide-react';

const Hardika1Portfolio = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    { title: "TripCraft- AI Travel Planner", category: "UI/UX", likes: "234" },
    { title: "Daily News Web App", category: "Full Stack", likes: "189" },
    ];

  const skills = ["Web Development", "MongoDB", " MySQL", "JavaScript", "React.js", " Team Collaboration", "Problem Solving", "Communication"];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/" className="flex items-center gap-2 text-slate-600 hover:text-purple-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </a>
          <div className="flex gap-6">
            <a href="#work" className="hover:text-purple-600 transition-colors">Work</a>
            <a href="#about" className="hover:text-purple-600 transition-colors">About</a>
            <a href="#contact" className="hover:text-purple-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Minimalist & Clean */}
      <div className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
                UI/UX Designer
              </div>
              <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
                Crafting Digital
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                  Experiences
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                I transform complex problems into simple, beautiful, and intuitive designs that users love.
              </p>
              <div className="flex gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all">
                  View My Work
                </button>
                <button className="px-8 py-4 border-2 border-slate-300 rounded-full font-medium hover:border-purple-600 hover:text-purple-600 transition-all">
                  Download CV
                </button>
              </div>
            </div>
            <div className="flex-1">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-purple-200 via-pink-200 to-purple-300 rounded-full"></div>
                <div className="absolute top-10 right-10 w-60 h-60 bg-white rounded-full shadow-2xl flex items-center justify-center">
                  <Palette className="w-32 h-32 text-purple-600" />
                </div>
                <div className="absolute bottom-10 left-10 px-4 py-3 bg-white rounded-2xl shadow-xl flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-500" />
                  <span className="font-medium">5+ Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid - Bento Style */}
      <div className="py-20 px-6 bg-slate-50" id="work">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setActiveProject(index)}
              >
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-64 h-48 bg-white rounded-2xl shadow-xl transform transition-all duration-300 ${activeProject === index ? 'scale-110' : 'scale-100'}`}>
                      <div className="p-6">
                        <div className="w-full h-3 bg-gradient-to-r from-purple-300 to-pink-300 rounded mb-3"></div>
                        <div className="w-3/4 h-3 bg-slate-200 rounded mb-2"></div>
                        <div className="w-full h-3 bg-slate-200 rounded mb-2"></div>
                        <div className="w-2/3 h-3 bg-slate-200 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                      <p className="text-sm text-purple-600">{project.category}</p>
                    </div>
                    <div className="flex items-center gap-1 text-slate-500">
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">{project.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Section - Pill Style */}
      <div className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills & Tools</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="px-8 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-full text-lg font-medium hover:scale-110 hover:shadow-lg transition-all cursor-pointer"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-20 px-6 bg-gradient-to-br from-purple-600 to-pink-600 text-white" id="about">
        <div className="container mx-auto max-w-4xl text-center">
          <Award className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <p className="text-xl leading-relaxed opacity-90 mb-8">
            I'm a passionate UI/UX designer with a keen eye for detail and a love for creating 
            user-centered designs. My goal is to bridge the gap between aesthetics and functionality, 
            ensuring every pixel serves a purpose.
          </p>
          <div className="grid grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="opacity-90">Projects</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">30+</div>
              <div className="opacity-90">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="opacity-90">Awards</div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-20 px-6" id="contact">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-xl text-slate-600 mb-8">
            Have a project in mind? Let's create something amazing together.
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <a href="#" className="w-14 h-14 bg-slate-100 hover:bg-purple-600 hover:text-white rounded-full flex items-center justify-center transition-all">
              <Mail className="w-6 h-6" />
            </a>
            <a href="#" className="w-14 h-14 bg-slate-100 hover:bg-purple-600 hover:text-white rounded-full flex items-center justify-center transition-all">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="w-14 h-14 bg-slate-100 hover:bg-purple-600 hover:text-white rounded-full flex items-center justify-center transition-all">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium text-lg hover:shadow-lg hover:scale-105 transition-all">
            Send Me a Message
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="py-8 px-6 border-t border-slate-200">
        <div className="container mx-auto text-center text-slate-600">
          <p>© 2025 Member One. Designed with love and pixels.</p>
        </div>
      </div>
    </div>
  );
};

export default Hardika1Portfolio;