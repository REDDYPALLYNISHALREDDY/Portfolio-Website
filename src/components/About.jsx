import "../App.css";

function About() {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="glass about-card">
                    <h1 className="section-title">ABOUT ME</h1>

                    <p className="about-text">
                        I am a Computer Science undergraduate and Full-Stack Developer focused on engineering scalable, secure, and reliable web applications. I thrive on turning complex ideas into well-structured software that addresses practical, real-world needs.
                    </p>
                    <p className="about-text">
                        My technical foundation centers on the MERN stack, Java, and backend engineering—spanning RESTful API design, database architecture, authentication workflows, and real-time systems. I prioritize clean architecture, modular design, and maintainable code that scales cleanly over time.
                    </p>
                    <p className="about-text">
                        Through end-to-end projects, I sharpen my engineering judgment by tackling practical challenges across the stack, from building resilient backend services and automated workflows to crafting responsive, intuitive user interfaces.
                    </p>
                    <p className="about-text">
                        Driven by continuous learning and disciplined problem-solving, I aim to contribute to impactful engineering teams and deliver thoughtful, production-ready software.
                    </p>

                    <div className="about-tags">
                        <span>Software Development</span>
                        <span>Full-Stack Development</span>
                        <span>Backend Engineering</span>
                        <span>System Design</span>
                        <span>Database Architecture</span>
                        <span>DevOps</span>
                        <span>Version Control</span>
                        <span>Problem Solving</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;