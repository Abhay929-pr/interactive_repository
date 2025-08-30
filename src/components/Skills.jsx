import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skills = [
    { name: "Python", icon: "🐍", category: "Programming" },
    { name: "SQL", icon: "🗄️", category: "Database" },
    { name: "AWS", icon: "☁️", category: "Cloud" },
    { name: "Docker", icon: "🐳", category: "DevOps" },
    { name: "React.js", icon: "⚛️", category: "Frontend" },
    { name: "Power BI", icon: "📊", category: "Analytics" },
    { name: "Tableau", icon: "📈", category: "Visualization" },
    { name: "Apache Kafka", icon: "📡", category: "Streaming" },
    { name: "ETL Pipelines", icon: "🔗", category: "Data Engineering" },
    { name: "NLP", icon: "🧠", category: "AI/ML" },
    { name: "Spark", icon: "⚡", category: "Big Data" },
    { name: "Hadoop", icon: "🐘", category: "Big Data" },
    { name: "Kubernetes", icon: "⚓", category: "DevOps" },
    { name: "TensorFlow", icon: "🔬", category: "AI/ML" },
    { name: "Pandas", icon: "🐼", category: "Data Science" },
    { name: "NumPy", icon: "🔢", category: "Data Science" }
  ]

  const MarqueeRow = ({ skills, direction = "left", delay = 0 }) => (
    <motion.div
      initial={{ x: direction === "left" ? "0%" : "-100%" }}
      animate={{ x: direction === "left" ? "-100%" : "0%" }}
      transition={{
        duration: 30,
        repeat: Infinity,
        ease: "linear",
        delay
      }}
      className="flex items-center space-x-8 whitespace-nowrap"
    >
      {[...skills, ...skills].map((skill, index) => (
        <motion.div
          key={`${skill.name}-${index}`}
          whileHover={{ scale: 1.1, y: -5 }}
          className="flex flex-col items-center space-y-2 p-4 glass-effect rounded-xl min-w-[120px]"
        >
          <div className="text-3xl">{skill.icon}</div>
          <span className="text-sm font-medium text-white">{skill.name}</span>
          <span className="text-xs text-primary/70">{skill.category}</span>
        </motion.div>
      ))}
    </motion.div>
  )

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            The Toolkit
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-white/70 max-w-3xl mx-auto"
          >
            A comprehensive collection of technologies and tools I use to build innovative data solutions
          </motion.p>
        </motion.div>

        {/* Skills Marquee Container */}
        <div className="relative">
          {/* First Row - Left to Right */}
          <div className="overflow-hidden mb-8">
            <MarqueeRow skills={skills.slice(0, 5)} direction="right" delay={0} />
          </div>

          {/* Second Row - Right to Left */}
          <div className="overflow-hidden mb-8">
            <MarqueeRow skills={skills.slice(5, 10)} direction="left" delay={2} />
          </div>

          {/* Third Row - Left to Right */}
          <div className="overflow-hidden">
            <MarqueeRow skills={skills.slice(10, 15)} direction="right" delay={4} />
          </div>
        </div>

        {/* Skills Categories */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-semibold text-white mb-8">Expertise Areas</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Data Engineering", count: 4, color: "from-blue-500 to-cyan-500" },
              { name: "Machine Learning", count: 3, color: "from-purple-500 to-pink-500" },
              { name: "Cloud & DevOps", count: 3, color: "from-green-500 to-emerald-500" },
              { name: "Data Visualization", count: 2, color: "from-orange-500 to-red-500" }
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="p-6 glass-effect rounded-xl hover-lift"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${category.color} mx-auto mb-4 flex items-center justify-center`}>
                  <span className="text-2xl text-white font-bold">{category.count}</span>
                </div>
                <h4 className="text-lg font-semibold text-white">{category.name}</h4>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-accent-secondary text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
          >
            See My Projects
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>

      {/* Background Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-accent-secondary/5 rounded-full blur-3xl" />
      </motion.div>
    </section>
  )
}

export default Skills
