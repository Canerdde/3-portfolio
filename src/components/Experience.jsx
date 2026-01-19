import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float, Stars, Environment, useScroll, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, Glitch, Noise, ChromaticAberration } from '@react-three/postprocessing'
import * as THREE from 'three'

export const Experience = () => {
    const meshRef = useRef()
    const chromaticRef = useRef()
    const [hovered, setHover] = useState(false)
    const scroll = useScroll()

    useFrame((state, delta) => {
        // Basic rotation
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.1
            meshRef.current.rotation.y += delta * 0.1
        }

        // Scroll based animation
        // scroll.offset is between 0 and 1
        const r1 = scroll.range(0 / 4, 1 / 4)
        const r2 = scroll.range(1 / 4, 1 / 4)
        const r3 = scroll.visible(2 / 4, 1 / 4)

        // Move the mesh based on scroll
        // Page 1 (Hero): Center
        // Page 2 (Skills): Move Left
        // Page 3 (Projects): Move Right
        // Page 4 (Contact): Center/Down

        // We can use simple math or if statements for demo simplicity
        // Let's keep it fluid


        if (meshRef.current) {
            // Timeline animations for 5 Pages
            // 0.0 (Hero) -> Right
            // 0.2 (About) -> Left
            // 0.4 (Skills) -> Right
            // 0.6 (Projects) -> Left
            // 0.8 (Contact) -> Hide

            // 1. Position X Calculation
            // We start at x = 2 (Right)
            // r1: Move to Left (-2)
            const r1 = scroll.range(0, 0.2);
            // r2: Move back to Right (2)
            const r2 = scroll.range(0.2, 0.2);
            // r3: Move back to Left (-2)
            const r3 = scroll.range(0.4, 0.2);

            // Combine movements: 2 -> -2 -> 2 -> -2
            const targetX = 2 - (4 * r1) + (4 * r2) - (4 * r3);
            meshRef.current.position.x = targetX;

            // 2. Hide/Stop Logic at the bottom
            const hide = scroll.range(0.75, 0.2);
            const targetScale = hovered ? 0.7 : 1; // Default scale logic
            // Note: In previous version it was 0.6, let's keep it close to that or fully reset
            // Checking previous Context... it was 0.6. Let's stick to consistent style.
            const baseScale = hovered ? 0.7 : 0.6;
            const finalScale = THREE.MathUtils.lerp(baseScale, 0, hide);

            meshRef.current.scale.setScalar(finalScale);

            // Rotation spin
            meshRef.current.rotation.z = scroll.offset * Math.PI * 2;
        }

        // Post-Processing: Chromatic Aberration based on Scroll Speed
        if (chromaticRef.current) {
            // Smoothly interpolate the effect opacity/offset based on scroll delta
            // scroll.delta is usually small (e.g. 0.001 - 0.05 range)
            const speed = Math.abs(scroll.delta) * 200; // Amplify significantly
            const targetOffset = THREE.MathUtils.clamp(speed, 0, 0.05); // Cap it

            // Lerp current value to target for smoothness
            chromaticRef.current.offset.x = THREE.MathUtils.lerp(chromaticRef.current.offset.x, targetOffset, 0.1);
            chromaticRef.current.offset.y = THREE.MathUtils.lerp(chromaticRef.current.offset.y, targetOffset, 0.1);
        }
    })

    return (
        <>
            <color attach="background" args={['#050515']} />

            {/* Cinematic Lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={2} color="#4c1d95" />
            <spotLight position={[-10, -10, -10]} intensity={2} color="#2563eb" />

            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Environment preset="city" />

            {/* Hero Object: Glass Torus Knot */}
            <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
                <mesh
                    ref={meshRef}
                    onPointerOver={() => setHover(true)}
                    onPointerOut={() => setHover(false)}
                >
                    <torusKnotGeometry args={[1, 0.3, 128, 16]} />
                    <MeshTransmissionMaterial
                        backside
                        backsideThickness={5}
                        thickness={2}
                        roughness={0}
                        transmission={1}
                        ior={1.5}
                        chromaticAberration={0.5}
                        anisotropy={0.5}
                        color={hovered ? "#ff0080" : "#ffffff"}
                        emissive={hovered ? "#ff0080" : "#8b5cf6"}
                        emissiveIntensity={hovered ? 2 : 0.5}
                        distortion={0.5}
                        distortionScale={0.5}
                        temporalDistortion={0.2}
                    />
                </mesh>
            </Float>

            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            {/* Floating Particles */}
            <Sparkles count={50} scale={10} size={5} speed={0.4} opacity={0.5} color="#fff" />

            {/* Post Processing Effects */}
            {/* Post Processing Effects - TEMPORARILY DISABLED FOR DEBUGGING
            <EffectComposer disableNormalPass>
                <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} />
                <Glitch delay={[2, 6]} strength={[0.2, 0.4]} duration={[0.1, 0.3]} />
                <Noise opacity={0.05} />
                <ChromaticAberration ref={chromaticRef} radialModulation={false} modulationOffset={0} />
            </EffectComposer> 
            */}
        </>
    )
}
