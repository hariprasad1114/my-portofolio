import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    id: 1,
    title: 'Asha Ai',
    description: 'An AI-Chatbot that you question to chabot.',
    tags: ['Python', 'TensorFlow', 'React', 'FastAPI'],
    category: 'AI',
    gradient: '',
    link: 'ashaai-student-helper.vercel.app',
    github: 'https://github.com/hariprasad1114/ashaai-student-helper',
  },
  {
    id: 2,
    title: '3D Portfolio Builder',
    description: 'A no-code platform for creating immersive 3D portfolio websites. Drag-and-drop interface with real-time preview and WebGL optimization.',
    tags: ['Three.js', 'React', 'Node.js', 'MongoDB'],
    category: 'Web',
    gradient: 'from-[#00d4ff] to-[#0099ff]',
    link: '#',
    github: 'https://github.com/hariprasad1114',
  },
  {
    id: 3,
    title: 'FileNext',
    description: 'The real time web app that you can upload you projects and files and make them also a share ',
    tags: ['Next.js', 'TypeScript', 'GraphQL', 'WebSocket'],
    category: 'Website',
    gradient: 'from-[#ffd700] to-[#ff8c00]',
    link: 'https://j6ilexow2nxfu.mocha.app/',
    github: 'https://github.com/hariprasad1114/FileNext',
  },
  {
    id: 4,
    title: 'EcoSense IoT',
    description: 'Smart home environmental monitoring system with air quality sensors, energy tracking, and machine learning for predictive maintenance.',
    tags: ['Python', 'React Native', 'AWS IoT', 'TensorFlow'],
    category: 'IoT',
    gradient: 'from-[#00ff88] to-[#00cc66]',
    link: '#',
    github: 'https://github.com/hariprasad1114',
  },
];

const categories = ['All', 'AI', 'Web', 'Fintech', 'IoT'];

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of projects that showcase my skills and passion for building impactful solutions.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-[0_0_20px_hsl(187_100%_50%/0.4)]'
                  : 'glass-card text-muted-foreground hover:text-foreground hover:border-primary/50'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
              className="group"
            >
              <div className="glass-card overflow-hidden hover-glow h-full">
                {/* Gradient header */}
                <div
                  className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-background/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={hoveredProject === project.id ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                      className="text-6xl opacity-30"
                    >
                      {project.category === 'AI' && '🤖'}
                      {project.category === 'Web' && '🌐'}
                      {project.category === 'Fintech' && '📊'}
                      {project.category === 'IoT' && '🏠'}
                    </motion.div>
                  </div>
                  
                  {/* Overlay links */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4"
                  >
                    <Button variant="glass" size="icon" asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </Button>
                    <Button variant="glass" size="icon" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-5 h-5" />
                      </a>
                    </Button>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-md bg-secondary text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button variant="heroOutline" size="lg">
            View All Projects
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
