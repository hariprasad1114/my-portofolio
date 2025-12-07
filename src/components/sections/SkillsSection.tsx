import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const skillCategories = [
  {
    name: 'Frontend',
    color: '#00d4ff',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Three.js', level: 85 },
      { name: 'Next.js', level: 88 },
      { name: 'Tailwind CSS', level: 95 },
    ],
  },
  {
    name: 'Backend',
    color: '#ffd700',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Python', level: 85 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'GraphQL', level: 78 },
      { name: 'Docker', level: 75 },
    ],
  },
  {
    name: 'AI/ML',
    color: '#ff6b6b',
    skills: [
      { name: 'TensorFlow', level: 75 },
      { name: 'PyTorch', level: 72 },
      { name: 'OpenAI API', level: 90 },
      { name: 'LangChain', level: 80 },
      { name: 'Computer Vision', level: 70 },
    ],
  },
];

const orbitingSkills = [
  { name: 'React', icon: '⚛️', orbit: 1 },
  { name: 'TypeScript', icon: '📘', orbit: 1 },
  { name: 'Three.js', icon: '🎮', orbit: 1 },
  { name: 'Node.js', icon: '🟢', orbit: 2 },
  { name: 'Python', icon: '🐍', orbit: 2 },
  { name: 'Docker', icon: '🐳', orbit: 2 },
  { name: 'AI/ML', icon: '🤖', orbit: 3 },
  { name: 'AWS', icon: '☁️', orbit: 3 },
];

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="py-32 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">Skills</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            My Tech <span className="gradient-text">Galaxy</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A constellation of technologies I've mastered throughout my journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Orbiting visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative aspect-square max-w-[400px] mx-auto"
          >
            {/* Center core */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl shadow-[0_0_60px_hsl(187_100%_50%/0.5)]">
              💻
            </div>

            {/* Orbit rings */}
            {[1, 2, 3].map((orbit) => (
              <div
                key={orbit}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/30"
                style={{
                  width: `${orbit * 100 + 80}px`,
                  height: `${orbit * 100 + 80}px`,
                }}
              />
            ))}

            {/* Orbiting skills */}
            {orbitingSkills.map((skill, index) => {
              const orbitRadius = skill.orbit * 50 + 40;
              const angle = (index / orbitingSkills.filter(s => s.orbit === skill.orbit).length) * Math.PI * 2;
              const duration = 15 + skill.orbit * 5;
              
              return (
                <motion.div
                  key={skill.name}
                  animate={{ rotate: 360 }}
                  transition={{ duration, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-1/2 left-1/2"
                  style={{ transformOrigin: '0 0' }}
                >
                  <motion.div
                    whileHover={{ scale: 1.3 }}
                    onHoverStart={() => setHoveredSkill(skill.name)}
                    onHoverEnd={() => setHoveredSkill(null)}
                    className="absolute cursor-pointer"
                    style={{
                      left: `${Math.cos(angle + (index * Math.PI * 2) / 8) * orbitRadius}px`,
                      top: `${Math.sin(angle + (index * Math.PI * 2) / 8) * orbitRadius}px`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-xl hover:shadow-[0_0_20px_hsl(187_100%_50%/0.5)] transition-shadow">
                      {skill.icon}
                    </div>
                    {hoveredSkill === skill.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-card rounded-lg text-xs whitespace-nowrap border border-border"
                      >
                        {skill.name}
                      </motion.div>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Skill bars */}
          <div className="space-y-8">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + catIndex * 0.2 }}
              >
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.name}
                </h3>
                <div className="space-y-3">
                  {category.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.6 + catIndex * 0.2 + index * 0.1 }}
                    >
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-muted-foreground">{skill.name}</span>
                        <span className="text-sm text-primary">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: 0.8 + catIndex * 0.2 + index * 0.1 }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${category.color}, ${category.color}88)`,
                            boxShadow: `0 0 10px ${category.color}66`,
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
