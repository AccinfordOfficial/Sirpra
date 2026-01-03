import React, { useState } from "react";
import { motion } from "framer-motion";

const services = [
  "Income Tax Filing & GST Compliance",
  "Company Incorporation (Private Limited, LLP, OPC)",
  "FSSAI, MSME, Trademark & ISO Registrations",
  "Startup India Registration & Compliance Advisory",
  "PAN, TAN, TDS & PF/ESI Services"
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, type: "spring" }
  })
};

const Efiling: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    requirement: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Handle form submission logic here (API call, etc.)
  };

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
          🚀 SIRPRA x 24efiling: A Strategic Alliance to Simplify Compliance & Empower Growth
        </h1>
      </motion.header>

      {/* About 24efiling Section */}
      <motion.section
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{ marginBottom: 40 }}
      >
        <h2 style={{ color: "#1565c0", fontSize: 26 }}>About 24efiling</h2>
        <p style={{ fontSize: 18, color: "#333", marginTop: 12 }}>
          <strong>24efiling</strong> is a trusted leader in tax filing, business registration, and compliance solutions. With a robust digital platform and a team of experts, 24efiling empowers individuals, startups, and enterprises to navigate the complexities of Indian compliance with ease. Their mission is to make tax, legal, and regulatory processes smarter, faster, and more accessible for all.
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
          SIRPRA Collaboration with 24efiling
        </h2>
        <p>
          We are proud to announce a dynamic collaboration between <strong>SIRPRA</strong> and <strong>24efiling</strong>, a trusted leader in tax filing, business registration, and compliance solutions. This partnership is forged with a shared vision to make business compliance smarter, faster, and more accessible for individuals, startups, and enterprises across India.
        </p>
        <h3 style={{ color: "#1565c0", marginTop: 18 }}>What This Collaboration Means</h3>
        <ul style={{ fontSize: 17, marginLeft: 20 }}>
          <li>Promote hassle-free online tax filing and business registration</li>
          <li>Enable MSMEs and entrepreneurs with legal and compliance clarity</li>
          <li>Drive awareness about government schemes and startup incentives</li>
          <li>Conduct training, workshops, and digital outreach campaigns</li>
          <li>Facilitate regional expansion and client acquisition for 24efiling</li>
        </ul>
        <h3 style={{ color: "#1565c0", marginTop: 18 }}>Key Focus Areas</h3>
        <ul style={{ fontSize: 17, marginLeft: 20 }}>
          <li>Income Tax Filing & GST Compliance</li>
          <li>Company Incorporation (Private Limited, LLP, OPC)</li>
          <li>FSSAI, MSME, Trademark & ISO Registrations</li>
          <li>Startup India Registration & Compliance Advisory</li>
          <li>PAN, TAN, TDS & PF/ESI Services</li>
        </ul>
        <h3 style={{ color: "#388e3c", marginTop: 18 }}>A Partnership That Powers Progress</h3>
        <p>
          Together, SIRPRA and 24efiling are committed to simplifying the complexities of compliance for India’s growing business ecosystem. By combining SIRPRA’s outreach capabilities with 24efiling’s platform and expertise, this collaboration will unlock new opportunities for digital India, entrepreneurship, and financial empowerment.
        </p>
      </motion.section>

      {/* Client Approach Form */}
      <motion.section
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{
          background: "#f9fbe7",
          borderRadius: 10,
          padding: 28
        }}
      >
        <h2 style={{ color: "#1976d2", fontSize: 22, marginBottom: 18, textAlign: "center" }}>
          Request a Service from 24efiling
        </h2>
        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", color: "#388e3c", fontSize: 20 }}
          >
            Thank you for your enquiry!<br />
            Our team will get in touch with you soon.
          </motion.div>
        ) : (
          <motion.form
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            onSubmit={handleSubmit}
          >
            <motion.div variants={fadeInUp} custom={0} style={{ marginBottom: 18 }}>
              <label style={{ fontWeight: 500 }}>Your Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 6,
                  border: "1px solid #bdbdbd",
                  marginTop: 6
                }}
                placeholder="Enter your name"
              />
            </motion.div>
            <motion.div variants={fadeInUp} custom={1} style={{ marginBottom: 18 }}>
              <label style={{ fontWeight: 500 }}>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 6,
                  border: "1px solid #bdbdbd",
                  marginTop: 6
                }}
                placeholder="Enter your email"
              />
            </motion.div>
            <motion.div variants={fadeInUp} custom={2} style={{ marginBottom: 18 }}>
              <label style={{ fontWeight: 500 }}>Select Service</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 6,
                  border: "1px solid #bdbdbd",
                  marginTop: 6
                }}
              >
                <option value="">-- Select a Service --</option>
                {services.map((service, idx) => (
                  <option key={idx} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </motion.div>
            <motion.div variants={fadeInUp} custom={3} style={{ marginBottom: 24 }}>
              <label style={{ fontWeight: 500 }}>Your Requirement</label>
              <textarea
                name="requirement"
                value={form.requirement}
                onChange={handleChange}
                required
                rows={4}
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 6,
                  border: "1px solid #bdbdbd",
                  marginTop: 6,
                  resize: "vertical"
                }}
                placeholder="Describe your requirement"
              />
            </motion.div>
            <motion.button
              type="submit"
              variants={fadeInUp}
              custom={4}
              style={{
                width: "100%",
                padding: 12,
                background: "#1976d2",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                fontSize: 18,
                fontWeight: 600,
                cursor: "pointer"
              }}
              whileHover={{ scale: 1.04, backgroundColor: "#1565c0" }}
            >
              Submit Request
            </motion.button>
          </motion.form>
        )}
      </motion.section>
    </div>
  );
};

export default Efiling;