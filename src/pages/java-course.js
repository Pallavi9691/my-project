import * as React from "react"
import Layout from "../components/Layout"
import { graphql, useStaticQuery } from "gatsby"
import { ChevronDown, ChevronRight, Code, Cpu, Layers, Database, Brain } from "lucide-react"
import { motion } from "framer-motion"
import CoursePricingSection from "../components/CoursePricingSection"


// =============================
// Highlight Carousel (Certisured-style)
// =============================
const highlights = [
  {
    icon: <Code size={28} />,
    title: "Core Java Concepts",
    desc: "Learn syntax, control flow, and object-oriented programming.",
    color: "linear-gradient(135deg, #007bff, #8b9294ff)",
  },
  {
    icon: <Layers size={28} />,
    title: "Collections Framework",
    desc: "Master Lists, Sets, Maps, and advanced collection utilities.",
    color: "linear-gradient(135deg, #007bff, #999ea0ff)",
  },
  {
    icon: <Cpu size={28} />,
    title: "Concurrency & Threads",
    desc: "Handle multithreading, synchronization, and parallel execution.",
    color: "linear-gradient(135deg, #007bff, #a1abadff)",
  },
  {
    icon: <Database size={28} />,
    title: "Data Streams",
    desc: "Process data with Java Streams and functional programming.",
    color: "linear-gradient(135deg, #007bff, #9eaaadff)",
  },
  {
    icon: <Brain size={28} />,
    title: "Java 17 Features",
    desc: "Learn new syntax and JVM improvements for modern applications.",
    color: "linear-gradient(135deg, #007bff, #b0b7b9ff)",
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
          duration: 25,
          ease: "linear",
          repeatDelay: isPaused ? Infinity : 0,
        }}
        style={{
          display: "flex",
          gap: "1.5rem",
          width: "max-content",
        }}
      >
        {[...highlights, ...highlights].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            style={{
              background: item.color,
              color: "#fff",
              minWidth: "280px",
              borderRadius: "16px",
              padding: "1.5rem",
              boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              flexShrink: 0,
            }}
          >
            <div style={{ marginBottom: "0.75rem" }}>{item.icon}</div>
            <h3 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem" }}>{item.title}</h3>
            <p style={{ fontSize: "0.95rem", opacity: 0.9 }}>{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

// =============================
// Main Java Course Page
// =============================
const JavaCoursePage = () => {
  // Fetch modules & sections from Strapi
  const data = useStaticQuery(graphql`
    query {
      allStrapiModule {
        nodes {
          id
          title
          shortDescription
          sections {
            id
            title
            internal{
            description
  }
          }
        }
      }
    }
  `)

  const modules = data.allStrapiModule.nodes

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
    } catch {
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
        {/* Header Section */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            flexWrap: "wrap",
            backgroundColor: "#f0f4f8",
            padding: "2rem",
            borderRadius: "12px",
            marginBottom: "2rem",
          }}
        >
          <div style={{ flex: 1, minWidth: "300px", textAlign: "left" }}>
            <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
              Java Programming Foundations
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#333" }}>
              Learn Java from the ground up. This course covers core Java
              syntax, object-oriented programming, collections, streams, and
              modern features of Java.
            </p>
            <button
              onClick={() => setShowModal(true)}
              style={{
                marginTop: "1.5rem",
                padding: "0.75rem 1.5rem",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                fontSize: "1rem",
                cursor: "pointer",
              }}
            >
              Enquire Now
            </button>
          </div>
          <div style={{ flex: 1, minWidth: "300px" }}>
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/KcLbg4ev0cI"
              title="Java Foundations"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Highlight Carousel */}
        <HighlightCarousel />

        {/* Curriculum Section */}
        <div style={{ textAlign: "left", marginTop: "2rem" }}>
          <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Core - Curriculum</h2>
          {modules.map((module, mIndex) => (
            <div
              key={module.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                marginBottom: "1rem",
                padding: "1rem",
                backgroundColor: "#c5c2c7c0",
              }}
            >
              <div
                onClick={() => toggleModule(mIndex)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  alignItems: "center",
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.25rem" }}>
                    <span
                      style={{ fontWeight: "bold", marginRight: "0.5rem" }}
                    >
                      Module {mIndex + 1}:
                    </span>
                    {module.title}
                  </h3>
                  <p style={{ margin: 0, color: "#555" }}>
                    {module.shortDescription}
                  </p>
                </div>
                {openModules[mIndex] ? <ChevronDown /> : <ChevronRight />}
              </div>

              {/* Sections */}
              {openModules[mIndex] && module.sections && (
                <div style={{ marginTop: "1rem", paddingLeft: "1rem" }}>
                  {module.sections.map((section, sIndex) => (
                    <div
                      key={section.id}
                      onClick={() => toggleSection(mIndex, sIndex)}
                      style={{
                        border: "1px solid #eee",
                        borderRadius: "6px",
                        marginBottom: "0.75rem",
                        padding: "0.5rem 1rem",
                        background: "#f9f9f9",
                        cursor: "pointer",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <h4 style={{ margin: 0 }}>
                          <span
                            style={{
                              fontWeight: "bold",
                              marginRight: "0.5rem",
                            }}
                          >
                            Section {mIndex + 1}.{sIndex + 1}:
                          </span>
                          {section.title}
                        </h4>
                        {openSections[`${mIndex}-${sIndex}`] ? (
                          <ChevronDown />
                        ) : (
                          <ChevronRight />
                        )}
                      </div>
                      {openSections[`${mIndex}-${sIndex}`] && (
                        <p style={{ marginTop: "0.5rem", color: "#333" }}>
                          {section.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <CoursePricingSection />


      {/* Enquiry Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "10px",
              padding: "2rem",
              width: "90%",
              maxWidth: "500px",
              textAlign: "center",
              position: "relative",
            }}
          >
            <button
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "10px",
                right: "15px",
                background: "none",
                border: "none",
                fontSize: "1.5rem",
                cursor: "pointer",
              }}
            >
              ×
            </button>

            {!submitted ? (
              <>
                <h2>Enquiry Form</h2>
                <form onSubmit={handleSubmit}>
                  {["name", "email", "phone", "interest"].map((field) => (
                    <input
                      key={field}
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      placeholder={
                        field === "interest"
                          ? "Interested In (e.g. OOP, Streams)"
                          : `Your ${field.charAt(0).toUpperCase() + field.slice(1)}`
                      }
                      value={formData[field]}
                      onChange={handleChange}
                      required
                      style={inputStyle}
                    />
                  ))}
                  <button
                    type="submit"
                    style={{
                      background: "#007bff",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "0.75rem",
                      width: "100%",
                      fontSize: "1rem",
                      cursor: "pointer",
                    }}
                  >
                    Submit
                  </button>
                </form>
              </>
            ) : (
              <div style={{ marginTop: "1rem" }}>
                <h2 style={{ color: "#28a745" }}>
                  ✅ Thank you for your enquiry!
                </h2>
                <p>We’ll get back to you soon.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  )
}

const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  marginBottom: "1rem",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "1rem",
}

export default JavaCoursePage
