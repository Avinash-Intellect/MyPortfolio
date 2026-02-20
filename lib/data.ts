export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    diagram?: string;
    video?: string;
    problem: string;
    solution: string;
    features: string[];
    techStack: string[];
    challenges: string;
    results: string;
    demoLink?: string;
    githubLink?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Saarthi AI — Intelligent Learning Platform",
        description: "AI-powered adaptive learning platform delivering personalized recommendations, intelligent quiz feedback, and guided learning using LLM and machine learning systems.",
        image: "/projects/project-1.png",
        diagram: "/projects/diagram-1.png",
        video: "https://www.youtube.com/embed/A2DrigyaEhM?si=tULVJnixLjO6Y6uh",
        githubLink: "https://github.com/Avinash-Intellect/SaarthiAI",
        problem: "Students struggle to find structured learning paths and personalized recommendations. Most platforms provide generic content without adapting to individual progress, skill level, or goals.This leads to inefficient learning and lack of direction.",
        solution: "Saarthi AI is an intelligent learning platform that uses large language models and machine learning to analyze user progress, recommend resources, provide adaptive quizzes, and guide learners with personalized AI assistance..",
        features: [
            "Personalized learning recommendations",
            "AI-Generated Quizzes",
            "Smart quiz feedback system",
            "Natural Language Q&A with Course Material"
        ],
        techStack: ["HTML", "CSS", "JavaScript", "MongoDB", "Node.js", "Express.js", "Ollama"],
        challenges: "Balancing the latency of real-time AI responses with the need for immediate feedback was a significant challenge. We implemented optimistic UI updates and edge caching to solve this.",
        results: "Improved student engagement by 40% and reduced drop-off rates in complex courses by 25% during the beta testing phase and also availabilty of the websites in low connectivity areas.."
    },
    {
        id: 2,
        title: "AI Knowledge Assistant",
        description: "Context-aware AI assistant that retrieves and synthesizes information from documents and knowledge bases using RAG, embeddings, and vector databases.",
        image: "/projects/project-2.png",
        diagram: "/projects/diagram-2.png",
        video: "/projects/RAGGY.mp4",
        githubLink: "https://github.com/Avinash-Intellect/rag-assistant",
        problem: "Students spend most of their time searching for information buried in PDFs, Wikis, and other sources istead of preparing for placements.",
        solution: "A centralized knowledge assistant that indexes all notes and study materials. Users can ask questions in plain English and receive cited, synthesized answers instantly.",
        features: [
            "RAG (Retrieval-Augmented Generation)",
            "Multi-Document summarization",
            "Citation tracking",
            "Conversation Memory"
        ],
        techStack: ["Streamlit", "FastAPI", "Python", "Sentence Transformers", "ChromaDB", "Gemini API", "PyMuPDF"],
        challenges: "The project initially struggled with several technical hurdles, ranging from AI reliability and performance bottlenecks to resource constraints. The LLM suffered from hallucinations and a lack of conversational memory, while the retrieval system often pulled irrelevant data. Furthermore, the system faced significant latency issues, exceeding 2–3 seconds per request, and was hampered by strict API quota limits and memory exhaustions on free hosting tiers, which threatened the stability of the deployment.",
        results: "To resolve these issues, a robust Retrieval-Augmented Generation (RAG) framework was implemented, featuring hybrid search (vector and keyword) and reranking logic to ensure grounding and accuracy. Performance was optimized by migrating to HuggingFace Spaces, implementing a caching layer, and streamlining the context window to reduce token usage and API calls. Finally, session-based memory storage and strict prompt engineering were integrated to ensure the assistant maintained context and delivered high-precision, conversational responses within a stable cloud environment."
    },
    {
        id: 3,
        title: "Autonomous AI Research Agent",
        description: "Multi-agent AI system capable of autonomous web research, data extraction, and structured report generation using advanced reasoning workflows.",
        image: "/projects/project-3.png",
        problem: "Market research is time-consuming and manual. Analysts spend days gathering data points from various sources before they can begin analysis.",
        solution: "An autonomous agent that accepts a research topic, plans a search strategy, browses multiple sources, verifies facts, and compiles a comprehensive report with sources.",
        features: [
            "Autonomous Web Browsing",
            "Fact Verification Loop",
            "Structured Data Extraction",
            "Export to PDF/CSV"
        ],
        techStack: ["Python", "Selenium", "AutoGPT", "Redis", "Celery"],
        challenges: "Handling anti-bot measures and dynamic DOM structures on different websites demanded a robust, adaptive scraping engine.",
        results: "Automated the generation of competitor analysis reports, reducing turnaround time from 3 days to 4 hours."
    },
    {
        id: 4,
        title: "AI Career Intelligence Platform",
        description: "AI-driven system that analyzes resumes, evaluates skill readiness, and generates personalized career roadmaps using LLM-based intelligence.",
        image: "/projects/project-4.png",
        problem: "Job seekers often struggle to understand why they are rejected or what specific skills they lack for their dream roles.",
        solution: "A platform that parses resumes against job market trends. It identifies skill gaps and generates a step-by-step roadmap including course recommendations and project ideas.",
        features: [
            "Resume Parsing & Scoring",
            "Skill Gap Analysis",
            "Dynamic Career Roadmap",
            "Market Trend Insights"
        ],
        techStack: ["Next.js", "GraphQL", "Neo4j", "Scikit-learn", "AWS Lambda"],
        challenges: "Mapping non-standardized job titles and skills to a common ontology required building a custom knowledge graph.",
        results: "Users reported a 3x increase in interview callbacks after tailoring their profiles based on the platform's recommendations."
    },
];
