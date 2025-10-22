import React from "react"
import styled from "styled-components"
import { motion } from "framer-motion"

const Section = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`

const Image = styled(motion.img)`
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.05);
  }
`

const Description = styled.p`
  font-size: 1.5rem; /* 18px */
  color: #07080aff; /* slate-500 */
  text-align: center;
  margin-bottom: 1.5rem;
`
  const Heading = styled(motion.h2)`
    text-align: center;
    margin-bottom: 2rem;
    color: #1e3a8a;
    font-size: 2.5rem; /* larger gallery title */
    line-height: 1.1;
  `

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const Gallery = () => (
  <Section>
      <Heading
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
        Gallery
      </Heading>
  <Description>Explore our visual journey through science and mathematics</Description>

    <Grid>
      {["gallery1.jpg", "gallery2.jpg", "gallery3.jpg", "gallery4.jpg"].map((img, index) => (
        <Image
          key={index}
          src={`/${img}`}
          alt={`Gallery ${index + 1}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />
      ))}
    </Grid>
  </Section>
)

export default Gallery
