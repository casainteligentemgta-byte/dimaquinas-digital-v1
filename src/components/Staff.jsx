import React from 'react'
import { Reveal } from './ProjectGrid'

const Staff = () => {
    const team = [
        {
            id: 1,
            name: "Carlo Di Matteo",
            title: "Ingeniero Civil",
            role: "Cálculo Estructural & Dirección Técnica",
            image: "/staff-carlo.jpg"
        },
        {
            id: 3,
            name: "Andrea Di Matteo",
            title: "Arquitecta",
            role: "Diseño Arquitectónico & Dirección Creativa",
            image: "/staff-andrea.jpg"
        },
        {
            id: 2,
            name: "Carla Di Matteo",
            title: "Ingeniera Civil",
            role: "Gestión de Proyectos & Control de Calidad",
            image: "/staff-carla.jpg"
        }
    ]

    return (
        <section id="staff" style={{ background: "#0A0A0A", padding: "10rem 2rem" }}>
            <Reveal>
                <p className="mono" style={{ marginBottom: "1rem", color: "var(--color-brand)" }}>TEAM / STUDIO</p>
                <h2 style={{ marginBottom: "3rem", textTransform: "uppercase" }}>Equipo Multidisciplinar</h2>
                <p style={{
                    fontSize: "1.1rem",
                    color: "var(--color-text-muted)",
                    maxWidth: "700px",
                    marginBottom: "6rem",
                    lineHeight: "1.8"
                }}>
                    Ingeniería y arquitectura en perfecta sinergia. Nuestro equipo combina rigor técnico
                    con visión creativa para materializar proyectos de alta complejidad.
                </p>
            </Reveal>

            <div className="staff-grid">
                {team.map((member, index) => (
                    <Reveal key={member.id}>
                        <div className="staff-card">
                            <div className="staff-image-wrapper">
                                <img src={member.image} alt={member.name} className="staff-image" />
                            </div>
                            <div className="staff-info">
                                <p className="mono" style={{
                                    fontSize: "0.65rem",
                                    color: "var(--color-brand)",
                                    marginBottom: "0.5rem"
                                }}>
                                    MEMBER_{String(index + 1).padStart(2, '0')}
                                </p>
                                <h3 style={{
                                    fontSize: "1.5rem",
                                    marginBottom: "0.5rem",
                                    color: "var(--color-text-main)"
                                }}>
                                    {member.name}
                                </h3>
                                <p style={{
                                    fontSize: "0.9rem",
                                    color: "var(--color-brand)",
                                    marginBottom: "0.8rem",
                                    fontFamily: "var(--font-mono)"
                                }}>
                                    {member.title}
                                </p>
                                <p style={{
                                    fontSize: "0.95rem",
                                    color: "var(--color-text-muted)",
                                    lineHeight: "1.6"
                                }}>
                                    {member.role}
                                </p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    )
}

export default Staff
