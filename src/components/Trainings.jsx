import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import "../App.css";

function Trainings() {
    return (
        <section id="trainings">
            <div className="section-wrapper">
                <div className="section-container">
                    <h1 className="section-title">ACHIEVEMENTS &amp; CERTIFICATIONS</h1>

                    <div className="glass project-card">
                        <h2 className="project-title">LeetCode</h2>
                        <p className="project-description">
                            Solved 130+ algorithmic problems sharpening analytical thinking and coding efficiency.
                        </p>
                        <div className="tech-stack">
                            <span>Data Structures and Algorithms</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://leetcode.com/NishalReddy" target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> Profile</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Web Design &amp; Development Workshop</h2>
                        <p className="project-description">
                            Completed hands-on training in responsive layout creation and frontend fundamentals, Mar 2024.
                        </p>
                        <div className="tech-stack">
                            <span>HTML5</span>
                            <span>CSS3</span>
                            <span>JavaScript</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://drive.google.com/file/d/1kXq2kyFZbmAlfFBbVEDsKSKiUwI8pJqX/view?usp=drivesdk" target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> View</a>
                            <a href="/CERTIFICATE 2.jpg" download><FaDownload /> Download</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Hackathon Participation</h2>
                        <p className="project-description">
                            Collaborated in a time-bound coding event to build practical solutions under pressure, Feb 2024.
                        </p>
                        <div className="tech-stack">
                            <span>Problem Solving</span>
                            <span>Teamwork</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://drive.google.com/file/d/1KqK-HnX7k216hEBtG16tyneC4jIcC2Fw/view?usp=drivesdk" target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> View</a>
                            <a href="/CERTIFICATE 3.jpg" download><FaDownload /> Download</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">C &amp; Java Programming Certification</h2>
                        <p className="project-description">
                            Earned certification covering core syntax, object-oriented principles, and foundational coding, Jun 2023.
                        </p>
                        <div className="tech-stack">
                            <span>C</span>
                            <span>Java</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://drive.google.com/file/d/1n6CsvjiwE4k-hRtK7m7KNEv7cJJJrE1s/view?usp=drivesdk" target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> View</a>
                            <a href="/CERTIFICATE 4.jpg" download><FaDownload /> Download</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Cambridge English Empower C1</h2>
                        <p className="project-description">
                            Completed advanced language proficiency coursework focused on professional fluency, Oct 2023.
                        </p>
                        <div className="tech-stack">
                            <span>English Proficiency</span>
                            <span>Communication</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://drive.google.com/file/d/1gR-EczYsBQx39PCqGZwACyy-Umc3JpnX/view?usp=drivesdk" target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> View</a>
                            <a href="/CERTIFICATE 1.jpg" download><FaDownload /> Download</a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Trainings;