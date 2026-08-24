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
        title: "DeepShield – Deepfake Detection System",
        description: "CNN-based deepfake detection model built with TensorFlow; improved classification accuracy through custom preprocessing pipelines.",
        image: "/projects/project-3.png",
        diagram: "/projects/diagram-3.png",
        video: "/projects/DeepShield.mp4",
        githubLink: "https://github.com/Avinash-Intellect/DeepShield",
        problem: "With the rise of highly realistic synthetic media, detecting deepfakes has become a critical challenge for preventing misinformation and digital identity theft.",
        solution: "A robust deepfake detection model built using Convolutional Neural Networks (CNNs). It leverages custom preprocessing pipelines, extensive data augmentation, and transfer learning to reliably classify authentic versus manipulated media.",
        features: [
            "CNN-based Architecture",
            "Custom Preprocessing Pipelines",
            "Data Augmentation",
            "Transfer Learning for Generalization"
        ],
        techStack: ["Python", "TensorFlow", "Deep Learning", "Computer Vision", "CNN"],
        challenges: "Training a model that generalizes well across various unseen deepfake generation techniques was challenging. It required meticulously applying data augmentation and tuning transfer learning on large image datasets to achieve robust detection capabilities.",
        results: "Successfully improved classification accuracy on diverse datasets, resulting in a highly reliable model capable of detecting sophisticated synthetic media manipulations."
    },
    {
        id: 4,
        title: "Suraksha Sathi",
        description: "AI-powered cybersecurity assistant that analyzes suspicious URLs, scam messages, and images to detect potential threats and provide multilingual safety recommendations.",
        image: "/projects/project-4.png",
        diagram: "/projects/diagram-4.png",
        video: "https://www.youtube.com/embed/3IUZkIgZ4zY",
        githubLink: "https://github.com/singhkalpana2523-hue/SurakshaSathi-AI",
        problem: "Users often struggle to identify phishing URLs, scam messages, and fraudulent content, especially when scams are presented in regional languages such as Hindi and Gujarati.",
        solution: "A multilingual AI cybersecurity assistant that combines URL risk analysis, OCR, LLM-based threat analysis, and RAG to identify potential scams and explain security risks in a simple, actionable way.",
        features: [
            "URL Threat Analysis",
            "AI-Powered Scam Detection",
            "OCR-Based Image Analysis",
            "Multilingual Scam Detection",
            "RAG-Based Cybersecurity Knowledge"
        ],
        techStack: ["React.js", "FastAPI", "Python", "Gemini", "Groq", "PaddleOCR", "MongoDB", "RAG"],
        challenges: "Building reliable scam detection required combining rule-based URL analysis with AI reasoning. Supporting multilingual scam content and extracting text from images using OCR also required optimizing the analysis pipeline for accuracy and response time.",
        results: "Built a working cybersecurity assistant capable of analyzing suspicious URLs, text, and images while providing AI-generated risk assessments, red flags, and actionable recommendations in a multilingual environment."
    },
];
