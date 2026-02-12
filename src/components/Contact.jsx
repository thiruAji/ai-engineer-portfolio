import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically send the form data to a backend
        alert('Thank you for your message! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    const contactInfo = [
        {
            icon: '📧',
            label: 'Email',
            value: 'your.email@example.com',
            link: 'mailto:your.email@example.com',
        },
        {
            icon: '💼',
            label: 'LinkedIn',
            value: 'linkedin.com/in/yourprofile',
            link: 'https://linkedin.com/in/yourprofile',
        },
        {
            icon: '🐙',
            label: 'GitHub',
            value: 'github.com/yourusername',
            link: 'https://github.com/yourusername',
        },
        {
            icon: '🐦',
            label: 'Twitter',
            value: '@yourusername',
            link: 'https://twitter.com/yourusername',
        },
    ];

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>

                <div className="contact-content">
                    <div className="contact-info">
                        <h3>Let's Connect</h3>
                        <p className="contact-intro">
                            I'm always interested in hearing about new projects, opportunities,
                            or just chatting about AI and machine learning. Feel free to reach out!
                        </p>

                        <div className="contact-methods">
                            {contactInfo.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-method glass"
                                >
                                    <span className="contact-icon">{item.icon}</span>
                                    <div className="contact-details">
                                        <span className="contact-label">{item.label}</span>
                                        <span className="contact-value">{item.value}</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    <form className="contact-form card" onSubmit={handleSubmit}>
                        <h3>Send a Message</h3>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Your Name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="your.email@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                placeholder="Your message..."
                            ></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary">
                            Send Message
                        </button>
                    </form>
                </div>

                <footer className="footer">
                    <p>&copy; 2026 AI Engineer Portfolio. Built with React & passion for AI.</p>
                    <p className="footer-tagline gradient-text">
                        Crafting intelligent solutions, one model at a time ✨
                    </p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
