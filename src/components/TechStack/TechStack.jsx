import React, { useRef } from 'react'
import './TechStack.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'

import {
    FaReact,
    FaNodeJs,
    FaJava,
    FaPython,
    FaGitAlt,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaDocker,
    FaAws,
    FaGithub
} from 'react-icons/fa'

import {
    SiMongodb,
    SiSpringboot,
    SiExpress,
    SiTailwindcss,
    SiTypescript,
    SiNextdotjs,
    SiMysql,
    SiPostgresql,
    SiRedux,
    SiVite,
    SiFirebase,
    SiFastapi,
    SiFlask
} from 'react-icons/si'


/* ================= TECHNOLOGIES ================= */

const technologies = [
    { name: 'React', icon: <FaReact />, color: '#61DAFB' },
    { name: 'Node.js', icon: <FaNodeJs />, color: '#68A063' },
    { name: 'Java', icon: <FaJava />, color: '#ED8B00' },
    { name: 'Python', icon: <FaPython />, color: '#3776AB' },
    { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E' },
    { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },

    { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
    { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
    { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1' },

    { name: 'Spring Boot', icon: <SiSpringboot />, color: '#6DB33F' },
    { name: 'Express', icon: <SiExpress />, color: '#ffffff' },
    { name: 'FastAPI', icon: <SiFastapi />, color: '#009688' },
    { name: 'Flask', icon: <SiFlask />, color: '#ffffff' },

    { name: 'Next.js', icon: <SiNextdotjs />, color: '#ffffff' },
    { name: 'Tailwind', icon: <SiTailwindcss />, color: '#06B6D4' },
    { name: 'Redux', icon: <SiRedux />, color: '#764ABC' },

    { name: 'HTML', icon: <FaHtml5 />, color: '#E34F26' },
    { name: 'CSS', icon: <FaCss3Alt />, color: '#1572B6' },

    { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
    { name: 'GitHub', icon: <FaGithub />, color: '#ffffff' },

    { name: 'Docker', icon: <FaDocker />, color: '#2496ED' },
    { name: 'AWS', icon: <FaAws />, color: '#FF9900' },

    { name: 'Vite', icon: <SiVite />, color: '#646CFF' },
    { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28' }
]


/* ================= SPHERE POSITION ================= */

const getSpherePosition = (index, total, radius) => {

    /*
     * Fibonacci sphere
     * distributes logos across the
     * entire invisible 3D sphere.
     */

    const y =
        1 - (index / (total - 1)) * 2

    const radiusAtY =
        Math.sqrt(1 - y * y)

    const goldenAngle =
        Math.PI * (3 - Math.sqrt(5))

    const theta =
        goldenAngle * index

    const x =
        Math.cos(theta) * radiusAtY

    const z =
        Math.sin(theta) * radiusAtY

    return [
        x * radius,
        y * radius,
        z * radius
    ]
}


/* ================= TECH LOGO ================= */

const TechLogo = ({ tech, position }) => {

    return (
        <group position={position}>

            <Html
                center
                distanceFactor={8}
                sprite
            >

                <div
                    className="tech-logo"
                    style={{
                        color: tech.color
                    }}
                >
                    {tech.icon}

                    <span>
                        {tech.name}
                    </span>
                </div>

            </Html>

        </group>
    )
}


/* ================= ROTATING SPHERE ================= */

const TechSphere = () => {

    const sphereRef = useRef()

    useFrame((state, delta) => {

        if (!sphereRef.current) return

        /* Main Earth-like rotation */
        sphereRef.current.rotation.y += delta * 0.22

        /* Slight natural movement */
        sphereRef.current.rotation.x =
            Math.sin(
                state.clock.elapsedTime * 0.3
            ) * 0.12

        sphereRef.current.rotation.z =
            Math.cos(
                state.clock.elapsedTime * 0.2
            ) * 0.04
    })


    const radius = 3.8

    return (

        <group ref={sphereRef}>

            {technologies.map((tech, index) => {

                const position =
                    getSpherePosition(
                        index,
                        technologies.length,
                        radius
                    )

                return (
                    <TechLogo
                        key={tech.name}
                        tech={tech}
                        position={position}
                    />
                )
            })}

        </group>
    )
}


/* ================= MAIN COMPONENT ================= */

const TechStack = () => {

    return (

        <section className="tech-stack">

            <div className="tech-stack-title">
                <h2>
                    Technologies
                </h2>
                <img src={theme_pattern} alt="" />

            </div>


            <div className="tech-stack-canvas">

                <Canvas
                    camera={{
                        position: [0, 0, 10],
                        fov: 45
                    }}
                >

                    <ambientLight intensity={1} />

                    <TechSphere />

                </Canvas>

            </div>

        </section>
    )
}

export default TechStack