import * as React from "react"
import { graphql } from "gatsby"
import Layout from "../components/Layout"
import { Link } from "gatsby"
const PRIMARY_COLOR = "#1e3a8a"

const CoursesPage = ({ data }) => {
  const courses = data.allStrapiCourse.nodes
  const [selectedCourse, setSelectedCourse] = React.useState("") // Track selected course

  const handleSelectChange = (e) => {
    setSelectedCourse(e.target.value)
  }

  // Filter courses based on selection
  const filteredCourses = selectedCourse
    ? courses.filter((course) => course.title === selectedCourse)
    : courses

  return (
    <Layout>
      <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "2rem", color: "#1e293b" }}>
          📚 Foundational Courses
        </h1>

        {/* Dropdown to select course */}
        <div style={{ marginBottom: "2rem" }}>
          <select
            value={selectedCourse}
            onChange={handleSelectChange}
            style={{
              padding: "0.5rem 1rem",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
            }}
          >
            <option value="">-- Select a Course --</option>
            {courses.map((course, index) => (
              <option key={index} value={course.title}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        {/* Courses grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
            gap: "2rem",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "1rem",
          }}
        >
          {filteredCourses.map((course, index) => (
            <div
              key={index}
              style={{
                width: "100%",
                backgroundColor: "#f9fafb",
                borderRadius: "16px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                overflow: "hidden",
                textAlign: "left",
                transition: "transform 0.3s ease",
              }}
            >
              {course.image?.url && (
                <img
                  src={
                    course.image.url.startsWith("http")
                      ? course.image.url
                      : `http://localhost:1337${course.image.url}`
                  }
                  alt={course.title}
                  style={{ width: "100%", height: "300px", objectFit: "cover" }}
                />
              )}
              <div style={{ padding: "1.5rem" }}>
                <h2 style={{ color: "#0f172a", marginBottom: "0.5rem" }}>
                  {course.title}
                </h2>
                <p style={{ color: "#475569", lineHeight: "1.6" }}>
                  {course.description?.map((desc, i) =>
                    desc.children?.map((child, j) => (
                      <span key={`${i}-${j}`}>{child.text}</span>
                    ))
                  )}
                </p>
                <div style={{ marginTop: "1rem" }}>
                  <Link
                    to={
                      /java/i.test(course.title)
                        ? "/java-course"
                        : /math/i.test(course.title)
                        ? "/math-course"
                        : /science/i.test(course.title)
                        ? "/science-course"
                        : course.slug
                        ? `/courses/${course.slug}`
                        : "#"
                    }
                    style={{
                      display: "inline-block",
                      background: PRIMARY_COLOR,
                      color: "white",
                      padding: "0.6rem 1rem",
                      borderRadius: "8px",
                      textDecoration: "none",
                      fontWeight: 600,
                      opacity:
                        course.slug || /math/i.test(course.title) || /java/i.test(course.title) || /science/i.test(course.title)
                          ? 1
                          : 0.6,
                      pointerEvents:
                        course.slug || /math/i.test(course.title) || /java/i.test(course.title) || /science/i.test(course.title)
                          ? "auto"
                          : "none",
                    }}
                    aria-disabled={
                      course.slug || /math/i.test(course.title) || /java/i.test(course.title) || /science/i.test(course.title)
                        ? undefined
                        : true
                    }
                  >
                    Explore more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  )
}

export const query = graphql`
  query MyQuery {
    allStrapiCourse {
      nodes {
        title
        description {
          children {
            text
          }
        }
        slug
        image {
          url
        }
      }
    }
  }
`

export default CoursesPage
