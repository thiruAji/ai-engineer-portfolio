import React from 'react';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: 'ML/AI Frameworks',
            skills: [
                { name: 'TensorFlow', level: 90 },
                { name: 'PyTorch', level: 85 },
                { name: 'scikit-learn', level: 95 },
                { name: 'Keras', level: 88 },
            ],
        },
        {
            title: 'Programming Languages',
            skills: [
                { name: 'Python', level: 95 },
                { name: 'SQL', level: 85 },
                { name: 'R', level: 75 },
                { name: 'JavaScript', level: 70 },
            ],
        },
        {
            title: 'Data & MLOps',
            skills: [
                { name: 'Pandas & NumPy', level: 92 },
                { name: 'Docker', level: 80 },
                { name: 'MLflow', level: 75 },
                { name: 'AWS/GCP', level: 78 },
            ],
        },
        {
            title: 'AI Specializations',
            skills: [
                { name: 'Deep Learning', level: 90 },
                { name: 'NLP', level: 85 },
                { name: 'Computer Vision', level: 82 },
                { name: 'Reinforcement Learning', level: 75 },
            ],
        },
    ];

    return (
        <section id="skills" className="section skills">
            <div className="container">
                <h2 className="section-title">Skills & Expertise</h2>

                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-category card">
                            <h3>{category.title}</h3>
                            <div className="skills-list">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex} className="skill-item">
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-percentage">{skill.level}%</span>
                                        </div>
                                        <div className="skill-bar">
                                            <div
                                                className="skill-progress"
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
