import React from 'react';
import './Experience.css';

const Experience = () => {
    const timeline = [
        {
            year: '2023 - Present',
            role: 'Senior AI Engineer',
            company: 'Tech Innovation Labs',
            description: 'Leading AI research and development for enterprise-scale machine learning solutions. Built and deployed 5+ production ML models.',
            achievements: [
                'Improved model accuracy by 25% through advanced feature engineering',
                'Reduced inference time by 40% via model optimization',
                'Mentored junior ML engineers and established best practices',
            ],
        },
        {
            year: '2021 - 2023',
            role: 'Machine Learning Engineer',
            company: 'DataCorp Solutions',
            description: 'Developed NLP and computer vision models for various client projects. Specialized in deep learning and MLOps.',
            achievements: [
                'Deployed 10+ ML models to production using Docker and Kubernetes',
                'Built automated ML pipeline reducing deployment time by 60%',
                'Implemented A/B testing framework for model performance evaluation',
            ],
        },
        {
            year: '2020 - 2021',
            role: 'AI Research Intern',
            company: 'University AI Lab',
            description: 'Conducted research on reinforcement learning and neural architecture search. Published 2 papers in peer-reviewed journals.',
            achievements: [
                'Developed novel RL algorithm for robot navigation',
                'Contributed to open-source ML frameworks',
                'Presented research at international AI conference',
            ],
        },
    ];

    const education = [
        {
            year: '2018 - 2020',
            degree: 'Master of Science in Artificial Intelligence',
            institution: 'Tech University',
            details: 'Thesis: Advanced Deep Learning for Computer Vision',
        },
        {
            year: '2014 - 2018',
            degree: 'Bachelor of Science in Computer Science',
            institution: 'State University',
            details: 'Focus: Machine Learning & Data Science',
        },
    ];

    return (
        <section id="experience" className="section experience">
            <div className="container">
                <h2 className="section-title">Experience & Education</h2>

                <div className="experience-content">
                    <div className="timeline-section">
                        <h3 className="subsection-title">Work Experience</h3>
                        <div className="timeline">
                            {timeline.map((item, index) => (
                                <div key={index} className="timeline-item">
                                    <div className="timeline-marker"></div>
                                    <div className="timeline-content card">
                                        <span className="timeline-year">{item.year}</span>
                                        <h4>{item.role}</h4>
                                        <p className="company gradient-text">{item.company}</p>
                                        <p className="description">{item.description}</p>
                                        <ul className="achievements">
                                            {item.achievements.map((achievement, i) => (
                                                <li key={i}>{achievement}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="education-section">
                        <h3 className="subsection-title">Education</h3>
                        {education.map((item, index) => (
                            <div key={index} className="education-card card">
                                <span className="timeline-year">{item.year}</span>
                                <h4>{item.degree}</h4>
                                <p className="institution gradient-text">{item.institution}</p>
                                <p className="details">{item.details}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
