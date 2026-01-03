import React, { useState } from "react";
import { motion } from "framer-motion";

const services = [
  "Natural & Organic Product Supply",
  "Vendor Engagement & Distribution",
  "Eco-Friendly Product Promotion",
  "Sales, Marketing & Vendor Activation",
  "Retail & B2B Partnerships",
  "Awareness Drives & Training Programs"
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, type: "spring" }
  })
};

const Grasp: React.FC = () => {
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
          borderBottom: "3px solid #388e3c",
          marginBottom: 32,
          paddingBottom: 18
        }}
      >
        <h1
          style={{
            color: "#388e3c",
            margin: 0,
            fontSize: 32,
            letterSpacing: 1
          }}
        >
          SIRPRA Collaboration with GRASP
        </h1>
      </motion.header>

      {/* About GRASP Section */}
      <motion.section
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{ marginBottom: 40 }}
      >
        <h2 style={{ color: "#2e7d32", fontSize: 26 }}>About GRASP</h2>
        <p style={{ fontSize: 18, color: "#333", marginTop: 12 }}>
          <strong>GRASP (Green Resource & Sustainable Products)</strong> is dedicated to promoting natural, organic, and eco-friendly products. With a mission to foster sustainable living, GRASP leads the way in product innovation, vendor engagement, and environmental awareness, making a positive impact on communities and the planet.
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
          background: "#f1f8e9",
          borderRadius: 10,
          padding: 28
        }}
      >
        <h2 style={{ color: "#388e3c", fontSize: 24 }}>
          SIRPRA Collaboration with GRASP – Natural Products Division
        </h2>
        <p>
          We are pleased to announce that <strong>SIRPRA</strong> has entered into a strategic partnership with <strong>GRASP (Green Resource & Sustainable Products)</strong> to jointly operate and manage all business activities.
        </p>
        <p>
          As part of this collaboration, SIRPRA will serve as an official business partner, actively contributing to operations, outreach, marketing, and expansion initiatives.
        </p>
        <h3 style={{ color: "#388e3c", marginTop: 18 }}>Key Focus Areas:</h3>
        <ul style={{ fontSize: 17, marginLeft: 20 }}>
          <li>Co-managing product development, vendor engagement, and distribution</li>
          <li>Promoting GRASP’s natural, organic, and eco-friendly products</li>
          <li>Leading sales, marketing, and vendor activation programs</li>
          <li>Facilitating retail and B2B partnerships across regions</li>
          <li>Organizing awareness drives, exhibitions, and training programs for eco-conscious living</li>
        </ul>
      </motion.section>

      {/* Client Approach Form */}
      <motion.section
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{
          background: "#e8f5e9",
          borderRadius: 10,
          padding: 28
        }}
      >
        <h2 style={{ color: "#388e3c", fontSize: 22, marginBottom: 18, textAlign: "center" }}>
          Request a Service from GRASP
        </h2>
        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", color: "#2e7d32", fontSize: 20 }}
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
                background: "#388e3c",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                fontSize: 18,
                fontWeight: 600,
                cursor: "pointer"
              }}
              whileHover={{ scale: 1.04, backgroundColor: "#2e7d32" }}
            >
              Submit Request
            </motion.button>
          </motion.form>
        )}
      </motion.section>
    </div>
  );
};

export default Grasp;