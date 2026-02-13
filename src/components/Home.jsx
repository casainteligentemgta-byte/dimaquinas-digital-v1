
import React from 'react'
import Hero from './Hero'
import ProjectGrid, { Reveal } from './ProjectGrid'
import Staff from './Staff'
import TheProcess from './TheProcess'

const Home = () => {
    return (
        <div className="app">
            {/* Cinematic Hero - No text overlay as requested */}
            <Hero />

            {/* Intro Section */}
            <section className="intro">
                <Reveal>
                    <div className="intro-content">
                        <p className="mono" style={{ marginBottom: "1rem" }}>ARQUITECTURA & DISEÑO</p>
                        <h1 style={{ marginBottom: "2rem" }}>DI MATTEO</h1>
                        <p style={{
                            fontSize: "1.1rem",
                            color: "var(--color-text-muted)",
                            fontWeight: "300",
                            maxWidth: "700px",
                            lineHeight: "1.8"
                        }}>
                            Creamos espacios donde la luz y la materia convergen.
                            Cada proyecto es una pieza única de precisión técnica y sensibilidad estética,
                            diseñada para transformar la forma de habitar.
                        </p>
                    </div>
                </Reveal>
            </section>

            {/* Projects Grid */}
            <section id="projects">
                <Reveal>
                    <p className="mono" style={{ marginBottom: "1rem", color: "var(--color-brand)" }}>WORKS / 2023-2024</p>
                    <h2 style={{ marginBottom: "4rem", textTransform: "uppercase" }}>Proyectos Ejecutados</h2>
                </Reveal>
                <ProjectGrid />
            </section>

            {/* Staff Section */}
            <Staff />

            {/* Process Section */}
            <TheProcess />

            {/* Footer */}
            <footer style={{ padding: "8rem 2rem 4rem", textAlign: "left", background: "var(--color-bg-dark)", paddingLeft: "12%" }}>
                <Reveal width="100%">
                    <div style={{ marginBottom: "4rem", maxWidth: "600px" }}>
                        <p className="mono" style={{ marginBottom: "1rem" }}>CONTACT / INFO</p>
                        <h2 style={{ marginBottom: "1.5rem" }}>¿Hablamos?</h2>
                        <p style={{ color: "var(--color-text-muted)", marginBottom: "1rem" }}>
                            Diseño arquitectónico y ejecución de proyectos de alta gama. Cada obra es una pieza única.
                        </p>
                        <p style={{ color: "var(--color-brand)", fontSize: "1.2rem", fontFamily: "var(--font-mono)" }}>
                            info@dimatteo.com
                        </p>
                    </div>
                    <p style={{
                        color: "var(--color-text-muted)",
                        fontSize: "0.65rem",
                        letterSpacing: "0.15em",
                        fontFamily: "var(--font-mono)"
                    }}>
                        © 2026 DI MATTEO ARQUITECTURA & DISEÑO. TODOS LOS DERECHOS RESERVADOS. <a href="/admin" style={{ color: 'inherit', textDecoration: 'none', marginLeft: '10px', opacity: 0.5 }}>•</a>
                    </p>
                </Reveal>
            </footer>
        </div>
    )
}

export default Home
