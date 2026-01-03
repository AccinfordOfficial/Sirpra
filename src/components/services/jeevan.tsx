import React, { useState } from "react";
import { motion } from "framer-motion";

// Replace with your actual image path


const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.18, duration: 0.7, type: "spring" }
  })
};

const EmmadiSilver: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Handle form submission (API call, etc.)
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f8fafc 0%, #e3eafc 100%)",
      paddingBottom: 40
    }}>
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        style={{
          maxWidth: 950,
          margin: "0 auto",
          background: "#fff",
          borderRadius: 18,
          boxShadow: "0 4px 24px rgba(30, 136, 229, 0.10)",
          overflow: "hidden",
          marginTop: 48
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          style={{
            width: "100%",
            height: 280,
            background: "#e0e0e0",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <img
            src='../../emmadisilver.png'
            alt="Emmadi Silver Jewellery"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center"
            }}
          />
        </motion.div>
        <div style={{ padding: "36px 32px 32px 32px" }}>
          <motion.header
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{ borderBottom: "2px solid #bdbdbd", marginBottom: 28, paddingBottom: 16 }}
          >
            <h1 style={{ color: "#7b5e2e", margin: 0, fontWeight: 700, fontSize: 30, letterSpacing: 1 }}>
              SIRPRA Collaboration with Emmadi Silver Jewellery
            </h1>
          </motion.header>

          {/* Company Description */}
          <motion.section
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <h2 style={{ color: "#a1887f", fontWeight: 600, fontSize: 22, marginBottom: 10 }}>
              About Emmadi Silver Jewellery
            </h2>
            <p style={{ color: "#444", fontSize: 17, marginBottom: 18 }}>
              <strong>Emmadi Silver Jewellery</strong> is a renowned name in the world of fine silver craftsmanship. With a legacy of excellence, Emmadi offers a wide range of exquisitely designed silver ornaments and artefacts, blending traditional artistry with contemporary elegance. Their commitment to purity, authenticity, and customer satisfaction has made them a trusted destination for silver jewellery lovers across India.
            </p>
          </motion.section>

          {/* Collaboration Details */}
          <motion.section
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <p style={{ fontSize: 18, color: "#444" }}>
              We are proud to announce that <strong>SIRPRA</strong> has officially collaborated with <strong>Emmadi Silver Jewellery</strong> as the <span style={{ color: "#7b5e2e", fontWeight: 600 }}>IBC – HEAD (Independent Business Consultant)</span>.
            </p>
            <ul style={{ marginLeft: 20, marginBottom: 24, color: "#333", fontSize: 17 }}>
              <li>Developing and managing IBC networks across all company branches PAN-India</li>
              <li>Providing training, support, and growth opportunities for Independent Business Consultants</li>
              <li>Empowering individuals to earn through sales, referrals, and promotions within the silver jewellery sector</li>
            </ul>
          </motion.section>

          {/* Invitation */}
          <motion.section
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <div style={{
              background: "linear-gradient(90deg, #fffde7 60%, #ffe0b2 100%)",
              borderRadius: 8,
              padding: 24,
              margin: "32px 0"
            }}>
              <h3 style={{ color: "#7b5e2e", margin: 0, fontWeight: 600, fontSize: 20 }}>
                Interested in Becoming an IBC?
              </h3>
              <p style={{ margin: "12px 0 0 0", color: "#444", fontSize: 17 }}>
                If you are passionate about silver jewellery, business networking, or building an additional income stream —<br />
                <strong>We invite you to associate with Emmadi Silver Jewellery as an Independent Business Consultant.</strong>
              </p>
              <p style={{ margin: "10px 0 0 0", color: "#7b5e2e", fontWeight: 500 }}>
                Please fill the registration form to get started.
              </p>
            </div>
          </motion.section>

          {/* Registration Form */}
          <motion.section
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <div style={{
              background: "#f5faff",
              borderRadius: 10,
              padding: 28,
              boxShadow: "0 2px 8px rgba(123, 94, 46, 0.08)",
              marginBottom: 24
            }}>
              <h3 style={{ color: "#7b5e2e", marginBottom: 18, fontWeight: 600 }}>IBC Registration Form</h3>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{ color: "#388e3c", fontWeight: 600, fontSize: 18 }}
                >
                  Thank you for registering! We will contact you soon.
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ display: "flex", gap: 16 }}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      style={{
                        flex: 1,
                        padding: 10,
                        borderRadius: 5,
                        border: "1px solid #bdbdbd",
                        fontSize: 16
                      }}
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      style={{
                        flex: 1,
                        padding: 10,
                        borderRadius: 5,
                        border: "1px solid #bdbdbd",
                        fontSize: 16
                      }}
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    required
                    style={{
                      padding: 10,
                      borderRadius: 5,
                      border: "1px solid #bdbdbd",
                      fontSize: 16
                    }}
                  />
                  <textarea
                    name="message"
                    placeholder="Message (optional)"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    style={{
                      padding: 10,
                      borderRadius: 5,
                      border: "1px solid #bdbdbd",
                      fontSize: 16
                    }}
                  />
                  <motion.button
                    whileHover={{ scale: 1.04, background: "linear-gradient(90deg, #a1887f 60%, #ffe0b2 100%)" }}
                    type="submit"
                    style={{
                      background: "linear-gradient(90deg, #7b5e2e 60%, #ffe0b2 100%)",
                      color: "#fff",
                      border: "none",
                      borderRadius: 5,
                      padding: "12px 0",
                      fontSize: 18,
                      fontWeight: 600,
                      cursor: "pointer",
                      boxShadow: "0 2px 6px rgba(123, 94, 46, 0.08)",
                      transition: "background 0.2s"
                    }}
                  >
                    Register Now
                  </motion.button>
                </form>
              )}
            </div>
          </motion.section>

          {/* Contact Section */}
          <motion.section
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <div style={{ marginTop: 18, textAlign: "center" }}>
              <h4 style={{ color: "#7b5e2e", marginBottom: 6, fontWeight: 600 }}>For more information:</h4>
              <div style={{ fontSize: 18, color: "#333" }}>
                <strong>Nandigama Shiva Prasad</strong><br />
                <a href="tel:9059334443" style={{ color: "#a1887f", textDecoration: "none", fontWeight: 500 }}>90593 34443</a>
              </div>
              <div style={{ marginTop: 18, color: "#7b5e2e", fontWeight: 600, fontSize: 18 }}>
                Let’s Create – Connect – Collaborate with Emmadi through the SIRPRA IBC platform.
              </div>
            </div>
          </motion.section>
        </div>
      </motion.div>
    </div>
  );
};

export default EmmadiSilver;