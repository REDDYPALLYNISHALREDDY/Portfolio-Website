import "../App.css";
import { useEffect, useState } from "react";
import {FiDownload} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {

    const roles = [
    "Full-Stack Software Engineer",
    "Backend & API Architect",
    "AI & RAG Systems Builder",
    "MERN Stack Developer",
    "Java & Spring Boot Developer",
    "Real-Time Web Innovator",
    "Relentless Problem Solver"
];

    const [text, setText] = useState("");
    const [roleIndex, setRoleIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        const  typingSpeed = 60;
        const deletingSpeed = 40;
        const delayBetweenRoles = 2000;

        let timeout;

        if (charIndex < roles[roleIndex].length) {
            timeout = setTimeout(() => {
                setText(prev => prev + roles[roleIndex][charIndex]);
                setCharIndex(prev => prev + 1);
            }, typingSpeed,deletingSpeed);
        } else {
            timeout = setTimeout(() => {
                setText("");
                setCharIndex(0);
                setRoleIndex(prev => (prev + 1) % roles.length);
            }, delayBetweenRoles);
        }

        return () => clearTimeout(timeout);
    }, [charIndex, roleIndex]);

    return (
        <section id="home" className="hero">
            <div className="hero-container">
                <div className="hero-left">
                    <h1>
                        <span className="change">REDDYPALLY</span> <span className="accent">NISHAL REDDY</span>
                    </h1>

                    <h3 className="degree">B.Tech Computer Science Engineering Student</h3>

                    <h2 className="animated-role">{text}</h2>

                    <div className="hero-buttons">
                        <a
                            href="/NISHAL REDDY RESUME.pdf"
                            download
                            className="button-primary"
                        > 
                            <FiDownload className="btn-icon" />
                            RESUME 1
                        </a>

                        <a
                            href="/NISHAL REDDY RESUME 1.pdf"
                            download
                            className="button-primary"
                        >
                            <FiDownload className="btn-icon" />
                            RESUME 2
                        </a>

                        <a
                            href="https://github.com/REDDYPALLYNISHALREDDY"
                            target="_blank"
                            className="button-primary"
                        > <FaGithub className="btn-icon" />
                            GITHUB
                        </a>

                        <a
                            href="https://www.linkedin.com/in/reddypally-nishal-reddy-8835b0370"
                            target="_blank"
                            className="button-primary"
                        > <FaLinkedin className="btn-icon" />
                            LINKEDIN
                        </a>
                    </div>
                    <p className="hero-statement">
                        — Full-Stack Developer specializing in engineering scalable, 
                        secure web applications using the MERN stack, 
                        with a strong focus on building end-to-end systems that handle real-world traffic and business workflows reliably.
                    </p>
                    <p className="hero-statement">
                        — Proficient in designing RESTful APIs, authentication systems, and real-time features alongside responsive user interfaces, 
                        grounded in clean architecture, modular design, and maintainable code practices.
                    </p>
                    <p className="hero-statement">
                        — Experienced in modeling relational and NoSQL databases, optimizing query performance, and containerizing applications with Docker to ensure consistent, 
                        repeatable deployments across development and production environments.
                    </p>
                    <p className="hero-statement">
                        — Skilled at translating complex, real-world requirements into practical, 
                        production-ready software while continuously refining system reliability, error handling, and overall user experience.
                    </p>
                    <p className="hero-statement">
                        — Committed to sharpening algorithmic problem-solving, exploring modern backend and AI-driven engineering patterns, 
                        and collaborating effectively to deliver software that creates measurable impact.
                    </p>
                    <div className="hero-stats">
                        <div className="stat-card">5+ Projects</div>
                        <div className="stat-card">8.73 CGPA</div>
                        <div className="stat-card">MERN Stack</div>
                        <div className="stat-card">Quick Learner</div>
                        <div className="stat-card">Software Developer</div>
                    </div>
                </div>

                <div className="hero-right">
                    <div className="photo-wrapper">
                        <img src="NISHAL's PHOTO 1.png"  className="hero-img" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero