import React, { useState } from "react";
import { motion } from "framer-motion";

const services = [
  "New Water Plant Project Consultation",
  "Existing Plant Upgradation",
  "Machinery Sourcing",
  "Technical Support",
  "Buy-back Integration",
  "Channel Partner/Buyer Identification"
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, type: "spring" }
  })
};

const Hindhusthan: React.FC = () => {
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
    <div style={{ maxWidth: 800, margin: "40px auto", padding: 24, background: "#fff", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ borderBottom: "2px solid #1976d2", marginBottom: 24, paddingBottom: 12 }}
      >
        <h1 style={{ color: "#1976d2", margin: 0 }}>SIRPRA Collaboration with Hindustan Machines – Faridabad</h1>
      </motion.header>
      <motion.section
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <p>
          We are pleased to announce that <strong>SIRPRA</strong> has entered into a strategic collaboration with <strong>Hindustan Machines – Faridabad</strong>, a leading name in industrial machinery and turnkey solutions.
        </p>
        <p>
          As part of this collaboration, SIRPRA will operate as the:
        </p>
        <h2 style={{ color: "#1976d2", fontSize: 20, marginTop: 24 }}>South India Manager – Water Project Consultant</h2>
        <h3 style={{ marginTop: 16 }}>Key Responsibilities:</h3>
        <ul>
          <li>Supporting new water plant projects with modern technology solutions</li>
          <li>Assisting in the upgradation of existing water plants across South India</li>
          <li>Providing consultation, project planning, and vendor coordination</li>
          <li>Acting as the bridge between manufacturers and project owners</li>
          <li>Identifying channel partners and buyers for buy-back agreements and end-to-end project execution</li>
        </ul>
        <div style={{ margin: "32px 0", padding: 20, background: "#e3f2fd", borderRadius: 6 }}>
          <h3 style={{ margin: 0, color: "#1565c0" }}>💡 Are You Planning a Water Project?</h3>
          <p style={{ margin: "12px 0 0 0" }}>
            Whether you're starting a new unit or want to upgrade your existing plant, we’re here to help with:
          </p>
          <ul>
            <li>Consultation</li>
            <li>Machinery sourcing</li>
            <li>Technical support</li>
            <li>Buy-back integration</li>
          </ul>
        </div>
        <section style={{ marginTop: 32 }}>
          <h3 style={{ color: "#1976d2" }}>For Project Inquiries or Partnership</h3>
          <p>
            <strong>Contact:</strong> Nandigama Shiva Prasad<br />
            <strong>Phone:</strong> <a href="tel:9059334443" style={{ color: "#1565c0" }}>90593 34443</a>
          </p>
        </section>
      </motion.section>

      {/* Client Approach Form */}
      <motion.section
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{
          background: "#f1f8e9",
          borderRadius: 10,
          padding: 28,
          marginTop: 40
        }}
      >
        <h2 style={{ color: "#1976d2", fontSize: 22, marginBottom: 18, textAlign: "center" }}>
          Request a Service / Project Guidance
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

export default Hindhusthan;