import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useAnimation } from 'framer-motion'

export const Reveal = ({ children, width = "fit-content" }) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.25 })
    const mainControls = useAnimation()

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible")
        }
    }, [isInView])

    return (
        <div ref={ref} style={{ position: "relative", width, overflow: "visible" }}>
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: 50 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            >
                {children}
            </motion.div>
        </div>
    )
}

const ProjectCard = ({ project }) => {
    const [isHovered, setIsHovered] = useState(false)

    return (
        <div
            className={`project-card ${project.wide ? 'grid-item-wide' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Reveal width="100%">
                <div className="project-card-img-wrapper">
                    <img src={project.img} alt={project.title} />

                    {/* Technical Overlay on Hover */}
                    <motion.div
                        className="technical-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="tech-grid">
                            <div className="tech-data">
                                <span className="tech-label">COORDINATES</span>
                                <span className="tech-value">{project.coordinates}</span>
                            </div>
                            <div className="tech-data">
                                <span className="tech-label">AREA</span>
                                <span className="tech-value">{project.area} m²</span>
                            </div>
                            <div className="tech-data">
                                <span className="tech-label">PROJECT ID</span>
                                <span className="tech-value">{project.projectId}</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="project-info">
                    <p className="project-meta">{project.category} • {project.year}</p>
                    <h3 className="project-title">{project.title}</h3>
                </div>
            </Reveal>
        </div>
    )
}

const ProjectGrid = () => {
    const projects = [
        {
            id: 1,
            title: "Casa de la Luz",
            category: "Residencial",
            year: "2024",
            img: "/a459062a85a150b0a06b8a615f76e0d6.jpg",
            coordinates: "40.4168° N, 3.7038° W",
            area: "285",
            projectId: "DM-RES-024",
            wide: true
        },
        {
            id: 2,
            title: "Apartamento Minimal",
            category: "Interiorismo",
            year: "2023",
            img: "/677e7e9f631567056981f5e4f4b0f15a.jpg",
            coordinates: "41.3851° N, 2.1734° E",
            area: "142",
            projectId: "DM-INT-023",
            wide: false
        },
        {
            id: 3,
            title: "Estudio Creativo",
            category: "Reforma",
            year: "2024",
            img: "/unnamed.jpg",
            coordinates: "40.4250° N, 3.6920° W",
            area: "198",
            projectId: "DM-REF-024",
            wide: false
        }
    ]

    return (
        <div className="project-grid">
            {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    )
}

export default ProjectGrid
