import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-slate-950 py-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <div className="text-gray-400 text-sm text-center md:text-left">
            <p className="flex items-center gap-1 justify-center md:justify-start">
              © {2025} Gugulethu Mngomezulu. Made with{' '}
              <Heart size={16} className="text-amber-400" /> using React &
              Tailwind
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a href="https://github.com/gugulethu-mngomezulu" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors duration-200" aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/gugulethu-mngomezulu-9a6135246/?msgControlName=view_message_button&msgConversationId=2-ZjgyYjYzMTAtYTYyMS00Y2UwLWIxNGQtOTU3YjNjMzBiNjQ0XzAxMw%3D%3D&msgOverlay=true" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors duration-200" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="mailto:nonthandogugulethu@gmail.com" className="text-gray-400 hover:text-amber-400 transition-colors duration-200" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>;
}