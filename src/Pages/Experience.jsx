import React from "react";


import { motion } from "framer-motion";

function Experience() {
  return (
    <motion.div className="experience"
      initial={{opacity:0,y:-50}}
      animate={{opacity:1,y:100}}>

      <h1>Experience</h1>

      <div className="timeline">
        <div className="timeline-item">
          <h3>Frontend Intern</h3>
          <p>Worked on React UI</p>
        </div>

        <div className="timeline-item">
          <h3>Training</h3>
          <p>Learned frontend development</p>
        </div>
      </div>
    </motion.div>
  );
}

export default Experience;