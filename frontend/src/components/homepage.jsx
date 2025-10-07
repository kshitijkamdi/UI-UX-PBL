import React, { useState } from 'react';
import { User, Briefcase, Mail, Github, Linkedin, ArrowRight, Code, Palette, Database, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const [hoveredMember, setHoveredMember] = useState(null);
    const navigate = useNavigate();


  const teamMembers = [
    {
      id: 1,
      name: "Hardika Tandel",
      role: "UI/UX Designer",
      color: "from-purple-500 to-pink-500",
      icon: Palette,
      description: "Creative designer specializing in user-centered design"
    },
    {
      id: 2,
      name: "Kshitij Kamdi",
      role: "Full-Stack Developer",
      color: "from-blue-500 to-cyan-500",
      icon: Code,
      description: "Building beautiful interfaces with modern frameworks"
    },
    {
      id: 3,
      name: "Ekansh Garg",
      role: "Data Scientist",
      color: "from-green-500 to-emerald-500",
      icon: Database,
      description: "Creating robust server-side solutions"
    },
    {
      id: 4,
      name: "Aasharay Maheshwari",
      role: "Software Developer",
      color: "from-orange-500 to-red-500",
      icon: Users,
      description: "Leading projects from concept to delivery"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-20">
          <div className="inline-block mb-6">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center transform rotate-6 hover:rotate-12 transition-transform duration-300">
              <Briefcase className="w-10 h-10" />
            </div>
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Our Creative Studio
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Four passionate creators, one powerful team. Explore our individual journeys and collective vision.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
          {teamMembers.map((member) => {
            const Icon = member.icon;
            return (
              <div
                key={member.id}
                className="relative group cursor-pointer"
                onMouseEnter={() => setHoveredMember(member.id)}
                onMouseLeave={() => setHoveredMember(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
                     style={{
                       background: `linear-gradient(to right, ${member.color.split(' ')[1]}, ${member.color.split(' ')[3]})`
                     }}>
                </div>
                
                <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-slate-600 transition-all duration-300 group-hover:transform group-hover:scale-105">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${member.color} rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <ArrowRight className="w-6 h-6 text-slate-400 group-hover:text-white group-hover:translate-x-2 transition-all duration-300" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                  <p className={`text-sm font-semibold mb-3 bg-gradient-to-r ${member.color} bg-clip-text text-transparent`}>
                    {member.role}
                  </p>
                  <p className="text-slate-400 mb-6">{member.description}</p>
                  
                  <button
                    onClick={() => navigate(`/portfolio/${member.id}`)}
                    className="w-full py-3 bg-slate-700/50 hover:bg-slate-700 rounded-lg font-medium transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-slate-700 group-hover:to-slate-600"
                  >
                    View Portfolio
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-2xl p-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">50+</div>
              <div className="text-slate-400">Projects</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">4</div>
              <div className="text-slate-400">Team Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">100%</div>
              <div className="text-slate-400">Dedication</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">24/7</div>
              <div className="text-slate-400">Available</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20">
          <div className="flex items-center justify-center gap-6 mb-6">
            <a href="#" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center transition-colors duration-300">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center transition-colors duration-300">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center transition-colors duration-300">
              <Mail className="w-5 h-5" />
            </a>
          </div>
          <p className="text-slate-400">© 2025 Creative Studio. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;