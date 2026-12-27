import "../App.css";

function Projects() {
    return (
        <section id="projects">
            <div className="section-wrapper">
                <div className="section-container">
                    <h1 className="section-title">PROJECTS</h1>

                    <div className="glass project-card">
                        <h2 className="project-title">Multilingual Welfare Scheme Retrieval & Eligibility Engine</h2>

                        <p className="project-description">
                            Architected a retrieval-augmented generation pipeline indexing official government scheme documents into a vector
                            database with dense embeddings, text chunking, and metadata to ground answers and curb LLM hallucinations.
                        </p>
                        <p className="project-description">
                            Designed a deterministic eligibility evaluator validating user attributes (age, income, category, and location) against
                            structured policy rules to produce transparent qualification statuses with detailed pass/fail reason breakdowns.
                        </p>
                        <p className="project-description">
                            Delivered query support across English, Telugu, Hindi, and Tamil, attaching verifiable source-document citations to
                            every generated output, enabling user verification, factual traceability, and reliable cross-language auditability.
                        </p>
                        <p className="project-description">
                            Orchestrated end-to-end inference flows combining semantic search with normalized relational records to surface ranked
                            recommendations, unmet criteria, match summaries, and supporting evidence through a unified API response.
                        </p>

                        <div className="tech-stack">
                            <span>React.js</span>
                            <span>TypeScript</span>
                            <span>Python</span>
                            <span>FastAPI</span>
                            <span>PostgreSQL</span>
                            <span>Qdrant</span>
                            <span>LangChain</span>
                            <span>Sentence Transformers</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/CIVINEX---Government-Welfare-Scheme-Assistant.git" target="_blank">GitHub</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Edge Gate - Automated Localization & Visual QA Suite </h2>

                        <p className="project-description">
                            Developed a headless Chromium scanner covering multi-page routes and viewports (1280 × 720, 375 × 812), SPA
                            localStorage keys, glossary assertions, and volatile in-memory-only auth credentials without disk/log persistence.
                        </p>
                        <p className="project-description">
                            Automatedpseudo-locale stress passes (expanded, accented, bracketed text preserving {"{{name}}"} placeholders) alongside
                            offline Lingua script identification across four locales (en, te, hi, ta) to flag leaked copy and mixed scripts.
                        </p>
                        <p className="project-description">
                            Constructed triage views with pass-rate analytics, severity breakdowns (CRITICAL to LOW), baseline-vs-target screen
                            shot diffs, DOM width/height deltas, console traces, and JSON reports to accelerate UI regression debugging.
                        </p>
                        <p className="project-description">
                            Containerized dual relational and NoSQL data stores using .env secret isolation and health probes, paired with uptime
                            telemetry and threshold-based CI release gates enforcing critical-issue caps before merging new pull requests.
                        </p>

                        <div className="tech-stack">
                            <span>Angular</span>
                            <span>Java</span>
                            <span>Spring Boot</span>
                            <span>REST APIs</span>
                            <span>Playwright</span>
                            <span>MySQL</span>
                            <span>MongoDB</span>
                            <span>Docker</span>
                            <span>GitHub Actions</span>
                            <span>Maven</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/EDGEGATE.git" target="_blank">GitHub</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">WinkWire - Voice-First Real-Time Communication Platform</h2>

                        <p className="project-description">
                            Built a responsive direct and group messaging workspace with role-based administration, live polls, emoji reactions,
                            replies, edits, scoped deletion (self/everyone), archiving, and history export across web and mobile devices.
                        </p>
                        <p className="project-description">
                            Engineered a hands-free assistant using regex intent parsing, Levenshtein fuzzy matching, and custom event routing to
                            drive navigation, media pickers, recorded memos, and form dictation without relying on manual keyboard input.
                        </p>
                        <p className="project-description">
                            Integrated peer-to-peer audio and video calling with mic and camera toggles, online presence, typing indicators, read
                            receipts, and optimistic delivery backed by automatic retries to keep chats synced across intermittent networks.
                        </p>
                        <p className="project-description">
                            Implemented invite-based ephemeral rooms with configurable TTL timers and burn-on-empty cleanup, alongside file
                            uploads featuring client-side size validation and transfer progress bars for temporary, self-clearing media sharing.
                        </p>

                        <div className="tech-stack">
                            <span>Vite</span>
                            <span>React.js</span>
                            <span>Tailwind CSS</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>Socket.IO</span>
                            <span>WebRTC</span>
                            <span>Web Speech API</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/WINKWIRE.git" target="_blank">GitHub</a>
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
                        <h2 className="project-title">Nexora - E-Commerce Platform</h2>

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