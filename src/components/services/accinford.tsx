import React from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, type: "spring" }
  })
};

const Accinford: React.FC = () => {
  return (
    <div
      style={{
        maxWidth: 900,
        margin: "40px auto",
        padding: 32,
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 4px 24px rgba(0,0,0,0.10)"
      }}
    >
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          borderBottom: "3px solid #1976d2",
          marginBottom: 32,
          paddingBottom: 18
        }}
      >
        <h1
          style={{
            color: "#1976d2",
            margin: 0,
            fontSize: 32,
            letterSpacing: 1
          }}
        >
          SIRPRA x Accinford Technologies Private Limited
        </h1>
        <p style={{ color: "#333", fontSize: 18, marginTop: 8 }}>
          Empowering Digital Transformation & Innovation
        </p>
      </motion.header>

      {/* About Accinford Section */}
      <motion.section
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{ marginBottom: 40 }}
      >
        <h2 style={{ color: "#1565c0", fontSize: 26 }}>About Accinford Technologies</h2>
        <p style={{ fontSize: 18, color: "#333", marginTop: 12 }}>
          <strong>Accinford Technologies Private Limited</strong> is a leading provider of digital solutions and IT services, specializing in innovative technology for businesses and organizations. With expertise in application development, digital platforms, and enterprise IT, Accinford empowers clients to embrace digital transformation, streamline operations, and achieve sustainable growth in a rapidly evolving digital landscape.
        </p>
      </motion.section>

      {/* Collaboration Section */}
      <motion.section
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{
          marginBottom: 40,
          background: "#e3f2fd",
          borderRadius: 10,
          padding: 28
        }}
      >
        <h2 style={{ color: "#1976d2", fontSize: 24 }}>
          SIRPRA Collaboration with Accinford Technologies
        </h2>
        <p>
          SIRPRA is excited to announce a strategic collaboration with <strong>Accinford Technologies Private Limited</strong>, a leading provider of digital solutions and IT services. This partnership marks a significant step in our vision to enable impactful technology adoption across sectors.
        </p>
        <p>
          Through this collaboration, SIRPRA and Accinford will jointly undertake operations in the field of digital platforms, application development, and enterprise technology services to support innovation-driven growth.
        </p>
        <h3 style={{ color: "#1565c0", marginTop: 18 }}>Scope of Collaboration</h3>
        <ul style={{ fontSize: 17, marginLeft: 20 }}>
          <li>
            <strong>Digital Product Development:</strong> Jointly designing and developing cutting-edge mobile applications, web platforms, and digital tools tailored for businesses and social initiatives.
          </li>
          <li>
            <strong>Technology Deployment & Support:</strong> Managing complete IT infrastructure, backend systems, and platform scalability with ongoing technical support.
          </li>
          <li>
            <strong>UI/UX & Innovation:</strong> Focusing on user-centric design and seamless digital experiences to enhance usability and engagement.
          </li>
          <li>
            <strong>Marketing & Brand Enablement:</strong> Spearheading digital marketing, content creation, and online brand positioning strategies.
          </li>
          <li>
            <strong>B2B Technology Engagement:</strong> Driving client partnerships, software deployment across sectors, and cross-industry tech integration.
          </li>
          <li>
            <strong>Capacity Building & Training:</strong> Organizing digital literacy programs, innovation workshops, and technical upskilling sessions for startups and enterprises.
          </li>
        </ul>
      </motion.section>

      {/* Joint Vision Section */}
      <motion.section
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{
          background: "#f1f8e9",
          borderRadius: 10,
          padding: 28
        }}
      >
        <h2 style={{ color: "#388e3c", fontSize: 22 }}>A Joint Vision for Impact</h2>
        <p style={{ fontSize: 17 }}>
          Together, SIRPRA and Accinford Technologies aim to deliver reliable, future-ready solutions that bridge the gap between communities and technology. This partnership is built on mutual trust, shared innovation, and a strong commitment to digital empowerment.
        </p>
      </motion.section>
    </div>
  );
};

export default Accinford;