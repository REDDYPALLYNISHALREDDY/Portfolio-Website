import "../App.css";

function Projects() {
    return (
        <section id="projects">
            <div className="section-wrapper">
                <div className="section-container">
                    <h1 className="section-title">PROJECTS</h1>

                    <div className="glass project-card">
                        <h2 className="project-title">Multilingual Welfare Scheme Retrieval &amp; Eligibility Engine</h2>

                        <p className="project-description">
                            Architected a retrieval-augmented generation pipeline indexing official government scheme documents into a vector
                            database with dense embeddings, text chunking, and metadata filtering to ground answers and curb LLM hallucinations.
                        </p>
                        <p className="project-description">
                            Designed a deterministic eligibility evaluator validating user attributes (age, income, category, and location) against
                            structured policy rules to produce transparent qualification statuses with detailed pass/fail reason breakdowns.
                        </p>
                        <p className="project-description">
                            Delivered query support across English, Telugu, Hindi, and Tamil, attaching verifiable source-document citations to
                            every generated output to enable user verification, factual traceability, and cross-language auditability.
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
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/CIVINEX---Government-Welfare-Scheme-Assistant.git" target="_blank" rel="noopener noreferrer">GitHub</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Edge Gate - Automated Localization &amp; Visual QA Suite</h2>

                        <p className="project-description">
                            Developed a headless Chromium scanner covering multi-page routes and viewports (1280 × 720, 375 × 812), SPA
                            localStorage keys, glossary assertions, and volatile in-memory-only auth credentials without disk or log persistence.
                        </p>
                        <p className="project-description">
                            Automated pseudo-locale stress passes (expanded, accented, and bracketed text preserving {"{{name}}"} placeholders) alongside
                            offline Lingua script identification across four locales (en, te, hi, ta) to flag leaked copy and mixed scripts.
                        </p>
                        <p className="project-description">
                            Constructed triage views with pass-rate analytics, severity breakdowns (CRITICAL to LOW), baseline-vs-target
                            screenshot diffs, DOM width/height deltas, console traces, and JSON reports to accelerate UI regression debugging.
                        </p>
                        <p className="project-description">
                            Containerized dual relational and NoSQL data stores using .env secret isolation and health probes, paired with uptime
                            telemetry and threshold-based CI release gates enforcing critical-issue caps before merging pull requests.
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
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/EDGEGATE.git" target="_blank" rel="noopener noreferrer">GitHub</a>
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
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/WINKWIRE.git" target="_blank" rel="noopener noreferrer">GitHub</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Smart Document Workflow &amp; Automation Platform</h2>

                        <p className="project-description">
                            Engineered a centralized full-stack document management platform enabling teams to upload, organize, and track
                            lifecycle states across business files through a clean, responsive workspace.
                        </p>
                        <p className="project-description">
                            Implemented structured workflow routing, task assignment, and multi-stage approval pipelines with role-based access
                            control tailored for Admin, Manager, and Employee permissions.
                        </p>
                        <p className="project-description">
                            Enforced granular visibility and sharing policies mapped to document ownership and organizational hierarchy to
                            safeguard sensitive records during cross-team collaboration.
                        </p>
                        <p className="project-description">
                            Paired a typed React frontend with FastAPI, PostgreSQL, SQLAlchemy, and JWT authentication, delivering production
                            deployments on Vercel and Render.
                        </p>

                        <div className="tech-stack">
                            <span>React.js</span>
                            <span>TypeScript</span>
                            <span>Python</span>
                            <span>FastAPI</span>
                            <span>PostgreSQL</span>
                            <span>SQLAlchemy</span>
                            <span>JWT</span>
                            <span>RESTful APIs</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/SmartFlow---Document-WorkFlow-Engine.git" target="_blank" rel="noopener noreferrer">GitHub</a>
                            <a href="https://smartflow-frontend-delta.vercel.app/" target="_blank" rel="noopener noreferrer">Live</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Smart Project &amp; Team Management System</h2>

                        <p className="project-description">
                            Architected a full-stack MERN collaboration platform featuring JWT authentication, role-based access control, and
                            modular RESTful APIs built with Express.js and MongoDB.
                        </p>
                        <p className="project-description">
                            Developed dedicated modules for project planning, task delegation, milestone tracking, and team coordination across a
                            responsive interface optimized for desktop and mobile workflows.
                        </p>
                        <p className="project-description">
                            Designed normalized backend schemas and structured API routes to support reliable state updates, clear status
                            reporting, and maintainable team codebases via Git and GitHub.
                        </p>

                        <div className="tech-stack">
                            <span>React.js</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>MongoDB</span>
                            <span>JWT</span>
                            <span>RESTful APIs</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/smart-project-management.git" target="_blank" rel="noopener noreferrer">GitHub</a>
                            <a href="https://smart-project-management-hazel.vercel.app/" target="_blank" rel="noopener noreferrer">Live</a>
                        </div>
                    </div>

                    <div className="glass project-card">
                        <h2 className="project-title">Nexora - E-Commerce Platform</h2>

                        <p className="project-description">
                            Built a full-stack MERN storefront secured with JWT authentication, role-based authorization, and scalable Express.js
                            RESTful APIs backed by MongoDB for catalog and order processing.
                        </p>
                        <p className="project-description">
                            Engineered an administrative dashboard with full CRUD operations for products, categories, users, and orders alongside
                            customer-facing cart, wishlist, and search experiences.
                        </p>
                        <p className="project-description">
                            Deployed the frontend on Vercel and backend services on Render with MongoDB Atlas, maintaining clean version-controlled
                            releases through Git and GitHub.
                        </p>

                        <div className="tech-stack">
                            <span>React.js</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>MongoDB</span>
                            <span>JWT</span>
                            <span>RESTful APIs</span>
                        </div>
                        <div className="project-buttons">
                            <a href="https://github.com/REDDYPALLYNISHALREDDY/E-Commerce-Platform.git" target="_blank" rel="noopener noreferrer">GitHub</a>
                            <a href="https://e-commerce-platform-kappa-azure.vercel.app/" target="_blank" rel="noopener noreferrer">Live</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Projects;