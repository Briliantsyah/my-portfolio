import React from 'react';
import { ArrowRight, Send } from 'lucide-react';
import { personalInfo } from '../mock';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-[#0a0a0a] dark:to-[#121212]">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 rounded-full text-sm font-medium">
                {personalInfo.background}
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
              {personalInfo.headline}
              <span className="block text-cyan-500 dark:text-cyan-400 mt-2">
                {personalInfo.title}
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Membangun aplikasi web end-to-end dengan fokus pada arsitektur yang solid dan user experience yang intuitif.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="group px-8 py-4 bg-cyan-500 hover:bg-cyan-600 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center gap-2"
              >
                Lihat Proyek Utama
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="group px-8 py-4 bg-transparent border-2 border-gray-300 dark:border-gray-700 hover:border-cyan-500 dark:hover:border-cyan-400 text-gray-900 dark:text-white rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              >
                Kirim Pesan
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-500 dark:text-cyan-400">4+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Proyek</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-500 dark:text-cyan-400">15+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Tech Stack</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-500 dark:text-cyan-400">2+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Tahun Coding</div>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Image Placeholder */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-cyan-500/20 dark:bg-cyan-500/10 rounded-3xl blur-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-cyan-500/20 dark:bg-cyan-500/10 rounded-3xl blur-3xl"></div>
              
              {/* Profile Image Container */}
              <div className="relative z-10 w-80 h-80 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900 rounded-3xl flex items-center justify-center border-4 border-cyan-500/30 shadow-2xl">
                <div className="text-center space-y-4">
                  <div className="w-32 h-32 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center">
                    <span className="text-6xl font-bold text-cyan-500">B</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium px-8">
                    [Foto Profil Profesional]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;