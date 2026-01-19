import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useAudio } from '../utils/audio';

export const Menu = ({ onScrollTo }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { playHover, playClick } = useAudio();

    const menuItems = [
        { label: "Home", page: 0 },
        { label: "About", page: 1 },
        { label: "Skills", page: 2 },
        { label: "Projects", page: 3 },
        { label: "Contact", page: 4 },
    ];

    const handleClick = (page) => {
        playClick();
        onScrollTo(page);
        setIsOpen(false);
    };

    return createPortal(
        <>
            <button
                onClick={() => { playClick(); setIsOpen(true); }}
                onMouseEnter={playHover}
                style={{
                    position: 'fixed',
                    top: '20px',
                    left: '20px',
                    zIndex: 99999,
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.5)',
                    color: 'white',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.8rem',
                    cursor: 'pointer',
                    opacity: isOpen ? 0 : 1,
                    transition: 'opacity 0.3s'
                }}
            >
                <FaBars />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 20 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100vw',
                            height: '100vh',
                            maxWidth: '350px', // Drawer style
                            background: '#18181b',
                            zIndex: 20001,
                            padding: '40px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            borderRight: '1px solid rgba(255,255,255,0.1)',
                            boxShadow: '10px 0 30px rgba(0,0,0,0.5)'
                        }}
                    >
                        <button
                            onClick={() => { playClick(); setIsOpen(false); }}
                            onMouseEnter={playHover}
                            style={{
                                position: 'absolute',
                                top: '30px',
                                right: '30px',
                                background: 'transparent',
                                border: 'none',
                                color: 'white',
                                fontSize: '1.5rem',
                                cursor: 'pointer'
                            }}
                        >
                            <FaTimes />
                        </button>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            {menuItems.map((item, index) => (
                                <motion.button
                                    key={index}
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    onMouseEnter={playHover}
                                    onClick={() => handleClick(item.page)}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        color: 'white',
                                        fontSize: '2rem',
                                        fontWeight: 800,
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                        transition: 'color 0.2s',
                                        fontFamily: "'Inter', sans-serif"
                                    }}
                                    onMouseOver={(e) => e.target.style.color = '#a78bfa'}
                                    onMouseOut={(e) => e.target.style.color = 'white'}
                                >
                                    {item.label}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>,
        document.body
    );
};
