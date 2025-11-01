import React from 'react';
import { User, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { personalInfo } from '../mock';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#121212]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tentang <span className="text-cyan-500 dark:text-cyan-400">Saya</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Description - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 dark:bg-[#1a1a1a] rounded-2xl p-8 border border-gray-200 dark:border-gray-800 h-full">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Full Stack Developer in the Making
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                {personalInfo.description}
              </p>
              
              {/* Key Points */}
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong className="text-cyan-600 dark:text-cyan-400">Backend Focus:</strong> Desain arsitektur sistem, API development, dan database optimization
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong className="text-cyan-600 dark:text-cyan-400">Frontend Skills:</strong> User interface yang responsive dan intuitif
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong className="text-cyan-600 dark:text-cyan-400">End-to-End:</strong> Dari system architecture hingga deployment
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Cards - Takes 1 column */}
          <div className="space-y-4">
            {/* Name Card */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-cyan-200 dark:border-cyan-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-cyan-500 rounded-lg">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Nama</h4>
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-medium">
                {personalInfo.name}
              </p>
            </div>

            {/* Age Card */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-cyan-200 dark:border-cyan-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-cyan-500 rounded-lg">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Usia</h4>
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-medium">
                {personalInfo.age} Tahun
              </p>
            </div>

            {/* Education Card */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-cyan-200 dark:border-cyan-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-cyan-500 rounded-lg">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Pendidikan</h4>
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-medium">
                {personalInfo.background}
              </p>
            </div>

            {/* Location Card */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-cyan-200 dark:border-cyan-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-cyan-500 rounded-lg">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Status</h4>
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-medium">
                Aktif mencari peluang magang & freelance
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;