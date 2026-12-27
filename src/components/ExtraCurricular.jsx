import "../App.css";
import { FaCode, FaLaptopCode, FaFutbol, FaGithub, FaUsers, FaLightbulb } from "react-icons/fa";

function ExtraCurricular() {
    return (
        <section id="activities">
            <div className="section-wrapper">
                <div className="section-container">
                    <h1 className="section-title">EXTRA CURRICULAR ACTIVITIES</h1>
                    <div className="skills-grid">
                        <div className="glass skill-card">
                            <FaCode size={30} className="accent" />
                            <h3>Competitive Coding</h3>
                            <p>Actively practicing algorithmic problem-solving on LeetCode to sharpen data structures, logic, and coding efficiency.</p>
                        </div>

                        <div className="glass skill-card">
                            <FaLaptopCode size={30} className="accent" />
                            <h3>Technical Workshops</h3>
                            <p>Participated in hands-on workshops covering Python and Web Development to strengthen practical engineering fundamentals.</p>
                        </div>

                        <div className="glass skill-card">
                            <FaGithub size={30} className="accent" />
                            <h3>Independent Building</h3>
                            <p>Developing and deploying personal full-stack and AI projects on GitHub to explore modern architectures and automated tooling.</p>
                        </div>

                        <div className="glass skill-card">
                            <FaUsers size={30} className="accent" />
                            <h3>Academic Presentations</h3>
                            <p>Collaborated with peers on multi-section technical research reports and delivered structured presentations on IT industry topics.</p>
                        </div>

                        <div className="glass skill-card">
                            <FaLightbulb size={30} className="accent" />
                            <h3>Tech Exploration</h3>
                            <p>Continuously exploring emerging backend patterns, retrieval-augmented AI pipelines, and containerized deployment workflows.</p>
                        </div>

                        <div className="glass skill-card">
                            <FaFutbol size={30} className="accent" />
                            <h3>Sports</h3>
                            <p>Regularly playing cricket, fostering team coordination, consistency, focus, and discipline off the keyboard.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default ExtraCurricular;