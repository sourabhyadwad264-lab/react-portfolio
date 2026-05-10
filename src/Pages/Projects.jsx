import React from "react";

import { motion } from "framer-motion";

function Projects() {
  return (
    <motion.div className="projects"
      initial={{opacity:0,y:50}}
      animate={{opacity:1,y:0}}>

      <h1>Projects</h1>

      <div className="project-container">
        <div className="project-card">
          <h3>Weather App</h3>
          <p>Real-time weather using API</p>
        </div>

        <div className="project-card">
          <h3>Portfolio</h3>
          <p>Modern portfolio using React</p>
        </div>
      </div>
    </motion.div>
  );
}

export default Projects;