import React from 'react'
import { Reveal } from './ProjectGrid'

const TheProcess = () => {
    const steps = [
        {
            num: "PHASE_01",
            title: "Análisis Técnico",
            text: "Estudio del sitio, análisis estructural preliminar y definición de requerimientos. Evaluamos viabilidad constructiva y optimización de recursos."
        },
        {
            num: "PHASE_02",
            title: "Ingeniería de Diseño",
            text: "Desarrollo de planos ejecutivos, cálculos estructurales y especificaciones técnicas. Precisión al milímetro en cada detalle constructivo."
        },
        {
            num: "PHASE_03",
            title: "Ejecución & Control",
            text: "Supervisión de obra, control de calidad y coordinación multidisciplinar. Garantizamos adherencia a los estándares de diseño hasta el último acabado."
        }
    ]

    return (
        <section className="process-section" style={{ background: "#0A0A0A", color: "var(--color-text-main)", padding: "10rem 2rem" }}>
            <Reveal>
                <p className="mono" style={{ marginBottom: "1rem", color: "var(--color-brand)" }}>WORKFLOW / METHODOLOGY</p>
                <h2 style={{ marginBottom: "5rem", textTransform: "uppercase" }}>Proceso de Ejecución</h2>
            </Reveal>

            <div className="process-grid">
                {steps.map((step) => (
                    <div key={step.num} className="process-step">
                        <Reveal>
                            <span className="process-number">{step.num}</span>
                            <h3 style={{
                                fontSize: "1.3rem",
                                marginBottom: "1rem",
                                textTransform: "uppercase",
                                color: "var(--color-text-main)"
                            }}>{step.title}</h3>
                            <p style={{
                                color: "var(--color-text-muted)",
                                lineHeight: "1.7",
                                fontSize: "0.95rem"
                            }}>{step.text}</p>
                        </Reveal>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default TheProcess
