import React, { useState } from 'react';
import { Target, TrendingUp, Users, Award, ArrowLeft, Mail, Linkedin, Calendar, CheckCircle, BarChart3, Lightbulb } from 'lucide-react';

const AashrayPortfolio = () => {
  const [activeMetric, setActiveMetric] = useState(0);

  const achievements = [
    { 
      year: '2024', 
      title: 'Concrete-Defect-Classification using Deep Learning', 
      desc: 'Designed and implemented a concrete defect detection system using EfficientNetB0, GANs, and transfer learning to classify defects such as spalling, honeycombing, and surface voids. Integrated a CNN for feature extraction and an SVM for void classification, achieving an overall average accuracy of 90.67%.New description',
      impact: 'Improved accuracy by 30%'},
    { 
      year: '2023', 
      title: 'SMS-Phishing-Detection', 
      desc: ' Developed a phishing detection system using TF-IDF vectorization and a Random Forest Classifier trained on 5,573 SMS/email messages, achieving 97% accuracy.',
      impact: '+40% productivity'
    },
    { 
      year: '2023', 
      title: ' Intelligent Multi-Agent Code Generation Platform', 
      desc: 'Built a multi-agent system using Langgraph that automatically generates full-stack web  applications from text descriptions. Uses 14 specialized agents (frontend, backend, database, authentication) to create complete projects with proper file structure and working code.',
      impact: '95% user satisfaction'
    },
   
  ];

  const metrics = [
    { label: 'Graduation', value: 'Pune', color: 'text-orange-500' },
    { label: 'Hometown', value: 'Indore', color: 'text-blue-500' },
    { label: 'Office', value: 'Tech Mahindra', color: 'text-green-500' },
  ];

  const skills = [
    { name: 'Python', level: 95 },
    { name: 'SAI & ML', level: 92 },
    { name: 'Agile & Scrum', level: 90 },
    { name: 'Frameworks & Tools', level: 88 },
    { name: ' Cloud & Systems', level: 93 }
  ];

  const products = [
    { 
      name: ' Introduction to Machine Learning', 
      role: 'NPTEL',
      users: ' October 2024',
    
    },
    { 
      name: 'Data Base Mangement System', 
      role: 'NPTEL', 
      users: ' October 2023',
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-orange-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <a href="/" className="flex items-center gap-2 text-slate-600 hover:text-orange-600 transition-colors font-medium">
              <ArrowLeft className="w-5 h-5" />
              Back to Team
            </a>
            <div className="flex gap-8 text-slate-700">
              <a href="#about" className="hover:text-orange-600 transition-colors">About</a>
              <a href="#timeline" className="hover:text-orange-600 transition-colors">Timeline</a>
              <a href="#products" className="hover:text-orange-600 transition-colors">Products</a>
              <a href="#contact" className="hover:text-orange-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Professional & Clean */}
      <div className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
                <Target className="w-4 h-4" />
                Software Engineer
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Transforming Ideas into
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
                  Impactful Products
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Strategic product leader with a proven track record of delivering user-centric solutions 
                that drive business growth and customer satisfaction.
              </p>
              <div className="flex gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all">
                  View Case Studies
                </button>
                <button className="px-8 py-4 border-2 border-orange-600 text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-all">
                  Schedule Call
                </button>
              </div>
            </div>

            {/* Metrics Dashboard */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-6 h-6 text-orange-600" />
                <h3 className="text-xl font-bold text-slate-900">Places</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer"
                    onMouseEnter={() => setActiveMetric(index)}
                  >
                    <div className={`text-4xl font-bold mb-2 ${metric.color}`}>
                      {metric.value}
                    </div>
                    <div className="text-sm text-slate-600 font-medium">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-20 px-6 bg-white" id="about">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What I Bring to the Table</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A strategic mindset combined with hands-on execution to deliver products that matter
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-white border border-orange-200 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-orange-600 rounded-xl flex items-center justify-center mb-4">
                <Lightbulb className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Strategic Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                Aligning product roadmaps with business objectives while keeping user needs at the core
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-200 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Team Leadership</h3>
              <p className="text-slate-600 leading-relaxed">
                Building and empowering cross-functional teams to deliver exceptional results together
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white border border-green-200 rounded-2xl p-8 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Data-Driven Decisions</h3>
              <p className="text-slate-600 leading-relaxed">
                Leveraging analytics and user feedback to iterate and optimize product performance
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="py-20 px-6" id="timeline">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 flex items-center gap-3">
            <Calendar className="w-10 h-10 text-orange-600" />
            Career Highlights
          </h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-600 to-red-600"></div>

            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <div key={index} className="relative pl-20">
                  {/* Timeline Dot */}
                  <div className="absolute left-5 top-0 w-7 h-7 bg-orange-600 rounded-full border-4 border-orange-100"></div>
                  
                  <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-xl transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-orange-600 font-bold mb-1">{achievement.year}</div>
                        <h3 className="text-2xl font-bold text-slate-900">{achievement.title}</h3>
                      </div>
                      <Award className="w-6 h-6 text-orange-600" />
                    </div>
                    <p className="text-slate-600 mb-3">{achievement.desc}</p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                      <CheckCircle className="w-4 h-4" />
                      {achievement.impact}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="py-20 px-6 bg-white" id="products">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Products I've Led</h2>
          
          <div className="grid md:grid-cols-1 gap-6">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-white to-orange-50 border border-slate-200 rounded-xl p-8 hover:shadow-xl transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span className="font-semibold">{product.role}</span>
                      <span>•</span>
                      <span>{product.users} users</span>
                      <span>•</span>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full font-semibold">
                        {product.status}
                      </span>
                    </div>
                  </div>
                  <TrendingUp className="w-8 h-8 text-orange-600" />
                </div>
                <p className="text-slate-700 font-medium">{product.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Core Competencies</h2>
          
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-slate-900">{skill.name}</span>
                    <span className="text-orange-600 font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-600 to-red-600 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-20 px-6 bg-gradient-to-br from-orange-600 to-red-600 text-white" id="contact">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Create Something Great</h2>
          <p className="text-xl mb-8 opacity-90">
            Looking for a product manager to drive your next initiative? Let's connect!
          </p>
          
          <div className="flex justify-center gap-4 mb-8">
            <a href="#" className="w-16 h-16 bg-white/20 hover:bg-white/30 backdrop-blur rounded-full flex items-center justify-center transition-all hover:scale-110">
              <Mail className="w-7 h-7" />
            </a>
            <a href="#" className="w-16 h-16 bg-white/20 hover:bg-white/30 backdrop-blur rounded-full flex items-center justify-center transition-all hover:scale-110">
              <Linkedin className="w-7 h-7" />
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-6 inline-block">
            <p className="text-sm opacity-90 mb-2">Available for</p>
            <p className="text-xl font-bold">Full-time Opportunities • Consulting • Speaking</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="py-8 px-6 bg-white border-t border-slate-200">
        <div className="container mx-auto text-center text-slate-600">
          <p>© 2025 Member Four | Software Engineer | Building products that make a difference</p>
        </div>
      </div>
    </div>
  );
};


export default AashrayPortfolio;