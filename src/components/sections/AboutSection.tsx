import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Rocket, Palette, Brain } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: '1.5+ Years',
    description: 'Building web applications',
  },
  {
    icon: Rocket,
    title: '30+ Projects',
    description: 'Successfully delivered',
  },
  {
    icon: Palette,
    title: 'UI/UX Focus',
    description: 'Design-driven development',
  },
  {
    icon: Brain,
    title: 'AI Enthusiast',
    description: 'ML & Deep Learning',
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Crafting Digital <span className="gradient-text">Experiences</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            I'm a passionate developer who loves turning complex problems into elegant solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-10 hover-glow"
          >
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                My journey began with curiosity about how things work on the web. 
                What started as simple HTML pages evolved into a deep passion for 
                creating immersive, interactive experiences.
              </p>
              <p>
                Today, I specialize in <span className="text-primary font-medium">React</span>, 
                <span className="text-primary font-medium"> Three.js</span>, and 
                <span className="text-primary font-medium"> AI/ML integration</span>. 
                I believe great software is a perfect blend of functionality and aesthetics.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, 
                contributing to open-source projects, or experimenting with generative art.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-border/50">
              <div className="flex flex-wrap gap-3">
                {['React', 'TypeScript', 'Three.js', 'Node.js', 'Python', 'AI/ML'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 text-center hover-glow cursor-pointer group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
