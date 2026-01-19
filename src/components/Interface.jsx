import { motion, AnimatePresence } from 'framer-motion';
import { FaInstagram, FaTwitter, FaLinkedin, FaGithub, FaTimes } from 'react-icons/fa';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useScroll } from '@react-three/drei';
import { useAudio } from '../utils/audio';
import { Menu } from './Menu';

const Section = ({ children, align = 'left' }) => {
    return (
        <section
            style={{
                height: '100vh',
                width: '100vw',
                display: 'flex',
                flexDirection: 'column',
                alignItems: align === 'right' ? 'flex-end' : 'flex-start',
                justifyContent: 'center',
                padding: '0 10vw',
                boxSizing: 'border-box',
            }}
        >
            {children}
        </section>
    );
};

const ProjectModal = ({ project, onClose }) => {
    const { playHover, playClick } = useAudio(); // Destructure useAudio here for modal elements

    return createPortal(
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { playClick(); onClose(); }} // Add playClick to overlay close
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'rgba(0,0,0,0.9)', // Darker overlay
                zIndex: 9999, // Super high z-index
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(10px)'
            }}
        >
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: '#18181b', // Solid dark background
                    padding: '30px',
                    borderRadius: '20px',
                    maxWidth: '600px',
                    width: '90%',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    position: 'relative',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}
            >
                <button
                    onClick={() => { playClick(); onClose(); }}
                    onMouseEnter={playHover}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'rgba(255,255,255,0.1)',
                        border: 'none',
                        color: 'white',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        transition: 'background 0.3s'
                    }}
                >
                    <FaTimes />
                </button>

                <h2 style={{ fontSize: '3rem', marginBottom: '10px', marginTop: 0 }}>{project.title}</h2>
                <p style={{ fontSize: '1.2rem', color: '#a1a1aa', marginBottom: '30px' }}>{project.desc}</p>

                <div style={{
                    width: '100%',
                    height: '400px',
                    background: 'linear-gradient(45deg, #27272a, #3f3f46)',
                    borderRadius: '15px',
                    marginBottom: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                }}>
                    {/* Placeholder content for now */}
                    <h3 style={{ opacity: 0.2, fontSize: '2rem' }}>Project Preview</h3>
                </div>

                <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: '#d4d4d8' }}>
                    <p>
                        This is where a deep dive into the <strong>{project.title}</strong> project would go.
                        Imagine detailing the problem statement, your unique solution, and the technical architecture.
                    </p>
                    <p>
                        You can mention key features like:
                        <ul style={{ paddingLeft: '20px', margin: '10px 0' }}>
                            <li>Real-time data synchronization</li>
                            <li>Advanced 3D rendering optimizations</li>
                            <li>Serverless backend architecture</li>
                        </ul>
                    </p>
                </div>

                <div style={{ marginTop: '40px', display: 'flex', gap: '20px' }}>
                    <button className="cta-button" onMouseEnter={playHover} onClick={playClick} style={{ fontSize: '1rem', padding: '15px 40px' }}>View Live</button>
                    <button className="cta-button" onMouseEnter={playHover} onClick={playClick} style={{ fontSize: '1rem', padding: '15px 40px', background: 'transparent', border: '1px solid #52525b', color: 'white' }}>GitHub Repo</button>
                </div>

            </motion.div>
        </motion.div>,
        document.body
    );
}


export const Interface = () => {
    const [currentProject, setCurrentProject] = useState(null);
    const { playHover, playClick } = useAudio();
    const scroll = useScroll();

    const scrollToSection = (page) => {
        const viewportHeight = window.innerHeight;
        // Use scroll.el to scroll the container
        scroll.el.scrollTo({
            top: page * viewportHeight,
            behavior: 'smooth'
        });
    };

    const skills = [
        { name: 'React', level: 90 },
        { name: 'Three.js', level: 85 },
        { name: 'R3F', level: 80 },
        { name: 'Framer Motion', level: 85 },
        { name: 'Blender', level: 70 },
        { name: 'Node.js', level: 75 },
        { name: 'Typescript', level: 80 },
        { name: 'GLSL', level: 60 },
    ];

    const projects = [
        { title: "Agentic AI", desc: "Next-gen AI interactions", color: "#a78bfa" },
        { title: "3D Portfolio", desc: "Immersive web experience", color: "#f472b6" },
        { title: "E-Commerce", desc: "Modern shopping platform", color: "#34d399" }
    ];

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>

            <Menu onScrollTo={scrollToSection} />

            <AnimatePresence>
                {currentProject && (
                    <ProjectModal project={currentProject} onClose={() => setCurrentProject(null)} />
                )}
            </AnimatePresence>

            {/* HERO SECTION */}
            <Section>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <h1 style={{
                        fontSize: '8rem',
                        margin: 0,
                        lineHeight: 0.85,
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 800,
                        letterSpacing: '-0.05em'
                    }}>
                        CANER<br />
                        <span style={{
                            background: 'linear-gradient(to right, #a78bfa, #f472b6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>DEDEOĞLU</span>
                    </h1>
                    <p style={{
                        fontSize: '1.8rem',
                        marginTop: '30px',
                        fontWeight: 300,
                        letterSpacing: '0.05em',
                        color: 'rgba(255,255,255,0.7)'
                    }}>
                        Creative Developer & 3D Enthusiast
                    </p>
                    <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{
                            width: '10px',
                            height: '10px',
                            background: '#4ade80',
                            borderRadius: '50%',
                            boxShadow: '0 0 10px #4ade80'
                        }}></span>
                        <span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.8)', letterSpacing: '0.05em' }}>
                            Available for new projects
                        </span>
                    </div>

                    <div style={{ marginTop: '50px', display: 'flex', gap: '20px' }}>
                        <button
                            className="cta-button"
                            onMouseEnter={playHover}
                            onClick={() => { playClick(); scrollToSection(3); }}
                        >
                            Explore Works
                        </button>
                        <button
                            className="cta-button"
                            onMouseEnter={playHover}
                            onClick={() => { playClick(); scrollToSection(4); }}
                            style={{
                                background: 'transparent',
                                border: '1px solid rgba(255,255,255,0.3)',
                                color: 'white'
                            }}
                        >
                            Contact Me
                        </button>
                    </div>
                </motion.div>
            </Section>

            {/* ABOUT SECTION */}
            <Section align="right">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    style={{
                        maxWidth: '600px',
                        background: 'rgba(255,255,255,0.03)',
                        backdropFilter: 'blur(10px)',
                        padding: '40px',
                        borderRadius: '30px',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}
                >
                    <h2 style={{ fontSize: '3rem', margin: '0 0 30px 0', fontWeight: 800 }}>Who Am I?</h2>
                    <p style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.8)', marginBottom: '20px' }}>
                        I'm <strong>Caner Dedeoğlu</strong>, a creative developer who bridges the gap between technical engineering and artistic expression.
                    </p>
                    <p style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.8)' }}>
                        My journey began with a curiosity for how things work, evolving into a passion for building immersive digital experiences. I specialize in <strong>React ecosystem</strong> and <strong>3D web technologies</strong>, constantly pushing the boundaries of what's possible in a browser.
                    </p>
                    <p style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.8)', marginTop: '20px', fontStyle: 'italic' }}>
                        "Code is my canvas, and the browser is my gallery."
                    </p>
                </motion.div>
            </Section>

            {/* SKILLS SECTION */}
            <Section align="left">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    style={{
                        maxWidth: '800px'
                    }}
                >
                    <h2 style={{ fontSize: '4rem', margin: '0 0 40px 0', fontWeight: 800 }}>My Arsenal</h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                        gap: '20px'
                    }}>
                        {skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.5)' }}
                                onMouseEnter={playHover}
                                style={{
                                    background: 'rgba(24, 24, 27, 0.8)', // Opaque enough to hide background
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '15px',
                                    padding: '25px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    backdropFilter: 'blur(10px)',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                            >
                                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>{skill.name}</h3>
                                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        style={{ height: '100%', background: 'white', borderRadius: '2px' }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </Section>

            {/* PROJECTS SECTION */}
            <Section align="right">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    style={{ width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                >
                    <h2 style={{ fontSize: '3rem', margin: '0 0 60px 0', textAlign: 'right', fontWeight: 900, letterSpacing: '-0.02em' }}>SELECTED WORKS</h2>

                    <div style={{ display: 'flex', gap: '30px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                        {projects.map((item, index) => (
                            <motion.div
                                key={index}
                                className="project-card"
                                onClick={() => { playClick(); setCurrentProject(item); }}
                                onMouseEnter={playHover}
                                whileHover={{ y: -10 }}
                                style={{
                                    width: '300px',
                                    height: '420px',
                                    background: 'rgba(24, 24, 27, 0.95)', // Nearly opaque dark background
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '20px',
                                    padding: '20px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    cursor: 'pointer',
                                    backdropFilter: 'blur(20px)',
                                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {/* Decorative Gradient Blob */}
                                <div style={{
                                    position: 'absolute',
                                    top: '-50px',
                                    right: '-50px',
                                    width: '150px',
                                    height: '150px',
                                    background: item.color,
                                    filter: 'blur(60px)',
                                    opacity: 0.2,
                                    borderRadius: '50%'
                                }}></div>

                                <div style={{
                                    width: '100%',
                                    height: '200px',
                                    background: '#27272a',
                                    borderRadius: '15px',
                                    marginBottom: '20px',
                                    overflow: 'hidden'
                                }}>
                                    {/* Image placeholder */}
                                    <div style={{ width: '100%', height: '100%', background: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%)` }}></div>
                                </div>

                                <div>
                                    <div style={{
                                        display: 'inline-block',
                                        padding: '5px 15px',
                                        borderRadius: '20px',
                                        background: 'rgba(255,255,255,0.05)',
                                        fontSize: '0.8rem',
                                        marginBottom: '10px',
                                        border: '1px solid rgba(255,255,255,0.1)'
                                    }}>
                                        2025
                                    </div>
                                    <h3 style={{ fontSize: '2rem', margin: '0 0 10px 0', fontWeight: 700 }}>{item.title}</h3>
                                    <p style={{ opacity: 0.6, fontSize: '0.95rem', margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
                                </div>

                                <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', opacity: 0.8 }}>
                                    <span>View Case Study</span>
                                    <span>→</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </Section>

            {/* CONTACT SECTION */}
            <Section>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    style={{
                        width: '100%',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}
                >
                    <h2 style={{ fontSize: '4rem', margin: '0 0 40px 0', textAlign: 'center', fontWeight: 800 }}>Let's Create</h2>

                    <div style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '40px',
                        borderRadius: '20px',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                    }}>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Name</label>
                                <input type="text" placeholder="John Doe" style={inputStyle} onFocus={playHover} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Email</label>
                                <input type="email" placeholder="john@example.com" style={inputStyle} onFocus={playHover} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Message</label>
                                <textarea placeholder="Tell me about your project..." rows={5} style={{ ...inputStyle, resize: 'vertical' }} onFocus={playHover} />
                            </div>
                            <button
                                className="cta-button"
                                onMouseEnter={playHover}
                                onClick={(e) => { e.preventDefault(); playClick(); }}
                                style={{
                                    width: '100%',
                                    padding: '18px',
                                    fontSize: '1.1rem',
                                    marginTop: '10px',
                                    background: 'linear-gradient(to right, #a78bfa, #f472b6)',
                                    border: 'none',
                                    borderRadius: '10px',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s',
                                    boxShadow: '0 10px 20px -5px rgba(167, 139, 250, 0.5)'
                                }}>
                                Send Message
                            </button>
                        </form>
                    </div>

                    <div style={{ marginTop: '50px', display: 'flex', gap: '40px', justifyContent: 'center' }}>
                        <a href="#" style={iconStyle} onMouseEnter={playHover} onClick={playClick}><FaInstagram /></a>
                        <a href="#" style={iconStyle} onMouseEnter={playHover} onClick={playClick}><FaTwitter /></a>
                        <a href="#" style={iconStyle} onMouseEnter={playHover} onClick={playClick}><FaLinkedin /></a>
                        <a href="#" style={iconStyle} onMouseEnter={playHover} onClick={playClick}><FaGithub /></a>
                    </div>
                </motion.div>
            </Section>
        </div>
    );
};

const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.1)',
    padding: '15px',
    borderRadius: '10px',
    color: 'white',
    fontSize: '1rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.3s, background 0.3s',
};

const iconStyle = {
    color: 'white',
    fontSize: '2rem',
    opacity: 0.7,
    transition: 'all 0.3s',
    cursor: 'pointer'
};
