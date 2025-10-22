import * as React from "react"
import Layout from "../components/Layout"
import { ChevronDown, ChevronRight, Atom, Beaker, Microscope, PieChart } from "lucide-react"
import { motion } from "framer-motion"
import CoursePricingSection from "../components/CoursePricingSection"

// =============================
// Science-themed Highlight Carousel
// =============================
const scienceHighlights = [
  {
    icon: <Atom size={28} />,
    title: "Physics Basics",
    desc: "Motion, forces, energy, and laws of physics.",
    color: "linear-gradient(135deg, #6f86d6, #48c6ef)",
  },
  {
    icon: <Beaker size={28} />,
    title: "Chemistry Basics",
    desc: "Atoms, molecules, reactions, and lab techniques.",
    color: "linear-gradient(135deg, #84fab0, #8fd3f4)",
  },
  {
    icon: <Microscope size={28} />,
    title: "Biology Fundamentals",
    desc: "Cells, organisms, and life processes.",
    color: "linear-gradient(135deg, #f6d365, #fda085)",
  },
  {
    icon: <PieChart size={28} />,
    title: "Statistics in Science",
    desc: "Data collection, analysis, and probability concepts.",
    color: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
  },
]

const HighlightCarousel = () => {
  const [isPaused, setIsPaused] = React.useState(false)

  return (
    <div
      style={{
        overflow: "hidden",
        position: "relative",
        width: "100%",
        margin: "2rem 0",
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          duration: 28,
          ease: "linear",
          repeatDelay: isPaused ? Infinity : 0,
        }}
        style={{
          display: "flex",
          gap: "1.5rem",
          width: "max-content",
        }}
      >
        {[...scienceHighlights, ...scienceHighlights].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03 }}
            style={{
              background: item.color,
              color: "#fff",
              minWidth: "300px",
              borderRadius: "14px",
              padding: "1.5rem",
              boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              flexShrink: 0,
            }}
          >
            <div style={{ marginBottom: "0.65rem" }}>{item.icon}</div>
            <h3 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem" }}>{item.title}</h3>
            <p style={{ fontSize: "0.95rem", opacity: 0.95 }}>{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

// =============================
// Science Course Page
// =============================
const modules = [
  {
    title: "Scientific Method & Measurement",
    shortDescription: "Understanding experiments, data, and units.",
    sections: [
      { title: "Scientific Method", description: "Hypothesis, experiments, observation, and conclusion." },
      { title: "Units & Measurement", description: "SI units, precision, accuracy, and error analysis." },
    ],
  },
  {
    title: "Physics Basics",
    shortDescription: "Motion, forces, energy fundamentals.",
    sections: [
      { title: "Kinematics", description: "Motion in one and two dimensions, speed, velocity, acceleration." },
      { title: "Forces & Newton's Laws", description: "Understanding forces, free-body diagrams, and dynamics." },
    ],
  },
  {
    title: "Chemistry Fundamentals",
    shortDescription: "Atoms, molecules, and basic reactions.",
    sections: [
      { title: "Atomic Structure", description: "Protons, neutrons, electrons, and atomic models." },
      { title: "Chemical Reactions", description: "Balancing equations and reaction types." },
    ],
  },
  {
    title: "Biology Fundamentals",
    shortDescription: "Cell structure, organisms, and life processes.",
    sections: [
      { title: "Cell Biology", description: "Cell organelles, functions, and division." },
      { title: "Genetics Basics", description: "DNA, genes, inheritance, and traits." },
    ],
  },
]

const ScienceCoursePage = () => {
  const [openModules, setOpenModules] = React.useState({})
  const [openSections, setOpenSections] = React.useState({})
  const [showModal, setShowModal] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
  })

  const toggleModule = (index) =>
    setOpenModules((prev) => ({ ...prev, [index]: !prev[index] }))

  const toggleSection = (mIndex, sIndex) =>
    setOpenSections((prev) => ({
      ...prev,
      [`${mIndex}-${sIndex}`]: !prev[`${mIndex}-${sIndex}`],
    }))

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await fetch("http://localhost:1337/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: formData }),
      })
      setSubmitted(true)
      setFormData({ name: "", email: "", phone: "", interest: "" })
    } catch (err) {
      setSubmitted(true)
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setSubmitted(false)
  }

  return (
    <Layout>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "3rem" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", backgroundColor: "#f7fafc", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
          <div style={{ flex: 1, minWidth: "300px", textAlign: "left" }}>
            <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Foundations of Science</h1>
            <p style={{ fontSize: "1.05rem", color: "#333" }}>
              Introductory course covering Physics, Chemistry, and Biology with practical applications and scientific thinking.
            </p>
            <button
              onClick={() => setShowModal(true)}
              style={{ marginTop: "1.5rem", padding: "0.75rem 1.5rem", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "6px", fontSize: "1rem", cursor: "pointer" }}
            >
              Enquire Now
            </button>
          </div>
          <div style={{ flex: 1, minWidth: "300px" }}>
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/4RixMPF4xis"
              title="Foundations of Science"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Highlight Carousel */}
        <HighlightCarousel />

        {/* Curriculum */}
        <div style={{ textAlign: "left", marginTop: "2rem" }}>
          <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Core - Curriculum</h2>
          {modules.map((module, mIndex) => (
            <div key={mIndex} style={{ border: "1px solid #ddd", borderRadius: "8px", marginBottom: "1rem", padding: "1rem", backgroundColor: "#f0f3f5" }}>
              <div onClick={() => toggleModule(mIndex)} style={{ display: "flex", justifyContent: "space-between", cursor: "pointer", alignItems: "center" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.25rem" }}>
                    <span style={{ fontWeight: "bold", marginRight: "0.5rem" }}>Module {mIndex + 1}:</span>
                    {module.title}
                  </h3>
                  <p style={{ margin: 0, color: "#555" }}>{module.shortDescription}</p>
                </div>
                {openModules[mIndex] ? <ChevronDown /> : <ChevronRight />}
              </div>

              {openModules[mIndex] && module.sections && (
                <div style={{ marginTop: "1rem", paddingLeft: "1rem" }}>
                  {module.sections.map((section, sIndex) => (
                    <div key={sIndex} onClick={() => toggleSection(mIndex, sIndex)} style={{ border: "1px solid #eee", borderRadius: "6px", marginBottom: "0.75rem", padding: "0.5rem 1rem", background: "#fff", cursor: "pointer" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <h4 style={{ margin: 0 }}>
                          <span style={{ fontWeight: "bold", marginRight: "0.5rem" }}>Section {mIndex + 1}.{sIndex + 1}:</span>
                          {section.title}
                        </h4>
                        {openSections[`${mIndex}-${sIndex}`] ? <ChevronDown /> : <ChevronRight />}
                      </div>
                      {openSections[`${mIndex}-${sIndex}`] && (
                        <p style={{ marginTop: "0.5rem", color: "#333" }}>{section.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <CoursePricingSection />

      {/* Enquiry Modal */}
      {showModal && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 }}>
          <div style={{ background: "#fff", borderRadius: "10px", padding: "2rem", width: "90%", maxWidth: "500px", textAlign: "center", position: "relative" }}>
            <button onClick={closeModal} style={{ position: "absolute", top: "10px", right: "15px", background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer" }}>×</button>
            {!submitted ? (
              <>
                <h2>Enquiry Form</h2>
                <form onSubmit={handleSubmit}>
                  {["name", "email", "phone", "interest"].map((field) => (
                    <input
                      key={field}
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      placeholder={field === "interest" ? "Interested In (e.g. Physics, Chemistry)" : `Your ${field.charAt(0).toUpperCase() + field.slice(1)}`}
                      value={formData[field]}
                      onChange={handleChange}
                      required
                      style={inputStyle}
                    />
                  ))}
                  <button type="submit" style={{ background: "#007bff", color: "#fff", border: "none", borderRadius: "6px", padding: "0.75rem", width: "100%", fontSize: "1rem", cursor: "pointer" }}>Submit</button>
                </form>
              </>
            ) : (
              <div style={{ marginTop: "1rem" }}>
                <h2 style={{ color: "#28a745" }}>✅ Thank you for your enquiry!</h2>
                <p>We’ll get back to you soon.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  )
}

const inputStyle = { width: "100%", padding: "0.75rem", marginBottom: "1rem", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" }

export default ScienceCoursePage
