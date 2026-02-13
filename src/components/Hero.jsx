import React from 'react'

const Hero = () => {
    return (
        <div className="hero-container">
            <div className="hero-video-wrapper">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="hero-video"
                >
                    <source src="/Create_a_cinematic_1080p_202602101457.mp4" type="video/mp4" />
                </video>
            </div>
        </div>
    )
}

export default Hero
