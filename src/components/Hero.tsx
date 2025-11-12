import React from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import profileImage from '../components/assests/profile.jpg'; // Import from assets

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 pt-16 text-center px-4 sm:px-6 lg:px-8"
    >
      {/* Profile Image */}
      <div className="mb-8 animate-fade-in">
        <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-amber-600 p-1">
          <img
            src={profileImage} // Use imported image
            alt="Gugulethu Mngomezulu"
            className="w-full h-full rounded-full object-cover border-4 border-slate-800"
          />
        </div>
      </div>

      {/* Name and Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up">
        Hi, I'm <span className="text-amber-400">Gugulethu Mngomezulu</span>
      </h1>
      <p className="text-xl sm:text-2xl text-gray-300 mb-6 animate-fade-in-up animation-delay-200">
        Full Stack Developer | Software Engineer
      </p>

      {/* Description */}
      <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg leading-relaxed animate-fade-in-up animation-delay-400">
        Passionate about building scalable web applications and solving complex
        problems. Experienced in modern web technologies including React,
        TypeScript, Node.js, and cloud platforms. I love turning ideas into
        reality through clean, efficient code.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up animation-delay-600">
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center justify-center px-8 py-3 bg-amber-400 text-slate-900 font-semibold rounded-lg hover:bg-amber-500 transition-all duration-200 hover:scale-105 shadow-lg"
        >
          <Download size={20} className="mr-2" />
          Download Resume
        </a>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact')?.scrollIntoView({
              behavior: 'smooth',
            });
          }}
          className="inline-flex items-center justify-center px-8 py-3 border-2 border-amber-400 text-amber-400 font-semibold rounded-lg hover:bg-amber-400 hover:text-slate-900 transition-all duration-200 hover:scale-105"
        >
          Get In Touch
        </a>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-6 animate-fade-in-up animation-delay-800">
        <a
          href="https://github.com/gugulethu-mngomezulu"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
        >
          <Github size={28} />
        </a>
        <a
          href="https://www.linkedin.com/in/gugulethu-mngomezulu-9a6135246/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
        >
          <Linkedin size={28} />
        </a>
        <a
          href="mailto:nonthandogugulethu@gmail.com"
          className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
        >
          <Mail size={28} />
        </a>
      </div>
    </section>
  );
}
