import React from 'react';
import { Download, Briefcase, GraduationCap } from 'lucide-react';
import resumePDF from '../components/assests/Gugulethu_NontandoMngomezulu_Resume.pdf';// Place your file in public/ or src/assets/

export function Resume() {
  const experience = [
    {
      title: 'Junior Full Stack Developer Internship',
      company: 'The ANT Capital',
      period: '2025 - Present',
      description:
        'Leading development of enterprise web applications using React, Node.js, and cloud services.',
    },
    {
      title: 'Web Developer intern',
      company: 'Prodigy Infotech',
      period: 'Oct 2025 - 20 Nov. 2025',
      description:
        'Built and maintained multiple  projects using modern web technologies and agile methodologies.',
    }
  ];

  const education = [
    {
      degree: 'Advanced Diploma: Application Development',
      institution: 'Durban University of Technology',
      period: '2023',
      description:
        'Graduated with focus on application and software development.',
    },
    {
      degree: 'National Diploma: Application Development',
      institution: 'Durban University of Technology',
      period: '2021',
      description:
        'Completed foundational studies in programming and database management.',
    },
  ];

  return (
    <section id="resume" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My <span className="text-amber-400">Resume</span>
          </h2>
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-6"></div>

          {/* ✅ Download Button */}
          <a
            href={resumePDF}
            download="Gugulethu_NontandoMngomezulu_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 text-slate-900 font-semibold rounded-lg hover:bg-amber-500 transition-all duration-200 hover:scale-105"
          >
            <Download size={20} />
            Download Full Resume
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-amber-400" size={28} />
              <h3 className="text-2xl font-semibold text-white">
                Work Experience
              </h3>
            </div>
            <div className="space-y-6">
              {experience.map((job, index) => (
                <div
                  key={index}
                  className="relative pl-8 pb-8 border-l-2 border-slate-700 last:pb-0"
                >
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-amber-400"></div>
                  <div className="bg-slate-900 rounded-lg p-6 hover:border-amber-400 border border-slate-700 transition-colors">
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {job.title}
                    </h4>
                    <p className="text-amber-400 text-sm mb-2">{job.company}</p>
                    <p className="text-gray-500 text-sm mb-3">{job.period}</p>
                    <p className="text-gray-400 text-sm">{job.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-amber-400" size={28} />
              <h3 className="text-2xl font-semibold text-white">Education</h3>
            </div>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative pl-8 pb-8 border-l-2 border-slate-700 last:pb-0"
                >
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-amber-400"></div>
                  <div className="bg-slate-900 rounded-lg p-6 hover:border-amber-400 border border-slate-700 transition-colors">
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {edu.degree}
                    </h4>
                    <p className="text-amber-400 text-sm mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-gray-500 text-sm mb-3">{edu.period}</p>
                    <p className="text-gray-400 text-sm">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ✅ PDF Resume Preview */}
        <div className="mt-16 bg-slate-900 rounded-lg p-8 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4 text-center">
            Resume Preview
          </h3>
          <div className="bg-slate-800 rounded-lg overflow-hidden h-[600px]">
            <iframe
              src={resumePDF}
              title="Gugulethu Mngomezulu Resume"
              width="100%"
              height="100%"
              className="border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
