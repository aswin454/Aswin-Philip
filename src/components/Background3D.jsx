import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const Particles = ({ count = 3000 }) => {
    const points = useRef()

    const particles = useMemo(() => {
        const temp = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const i3 = i * 3
            temp[i3] = (Math.random() - 0.5) * 40
            temp[i3 + 1] = (Math.random() - 0.5) * 40
            temp[i3 + 2] = (Math.random() - 0.5) * 40
        }
        return temp
    }, [count])

    const [scroll, setScroll] = useState(0)
    
    useEffect(() => {
        const handleScroll = () => {
            setScroll(window.scrollY)
        }
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useFrame((state) => {
        const time = state.clock.getElapsedTime()
        const scrollOffset = scroll * 0.0005
        
        points.current.rotation.y = time * 0.05 + scrollOffset
        points.current.rotation.x = time * 0.02 + scrollOffset * 0.5
        
        // Tilt based on scroll
        points.current.position.y = -scrollOffset * 5
    })

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length / 3}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.15}
                color="#00f3ff"
                transparent
                opacity={0.3}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}

const Background3D = () => {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none transition-opacity duration-1000">
            <Canvas camera={{ position: [0, 0, 20], fov: 75 }}>
                <Particles />
            </Canvas>
            <div className="absolute inset-0 bg-linear-to-b from-black/0 via-black/20 to-black" />
        </div>
    )
}

export default Background3D
