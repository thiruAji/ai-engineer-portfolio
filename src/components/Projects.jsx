import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
    const [filter, setFilter] = useState('All');

    const projects = [
        {
            title: 'Sentiment Analysis System',
            category: 'NLP',
            description: 'Advanced NLP model for real-time sentiment analysis of social media data using BERT and transformers.',
            tech: ['PyTorch', 'BERT', 'FastAPI', 'Docker'],
            metrics: '92% accuracy on test data',
            image: '🤖',
            link: '#',
        },
        {
            title: 'Object Detection Pipeline',
            category: 'Computer Vision',
            description: 'Real-time object detection system using YOLO for automated surveillance and monitoring.',
            tech: ['TensorFlow', 'YOLO', 'OpenCV', 'AWS'],
            metrics: '30 FPS processing speed',
            image: '👁️',
            link: '#',
        },
        {
            title: 'Predictive Maintenance AI',
            category: 'Predictive Analytics',
            description: 'Machine learning model predicting equipment failures before they occur, reducing downtime by 40%.',
            tech: ['scikit-learn', 'XGBoost', 'Pandas', 'MLflow'],
            metrics: '95% prediction accuracy',
            image: '⚙️',
            link: '#',
        },
        {
            title: 'Chatbot with RAG',
            category: 'NLP',
            description: 'Intelligent chatbot using Retrieval-Augmented Generation for context-aware customer support.',
            tech: ['LangChain', 'GPT-4', 'Pinecone', 'Python'],
            metrics: '85% user satisfaction',
            image: '💬',
            link: '#',
        },
        {
            title: 'Image Classification App',
            category: 'Computer Vision',
            description: 'Mobile app for plant disease detection using convolutional neural networks.',
            tech: ['TensorFlow Lite', 'React Native', 'Flask'],
            metrics: '10K+ active users',
            image: '🌿',
            link: '#',
        },
        {
            title: 'Time Series Forecasting',
            category: 'Predictive Analytics',
            description: 'LSTM-based model for sales forecasting with attention mechanism for improved accuracy.',
            tech: ['PyTorch', 'LSTM', 'Pandas', 'Streamlit'],
            metrics: 'MAPE < 5%',
            image: '📈',
            link: '#',
        },
    ];

    const categories = ['All', 'NLP', 'Computer Vision', 'Predictive Analytics'];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="section projects">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>

                <div className="project-filters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={`filter-btn ${filter === category ? 'active' : ''}`}
                            onClick={() => setFilter(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project, index) => (
                        <div key={index} className="project-card card">
                            <div className="project-icon">{project.image}</div>
                            <div className="project-content">
                                <span className="project-category">{project.category}</span>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                                <div className="project-metrics">
                                    <span className="gradient-text">✨ {project.metrics}</span>
                                </div>
                                <a href={project.link} className="project-link">
                                    View Project →
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
