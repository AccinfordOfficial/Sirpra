import React, { useState } from "react";
import { motion } from "framer-motion";

const services = [
  "Join as Independent Business Consultant (IBC)",
  "Silver Jewellery Sales & Promotions",
  "Referral Partnership",
  "IBC Training & Support",
  "Business Networking Opportunities"
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, type: "spring" }
  })
};

const Emmadi: React.FC = () => {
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
          borderBottom: "3px solid #bdbdbd",
          marginBottom: 32,
          paddingBottom: 18
        }}
      >
        <h1
          style={{
            color: "#757575",
            margin: 0,
            fontSize: 32,
            letterSpacing: 1
          }}
        >
          SIRPRA Collaboration with Emmadi Silver Jewellery
        </h1>
      </motion.header>

      {/* About Emmadi Silver Jewellery */}
      <motion.section
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{ marginBottom: 40 }}
      >
        <h2 style={{ color: "#616161", fontSize: 26 }}>About Emmadi Silver Jewellery</h2>
        <p style={{ fontSize: 18, color: "#333", marginTop: 12 }}>
          <strong>Emmadi Silver Jewellery</strong> is a renowned name in the Indian silver jewellery sector, offering exquisite designs and quality craftsmanship. With a legacy of trust and innovation, Emmadi Silver Jewellery empowers individuals and entrepreneurs to grow through business opportunities, networking, and a rewarding Independent Business Consultant (IBC) program.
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
          background: "#f5f5f5",
          borderRadius: 10,
          padding: 28
        }}
      >
        <h2 style={{ color: "#757575", fontSize: 24 }}>
          SIRPRA Collaboration with Emmadi Silver Jewellery
        </h2>
        <p>
          We are proud to announce that <strong>SIRPRA</strong> has officially collaborated with <strong>Emmadi Silver Jewellery</strong> as the <strong>IBC – HEAD (Independent Business Consultant)</strong>.
        </p>
        <h3 style={{ color: "#616161", marginTop: 18 }}>As part of this collaboration, SIRPRA will take the lead in:</h3>
        <ul style={{ fontSize: 17, marginLeft: 20 }}>
          <li>Developing and managing IBC networks across all company branches PAN-India</li>
          <li>Providing training, support, and growth opportunities for Independent Business Consultants</li>
          <li>Empowering individuals to earn through sales, referrals, and promotions within the silver jewellery sector</li>
        </ul>
        <h3 style={{ color: "#757575", marginTop: 18 }}>Interested in Becoming an IBC?</h3>
        <p>
          If you are passionate about silver jewellery, business networking, or building an additional income stream —<br />
          We invite you to associate with Emmadi Silver Jewellery as an Independent Business Consultant!
        </p>
      </motion.section>

      {/* Client Approach Form */}
      <motion.section
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        style={{
          background: "#fffde7",
          borderRadius: 10,
          padding: 28
        }}
      >
        <h2 style={{ color: "#757575", fontSize: 22, marginBottom: 18, textAlign: "center" }}>
          Express Your Interest / Request a Service
        </h2>
        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", color: "#388e3c", fontSize: 20 }}
          >
            Thank you for reaching out!<br />
            Our team will contact you soon.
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
              <label style={{ fontWeight: 500 }}>Your Requirement / Message</label>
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
                placeholder="Describe your requirement or interest"
              />
            </motion.div>
            <motion.button
              type="submit"
              variants={fadeInUp}
              custom={4}
              style={{
                width: "100%",
                padding: 12,
                background: "#757575",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                fontSize: 18,
                fontWeight: 600,
                cursor: "pointer"
              }}
              whileHover={{ scale: 1.04, backgroundColor: "#616161" }}
            >
              Submit
            </motion.button>
          </motion.form>
        )}
      </motion.section>
    </div>
  );
};

export default Emmadi;