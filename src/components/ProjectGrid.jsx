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
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`project-card ${project.wide ? 'grid-item-wide' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Reveal width="100%">
                <div className="project-card-img-wrapper" style={{ overflow: 'hidden', borderRadius: '4px' }}>
                    <motion.img
                        src={project.img}
                        alt={project.title}
                        initial={{ scale: 1.1 }}
                        animate={{ scale: isHovered ? 1.15 : 1.1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block'
                        }}
                    />

                    {/* Technical Overlay */}
                    <motion.div
                        className="technical-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="tech-grid">
                            <div className="tech-data">
                                <span className="tech-label">PROJECT ID</span>
                                <span className="tech-value">{project.projectId}</span>
                            </div>
                            <div className="tech-data">
                                <span className="tech-label">COORDINATES</span>
                                <span className="tech-value">{project.coordinates}</span>
                            </div>
                            <div className="tech-data">
                                <span className="tech-label">AREA</span>
                                <span className="tech-value">{project.area} M²</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="project-info" style={{ marginTop: '20px' }}>
                    <p className="project-meta" style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>{project.category}</span>
                        <span>{project.year}</span>
                    </p>
                    <h3 className="project-title" style={{ fontSize: '1.2rem', marginTop: '5px' }}>{project.title}</h3>
                </div>
            </Reveal>
        </div>
    )
}

const ProjectGrid = () => {
    const projects = [
        {
            id: 'casa-guarame',
            title: "CASA GUARAME",
            category: "Arquitectura",
            year: "2023",
            img: "/projects/portfolio/casa-guarame/02ba5cf0-5ead-49fd-946e-2909F9B77F3DD.JPG",
            coordinates: "11.0182° N, 63.8587° W",
            area: "450",
            projectId: "DM-RES-023",
            wide: true
        },
        {
            id: 'h2otel',
            title: "H2OTEL",
            category: "Hospitality",
            year: "2022",
            img: "/projects/portfolio/h2otel/20140123_140117023_iOS.jpg",
            coordinates: "11.0500° N, 63.8667° W",
            area: "1200",
            projectId: "DM-HOS-022",
            wide: false
        },
        {
            id: 'soho',
            title: "SOHO",
            category: "Comercial",
            year: "2022",
            img: "/projects/portfolio/soho/20190527_184218827_iOS.jpg",
            coordinates: "10.4806° N, 66.9036° W",
            area: "320",
            projectId: "DM-COM-022",
            wide: false
        },
        {
            id: 'trisquel-life',
            title: "TRISQUEL LIFE",
            category: "Residencial",
            year: "2022",
            img: "/projects/portfolio/trisquel-life/PHOTO-2022-07-21-20-41-49.jpg",
            coordinates: "10.9961° N, 63.8055° W",
            area: "2100",
            projectId: "DM-RES-022",
            wide: true
        },
        {
            id: 'calle-dos-ojos',
            title: "CALLE DOS OJOS",
            category: "Arquitectura",
            year: "2021",
            img: "/projects/portfolio/calle-dos-ojos/IMG_2353.jpeg",
            coordinates: "20.2114° N, 87.4654° W",
            area: "350",
            projectId: "DM-INT-021",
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
