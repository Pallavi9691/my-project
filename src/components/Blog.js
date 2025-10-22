import React from "react"
import styled from "styled-components"
import { motion } from "framer-motion"
import { fadeInUp } from "../utils/animations"
import Heading from "./Heading"

const Section = styled.section`
  padding: 4rem 1rem;
  text-align: center;
  background: #f1f5f9;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`

const Card = styled(motion.div)`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
`

const Blog = () => {
  const posts = [
    {
      title: "Intro to AI",
      desc: "Get started with AI fundamentals.",
    },
    {
      title: "ML Algorithms",
      desc: "Learn basic ML algorithms step by step.",
    },
    {
      title: "Math Tips",
      desc: "Essential math tips for AI & ML.",
    },
  ]

  return (
    <motion.div
      id="blog"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Section>
  <Heading>Latest Blog</Heading>
        <Grid>
          {posts.map((post, index) => (
            <Card
              key={index}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <h3>{post.title}</h3>
              <p>{post.desc}</p>
            </Card>
          ))}
        </Grid>
      </Section>
    </motion.div>
  )
}

export default Blog
