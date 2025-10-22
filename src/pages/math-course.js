import * as React from "react"
import Layout from "../components/Layout"
import { graphql, useStaticQuery } from "gatsby"
import { ChevronDown, ChevronRight, Calculator, BookOpen, PieChart, Percent, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"
import CoursePricingSection from "../components/CoursePricingSection"

// =============================
// Math-themed Highlight Carousel
// =============================
const mathHighlights = [
  { icon: <Calculator size={28} />, title: "Linear Algebra", desc: "Vectors, matrices, eigenvalues — foundation for data & ML.", color: "linear-gradient(135deg, #6f86d6, #48c6ef)" },
  { icon: <BookOpen size={28} />, title: "Calculus", desc: "Limits, derivatives and integrals for continuous modeling.", color: "linear-gradient(135deg, #f6d365, #fda085)" },
  { icon: <PieChart size={28} />, title: "Probability & Statistics", desc: "Distributions, expectation, hypothesis testing and inference.", color: "linear-gradient(135deg, #84fab0, #8fd3f4)" },
  { icon: <Percent size={28} />, title: "Discrete Math", desc: "Logic, combinatorics, and graph theory for CS-friendly math.", color: "linear-gradient(135deg, #a1c4fd, #c2e9fb)" },
  { icon: <TrendingUp size={28} />, title: "Optimization", desc: "Techniques for minimizing loss — gradient descent & beyond.", color: "linear-gradient(135deg, #f093fb, #f5576c)" },
]

const HighlightCarousel = () => {
  const [isPaused, setIsPaused] = React.useState(false)

  return (
    <div style={{ overflow: "hidden", position: "relative", width: "100%", margin: "2rem 0" }}
         onMouseEnter={() => setIsPaused(true)}
         onMouseLeave={() => setIsPaused(false)}>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear", repeatDelay: isPaused ? Infinity : 0 }}
        style={{ display: "flex", gap: "1.5rem", width: "max-content" }}
      >
        {[...mathHighlights, ...mathHighlights].map((item, i) => (
          <motion.div key={i} whileHover={{ scale: 1.03 }} style={{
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
          }}>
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
// Math Course Page
// =============================
const MathCoursePage = () => {
  const data = useStaticQuery(graphql`
    query {
      allStrapiMathcourse {
        nodes {
          id
          title
          description
          mathmodules {
            id
            module_name
            shortDescription { text }
            mathsections {
              id
              section_name
              longDescription { text }
            }
          }
        }
      }
    }
  `)

  const course = data?.allStrapiMathcourse?.nodes?.[0] || {}
  const modules = course?.mathmodules || []

  const [openModules, setOpenModules] = React.useState({})
  const [openSections, setOpenSections] = React.useState({})
  const [showModal, setShowModal] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const [formData, setFormData] = React.useState({ name: "", email: "", phone: "", interest: "" })

  const toggleModule = (index) => setOpenModules(prev => ({ ...prev, [index]: !prev[index] }))
  const toggleSection = (mIndex, sIndex) => setOpenSections(prev => ({ ...prev, [`${mIndex}-${sIndex}`]: !prev[`${mIndex}-${sIndex}`] }))
  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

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

  const closeModal = () => { setShowModal(false); setSubmitted(false) }

  return (
    <Layout>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "3rem" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", backgroundColor: "#f7fafc", padding: "2rem", borderRadius: "12px", marginBottom: "2rem" }}>
          <div style={{ flex: 1, minWidth: "300px", textAlign: "left" }}>
            <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>{course.title || "Foundations of Mathematics"}</h1>
            <p style={{ fontSize: "1.05rem", color: "#333" }}>{course.description || "A practical, concept-first mathematics course..."}</p>
            <button onClick={() => setShowModal(true)} style={{ marginTop: "1.5rem", padding: "0.75rem 1.5rem", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "6px", fontSize: "1rem", cursor: "pointer" }}>Enquire Now</button>
          </div>
          <div style={{ flex: 1, minWidth: "300px" }}>
            <iframe width="100%" height="400" src="https://www.youtube.com/embed/dG8lPNibxMA" title="Foundations of Mathematics" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>

        {/* Highlight Carousel */}
        <HighlightCarousel />

        {/* Curriculum */}
        <div style={{ textAlign: "left", marginTop: "2rem" }}>
          <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Core - Curriculum</h2>
          {modules.length === 0 && <div style={{ marginBottom: "1rem", color: "#666" }}>No modules found in Strapi.</div>}

          {modules.map((module, mIndex) => (
            <div key={module.id || mIndex} style={{ border: "1px solid #ddd", borderRadius: "8px", marginBottom: "1rem", padding: "1rem", backgroundColor: "#f0f3f5" }}>
              <div onClick={() => toggleModule(mIndex)} style={{ display: "flex", justifyContent: "space-between", cursor: "pointer", alignItems: "center" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.25rem" }}><span style={{ fontWeight: "bold", marginRight: "0.5rem" }}>Module {mIndex + 1}:</span>{module.module_name}</h3>
                  <p style={{ margin: 0, color: "#555" }}>{module.shortDescription?.[0]?.text || "No description available."}</p>
                </div>
                {openModules[mIndex] ? <ChevronDown /> : <ChevronRight />}
              </div>

              {openModules[mIndex] && module.mathsections?.length > 0 && (
                <div style={{ marginTop: "1rem", paddingLeft: "1rem" }}>
                  {module.mathsections.map((section, sIndex) => (
                    <div key={section.id || sIndex} onClick={() => toggleSection(mIndex, sIndex)} style={{ border: "1px solid #eee", borderRadius: "6px", marginBottom: "0.75rem", padding: "0.5rem 1rem", background: "#fff", cursor: "pointer" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <h4 style={{ margin: 0 }}><span style={{ fontWeight: "bold", marginRight: "0.5rem" }}>Section {mIndex + 1}.{sIndex + 1}:</span>{section.section_name}</h4>
                        {openSections[`${mIndex}-${sIndex}`] ? <ChevronDown /> : <ChevronRight />}
                      </div>
                      {openSections[`${mIndex}-${sIndex}`] && <p style={{ marginTop: "0.5rem", color: "#333" }}>{section.longDescription?.[0]?.text || "No description available."}</p>}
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
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999 }}>
          <div style={{ background: "#fff", borderRadius: "10px", padding: "2rem", width: "90%", maxWidth: "500px", textAlign: "center", position: "relative" }}>
            <button onClick={closeModal} style={{ position: "absolute", top: "10px", right: "15px", background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer" }}>×</button>
            {!submitted ? (
              <>
                <h2>Enquiry Form</h2>
                <form onSubmit={handleSubmit}>
                  {["name", "email", "phone", "interest"].map(field => (
                    <input key={field} type={field === "email" ? "email" : "text"} name={field}
                      placeholder={field === "interest" ? "Interested In" : `Your ${field.charAt(0).toUpperCase() + field.slice(1)}`}
                      value={formData[field]} onChange={handleChange} required style={inputStyle} />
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

export default MathCoursePage
