import React from "react";

import { motion } from "framer-motion";

function Skills() {
  return (
    <motion.div className="skills"
      initial={{opacity:0,y:50}}
      animate={{opacity:1,y:0}}>

      <h1>Skills</h1>

      <div className="skills-container">
        <div className="skill-card">React</div>
        <div className="skill-card">JavaScript</div>
        <div className="skill-card">CSS</div>
        <div className="skill-card">HTML</div>
      </div>
    </motion.div>
  );
}

export default Skills;