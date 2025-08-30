import React, { useState } from 'react'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: "AI Clinical Co-Pilot for Sepsis Detection",
      description: "An AI agent providing early sepsis prediction to support clinical decisions.",
      tags: ["Healthcare AI", "Time-Series", "NLP", "XAI"],
      details: "Solved the critical challenge of early sepsis detection by developing an AI co-pilot. My role involved designing the system architecture, implementing time-series analysis models, and integrating explainable AI (XAI) components to ensure clinical trust.",
      github: "https://github.com/Abhay929-pr/clinical-sepsis-copilot/tree/main",
      demo: "",
      image: "https://i.postimg.cc/jw9rFH98/image.png",
      category: "Healthcare AI"
    },
    {
      id: 2,
      title: "Twitter Real-Time Sentiment Analysis",
      description: "A streaming data pipeline that processes tweets to visualize live sentiment trends.",
      tags: ["Kafka", "Docker", "NLP", "Power BI"],
      details: "Built an end-to-end streaming pipeline to capture and analyze public sentiment from Twitter. I was responsible for setting up the Kafka stream, developing the NLP sentiment module, and connecting the data feed to a live Power BI dashboard.",
      github: "https://github.com/Abhay929-pr/real-time-sentiment",
      demo: "",
      image: "https://i.postimg.cc/wtT2g1vR/image.png",
      category: "Data Pipeline"
    },
    {
      id: 3,
      title: "Reddit Retail Data Pipeline",
      description: "An ETL pipeline that ingests Reddit discussions to perform sentiment analysis on retail products.",
      tags: ["ETL", "Reddit API", "Big Data"],
      details: "Created a robust ETL process to extract valuable market insights from unstructured Reddit conversations. My work included scripting the data ingestion from Reddit's API, cleaning and transforming the text data, and implementing the sentiment analysis logic.",
      github: "https://github.com/Abhay929-pr/retail-data-pipeline",
      demo: "",
      image: "https://i.postimg.cc/V0X3yJG0/image.png",
      category: "ETL Pipeline"
    }
  ]

  const ProjectCard = ({ project, index }) => (
    <div
      className="group relative bg-gradient-to-br from-dark-light to-dark rounded-2xl overflow-hidden shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer"
      onClick={() => setSelectedProject(project)}
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary/90 text-white text-xs font-semibold rounded-full backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        
        <p className="text-white/70 text-sm mb-4 leading-relaxed">
          {project.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-2 py-1 bg-white/10 text-white/60 text-xs rounded-md backdrop-blur-sm border border-white/20"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-md">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
        
        {/* Hover Effect */}
        <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-primary font-medium text-sm">View Details</span>
          <span className="text-primary">→</span>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  )

  const ProjectModal = ({ project, onClose }) => (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-dark-light rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
          {/* Modal Header */}
          <div className="relative p-8 border-b border-white/10">
            <div className="flex items-start justify-between mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white pr-8">{project.title}</h2>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full border border-primary/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-8">
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                Project Overview
              </h3>
              <p className="text-white/80 leading-relaxed text-lg">{project.details}</p>
            </div>

            {/* Project Links */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-6 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300 text-center shadow-lg hover:shadow-primary/25"
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View on GitHub
                </div>
              </a>
              
              {project.demo && project.demo.trim() !== "" && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-4 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary hover:text-white transition-all duration-300 text-center"
                >
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
  )

  return (
    <section id="projects" className="min-h-screen py-20 bg-gradient-to-b from-dark to-black/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-6">
            <span className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">
              Selected Works
            </span>
          </div>
          
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            A showcase of my most impactful projects in data engineering and AI
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <p className="text-white/60 text-lg mb-6">Interested in working together?</p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-primary/25"
          >
            Let's Connect
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

export default Projects
