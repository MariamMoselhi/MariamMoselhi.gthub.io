// All the lists on the portfolio live here (name, tagline and contacts are in index.html).
(function () {
  "use strict";
  const gh = "https://github.com/MariamMoselhi/";
  const p = (emoji, title, blurb, tags, repo) => ({ emoji, title, blurb, tags: tags.split(", "), repo });
  const stop = (kind, when, title, place, points, tech) => ({ kind, when, title, place, points, tech: tech && tech.split(", ") });

  window.PORTFOLIO = {
    avatarLines: ["Hi! Poke me again 👋", "Ask me about RAG. I dare you.", "My agents do the chores.", "Have you tried the arcade?"],
    oracleFacts: [
      "She graduated in Computer Engineering with 91.57%.",
      "She won 1st place in the AI Battle track of the HCA Hackathon 2025.",
      "She went to Maadi STEM High School.",
      "She speaks Arabic natively and English at C1 level.",
    ],
    education: [
      { when: "2021 – 2026", title: "B.E. Computer Engineering", place: "Faculty of Engineering, Capital University", note: "Overall grade: 91.573%" },
      { when: "2021", title: "High School Diploma", place: "Maadi STEM High School", note: "Grade: B+" },
    ],
    journey: [
      stop("Now", "Dec 2026 – Present", "Applied AI & GenAI Development Trainee", "Sprints × ITIDA · Train-to-Hire Program", [
        "Building stateful, tool-using AI agents with LangGraph, including an end-to-end agentic Procure-to-Pay system.",
        "Engineering RAG pipelines with LangChain, SQL and LLM APIs.",
        "Working in 2-week agile sprints with weekly milestones, leading to a live Demo Day.",
      ], "LangGraph, LangChain, Pydantic AI, n8n, Langfuse, Docker, Linux"),
      stop("Now", "Sep 2026 – Present", "AI Engineering Mentee", "Mentorship with Eng. Ahmed Shafik", [
        "Built a multi-provider AI assistant (OpenRouter, Groq) and RAG pipelines with ChromaDB.",
        "Developed FastAPI REST APIs with document ingestion, Redis conversation memory and rate limiting.",
        "Debugged retrieval failures, explored MongoDB and Celery, and practised business analysis and solution design.",
      ], "Python, FastAPI, ChromaDB, Redis, LM Studio, MongoDB, Celery"),
      stop("Work", "Jul – Aug 2025", "AI Tester Intern", "Ejada Systems Corporation", [
        "Worked with LLMs, RAG systems and model evaluation.",
        "Built tools to evaluate generated summaries and grade image quality.",
        "Applied AI testing processes (Agile and Waterfall) with test case generation.",
      ]),
      stop("Training", "Jul 2025", "Natural Language Processing Track", "National Telecommunication Institute", [
        "Built NLP applications with machine and deep learning (BoW, TF-IDF, N-grams).",
        "Fine-tuned LLMs and explored agentic AI with CrewAI.",
      ]),
      stop("Training", "Oct 2024 – May 2025", "IBM AI & Data Science Track", "Digital Egypt Pioneers Initiative", [
        "Python, SQL, EDA, machine learning, deep learning and data visualization.",
        "Hands-on projects covering model development, evaluation and cloud AI tools.",
      ]),
      stop("Training", "Sep 2024", "Artificial Intelligence Training", "National Telecommunication Institute", [
        "Built machine and deep learning models with TensorFlow.",
        "Explored image classification, neural networks and Huawei Cloud EI.",
      ]),
    ],
    projects: [
      p("🏠", "EstateIQ", "Real estate chatbot over scraped Saudi listings, with hybrid retrieval and source-grounded answers.", "FastAPI, Hybrid RAG, BM25, MiniLM, OpenRouter, Docker", gh + "EstateIQ"),
      p("🍎", "AI Teacher Assistant", "Turns documents, websites, images, audio and video into lectures, slides, quizzes and worksheets, with a research agent for educators.", "AI Agents, Llama 3.3, ReportLab, OCR", gh + "AI-Teacher-Assistant"),
      p("🕸️", "GraphRAG Library", "Hybrid RAG combining graph reasoning, vector search, BM25 and re-ranking with internal answer grading.", "Llama 3.3, Neo4j, FAISS, BM25, Cross-encoder", gh + "GraphRAG_Library"),
      p("🗣️", "ETA: E-Learning Talking Avatar", "Turns documents into multilingual animated videos with summarization, voice cloning and lip-synced avatars.", "Multimodal AI, mT5, XTTS, SadTalker"),
      p("🎬", "VideoRAG", "Question answering over videos and documents, grounded in timestamps, built without LangChain.", "ChromaDB, Qwen, Whisper, EasyOCR, Streamlit", "https://github.com/mxrxm/VideoRag"),
      p("🖼️", "VisiGrade", "Scores image clarity, contrast, brightness and noise, with CSV output for dataset curation.", "Python, OpenCV, NumPy, BRISQUE", gh + "VisiGrade"),
      p("📝", "Summatrix", "Scores English and Arabic summaries on precision, recall, coherence and fluency.", "SentenceTransformers, Qwen 2.5, NLTK", gh + "summatrix"),
    ],
    inTheLab: [
      p("🧾", "Agentic Procure-to-Pay", "Multi-step agents that automate a business purchasing workflow.", "LangGraph, Python"),
      p("💬", "Multi-provider AI Assistant", "RAG assistant with persistent memory and rate limiting.", "FastAPI, ChromaDB, Redis"),
    ],
    skills: [
      ["💻", "Programming", "Python, C/C++, Java, SQL, JavaScript, HTML/CSS"],
      ["🤖", "GenAI & Agents", "RAG, LangChain, LangGraph, CrewAI, Pydantic AI, n8n, Langfuse"],
      ["🧠", "ML & Data", "Scikit-learn, PyTorch, Hugging Face, EDA, Feature Engineering"],
      ["⚙️", "Backend & Data Stores", "FastAPI, Redis, ChromaDB, MongoDB, Celery"],
      ["🛠️", "Tools & Cloud", "Git, Docker, Linux, Jupyter, IBM Cloud, Huawei Cloud"],
      ["🤝", "Soft Skills", "Teamwork, Critical Thinking, Project Planning, Communication"],
    ].map(([emoji, group, items]) => ({ emoji, group, items: items.split(", ") })),
  };
})();
