import "../App.css";

function Projects() {
    return (
        <section id="projects">
            <div className="section-wrapper">
                <div className="section-container">
                    <h1 className="section-title">PROJECTS</h1>

                    <div className="glass project-card">
                        <h2 className="project-title">AI-Powered Government Welfare Scheme Assistant</h2>

                        <p className="project-description">
                            Developed a full-stack AI-powered platform providing personalized government welfare scheme recommendations based
                            on user requirements, eligibility criteria, and scheme-specific information.
                        </p>
                        <p className="project-description">
                            Implemented a Retrieval-Augmented Generation (RAG) pipeline using LangChain, Qdrant, and Sentence Transformers
                            to retrieve relevant information from government scheme documents and generate context-aware responses.
                        </p>
                        <p className="project-description">
                            Designed an intelligent eligibility assessment system that evaluates user-provided details against scheme requirements
                            and presents relevant schemes with supporting information for informed decision-making.
                        </p>
                        <p className="project-description">
                            Integrated FastAPI, PostgreSQL, Hugging Face models, and deterministic Python eligibility rules to deliver multilingual
                            AI assistance with references to official scheme documents.
                        </p>

                        <div className="tech-stack">
                            <span>React</span>
                            <span>TypeScript</span>
                            <span>Python</span>
                            <span>FastAPI</span>
                            <span>PostgreSQL</span>
                            <span>Qdrant</span>
                            <span>LangChain</span>
                            <span>Hugging Face Transformers</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/CIVINEX---Government-Welfare-Scheme-Assistant.git" target="_blank">GitHub</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Smart Document Workflow & Automation Platform</h2>

                        <p className="project-description">
                            Developed a full-stack document workflow platform enabling users to upload, manage, share, and organize documents
                            through a centralized interface with secure document access.
                        </p>
                        <p className="project-description">
                            Implemented workflow creation, task assignment, approval processes, and role-based access control for Admin, Manager,
                            and Employee users to support secure organizational collaboration.
                        </p>
                        <p className="project-description">
                            Implemented document access and sharing controls to support secure collaboration, allowing users to manage document
                            visibility and access according to ownership, permissions, and organizational roles.
                        </p>
                        <p className="project-description">
                            Integrated FastAPI, PostgreSQL, SQLAlchemy, JWT authentication, and a responsive React interface, and deployed
                            the application using Vercel and Render.
                        </p>

                        <div className="tech-stack">
                            <span>React</span>
                            <span>TypeScript</span>
                            <span>Python</span>
                            <span>FastAPI</span>
                            <span>PostgreSQL</span>
                            <span>SQLAlchemy</span>
                            <span>JWT Authentication</span>
                            <span>RESTful APIs</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/SmartFlow---Document-WorkFlow-Engine.git" target="_blank">GitHub</a>
                            <a href="https://smartflow-frontend-delta.vercel.app/" target="_blank">Live</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Real Time Chat Application</h2>

                        <p className="project-description">
                            Developed a full-stack real-time chat application enabling users to exchange messages instantly through bidirectional
                            communication and interactive conversations.
                        </p>
                        <p className="project-description">
                            Implemented WebSocket-based messaging using Spring Boot and Socket.IO to support real-time message delivery,
                            seamless communication, and efficient interaction between connected users.
                        </p>
                        <p className="project-description">
                            Designed conversation management and message-history functionality to organize user interactions, maintain commu
                            nication records, and provide a seamless chatting experience across the application.
                        </p>
                        <p className="project-description">
                            Integrated MySQL for persistent storage of user information, conversations, and message history, and developed a
                            responsive React interface supporting online/offline status and chat history
                        </p>

                        <div className="tech-stack">
                            <span>React</span>
                            <span>Spring Boot</span>
                            <span>MySQL</span>
                            <span>WebSocket</span>
                            <span>Socket.IO</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/SYNORA-FRONTEND.git" target="_blank">GitHub</a>
                        </div>
                    </div>


                    <div className="glass project-card">
                        <h2 className="project-title">Smart Project & Team Managment System</h2>

                        <p className="project-description">
                            Developed a full-stack MERN Project and Team Management Platform with secure JWT authentication,
                            role-based access control, and RESTful APIs using Express.js and MongoDB.
                        </p>
                        <p className="project-description">
                            Built modules for project management, task assignment, team collaboration, and progress tracking, along
                            with a responsive user interface to improve productivity across devices.
                        </p>
                        <p className="project-description">
                            Utilized Git & GitHub for version control and collaborative development while designing scalable backend
                            services for efficient project and task management.
                        </p>

                        <div className="tech-stack">
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>MongoDB</span>
                            <span>RESTful APIs</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/smart-project-management.git" target="_blank">GitHub</a>
                            <a href="https://smart-project-management-hazel.vercel.app/" target="_blank" rel="noopener noreferrer">Live</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Full Stack E-Commerce Platform</h2>

                        <p className="project-description">
                            Developed a full-stack MERN E-Commerce Platform with secure JWT authentication, role-based access
                            control, and RESTful APIs using Express.js and MongoDB for efficient data management
                        </p>
                        <p className="project-description">
                            Built an Admin Dashboard to manage products, categories, users, and orders with complete CRUD operations, 
                            while implementing shopping cart, wishlist, product search, and responsive UI
                        </p>
                        <p className="project=description">
                            Deployed the frontend on Vercel and backend on Render with MongoDB Atlas, and utilized Git & GitHub
                            for version control and collaborative development.
                        </p>

                        <div className="tech-stack">
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>MongoDB</span>
                            <span>JWT Authentication</span>
                            <span>RESTful APIs</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/E-Commerce-Platform.git" target="_blank">GitHub</a>
                            <a href="https://e-commerce-platform-kappa-azure.vercel.app/" target="_blank" rel="noopener noreferrer">Live</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects