import React from 'react';
import './About.css';

const About = () => {
    const stats = [
        { number: '15+', label: 'AI Projects' },
        { number: '8+', label: 'ML Models Deployed' },
        { number: '3+', label: 'Years Experience' },
        { number: '95%', label: 'Model Accuracy' },
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="about-content">
                    <div className="about-text">
                        <p className="intro">
                            I'm a passionate <span className="gradient-text">AI Engineer</span> with a strong
                            background in machine learning, deep learning, and natural language processing.
                        </p>
                        <p>
                            My journey in AI began with a fascination for how machines can learn from data
                            and make intelligent decisions. Over the years, I've worked on diverse projects
                            ranging from computer vision systems to predictive analytics platforms.
                        </p>
                        <p>
                            I specialize in building scalable ML pipelines, optimizing model performance,
                            and deploying production-ready AI solutions. My approach combines solid theoretical
                            understanding with practical implementation skills to deliver impactful results.
                        </p>
                        <p>
                            When I'm not training models or optimizing algorithms, I enjoy contributing to
                            open-source projects, writing technical articles, and exploring the latest
                            advancements in AI research.
                        </p>
                    </div>

                    <div className="about-stats">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card glass">
                                <h3 className="gradient-text">{stat.number}</h3>
                                <p>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
