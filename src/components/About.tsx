import React from 'react';
export function About() {
  const skills = [{
    category: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS']
  }, {
    category: 'Backend',
    items: ['Node.js', 'Express', 'ASP.NET ', 'C#', 'Python']
  }, {
    category: 'Database',
    items: ['MongoDB', 'SQL Server', 'Firebase']
  }, {
    category: 'Tools & Others',
    items: ['Git', 'AWS', 'Azure', 'REST APIs']
  }];
  return <section id="about" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About <span className="text-amber-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-amber-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-white mb-4">Who I Am</h3>
            <p className="text-gray-300 leading-relaxed">
              I'm a passionate full-stack developer with expertise in building
              modern web applications. With a strong foundation in both frontend
              and backend technologies, I create seamless user experiences
              backed by robust server-side solutions.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My journey in software development has equipped me with a diverse
              skill set spanning multiple programming languages, frameworks, and
              tools. I'm constantly learning and adapting to new technologies to
              deliver cutting-edge solutions.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I believe in writing clean, maintainable code and following best
              practices. Whether it's building responsive UIs, designing RESTful
              APIs, or optimizing database queries, I approach every challenge
              with enthusiasm and attention to detail.
            </p>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">
              Technical Skills
            </h3>
            <div className="space-y-6">
              {skills.map(skillGroup => <div key={skillGroup.category} className="bg-slate-900 rounded-lg p-6">
                  <h4 className="text-amber-400 font-semibold mb-3">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map(skill => <span key={skill} className="px-3 py-1 bg-slate-800 text-gray-300 rounded-full text-sm border border-slate-700 hover:border-amber-400 hover:text-amber-400 transition-colors duration-200">
                        {skill}
                      </span>)}
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
}