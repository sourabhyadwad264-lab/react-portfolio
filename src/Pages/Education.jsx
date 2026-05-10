import React from "react";

import { motion } from "framer-motion";

function Education() {
  return (
    <motion.div className="education"
      initial={{opacity:0,y:0}}
      animate={{opacity:1,y:0}}>

      <h1 id="edu">Education</h1>

      <div className="edu-container">
        <div className="edu-card">
          <h3>Bachelor of Engineering</h3>
          <p>Mechanical Engineering</p>
          <p>2016-2020</p>
          <p>MS Bidve Engineering College,Latur</p>
        </div>

        <div className="edu-card">
          <h3>HSC 12th Grade</h3>
          <p>2015-2016</p>
          <p>MBCL,Latur</p>
        </div>

        <div className="edu-card">
          <h3>SSC 10th Grade</h3>
             <p>2013-2014</p>
             <p>Baswanappa Wale New English Medium School,Latur</p>
        </div>
      </div>
    </motion.div>
  );
}

export default Education;