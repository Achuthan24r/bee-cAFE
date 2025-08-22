'use client'

import { useState, useEffect } from 'react'

interface MenuItem {
    id: number
    name: string
    description: string
    price: string
    category: string
}

interface ContactForm {
    name: string
    email: string
    message: string
}

export default function Home() {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([])
    const [contactForm, setContactForm] = useState<ContactForm>({
        name: '',
        email: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        // Fetch menu items from API
        fetchMenuItems()

        // Add scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible')
                }
            })
        }, observerOptions)

        // Observe elements for animation
        document.querySelectorAll('.menu-category, .feature, .info-item').forEach(el => {
            observer.observe(el)
        })

        return () => observer.disconnect()
    }, [])

    const fetchMenuItems = async () => {
        try {
            const response = await fetch('/api/menu')
            const data = await response.json()
            setMenuItems(data)
        } catch (error) {
            console.error('Error fetching menu items:', error)
        }
    }

    const handleContactSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(contactForm),
            })

            if (response.ok) {
                alert('Thank you for your message! We\'ll get back to you soon.')
                setContactForm({ name: '', email: '', message: '' })
            } else {
                alert('Error sending message. Please try again.')
            }
        } catch (error) {
            console.error('Error submitting form:', error)
            alert('Error sending message. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    const groupedMenuItems = menuItems.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = []
        }
        acc[item.category].push(item)
        return acc
    }, {} as Record<string, MenuItem[]>)

    return (
        <main>
            {/* Navigation */}
            <nav className="navbar">
                <div className="nav-container">
                    <div className="nav-logo">
                        <i className="fas fa-coffee"></i>
                        <span>Bee Cafe</span>
                    </div>
                    <ul className="nav-menu">
                        <li><a onClick={() => scrollToSection('home')}>Home</a></li>
                        <li><a onClick={() => scrollToSection('about')}>About</a></li>
                        <li><a onClick={() => scrollToSection('menu')}>Menu</a></li>
                        <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
                    </ul>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="hero">
                <div className="hero-content">
                    <h1>Welcome to Bee Cafe</h1>
                    <p>Where every cup tells a story of passion, quality, and exceptional taste</p>
                    <a className="cta-button" onClick={() => scrollToSection('menu')}>Explore Our Menu</a>
                </div>
                <div className="hero-image">
                    <div className="coffee-cup-placeholder">
                        <i className="fas fa-coffee"></i>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="about">
                <div className="container">
                    <h2>Our Story</h2>
                    <div className="about-content">
                        <div className="about-text">
                            <p>Founded in 2015, Bee Cafe has been serving the finest coffee to our community for over 8 years. We source our beans directly from sustainable farms around the world, ensuring every cup supports both quality and ethical practices.</p>
                            <p>Our passionate baristas craft each drink with precision and care, creating an experience that goes beyond just great coffee.</p>
                        </div>
                        <div className="about-features">
                            <div className="feature">
                                <i className="fas fa-leaf"></i>
                                <div>
                                    <h3>Sustainable Sourcing</h3>
                                    <p>Direct trade with coffee farmers</p>
                                </div>
                            </div>
                            <div className="feature">
                                <i className="fas fa-heart"></i>
                                <div>
                                    <h3>Crafted with Love</h3>
                                    <p>Every cup made to perfection</p>
                                </div>
                            </div>
                            <div className="feature">
                                <i className="fas fa-users"></i>
                                <div>
                                    <h3>Community Focused</h3>
                                    <p>Supporting local community</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Menu Section */}
            <section id="menu" className="menu">
                <div className="container">
                    <h2>Our Menu</h2>
                    <div className="menu-categories">
                        {Object.entries(groupedMenuItems).map(([category, items]) => (
                            <div key={category} className="menu-category">
                                <h3>{category}</h3>
                                <div className="menu-items">
                                    {items.map((item) => (
                                        <div key={item.id} className="menu-item">
                                            <div className="item-info">
                                                <h4>{item.name}</h4>
                                                <p>{item.description}</p>
                                            </div>
                                            <span className="price">{item.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="contact">
                <div className="container">
                    <h2>Visit Us</h2>
                    <div className="contact-content">
                        <div className="contact-info">
                            <div className="info-item">
                                <i className="fas fa-map-marker-alt"></i>
                                <div>
                                    <h3>Location</h3>
                                    <p>Achu's House<br />Main Street<br />City, State 12345</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <i className="fas fa-clock"></i>
                                <div>
                                    <h3>Hours</h3>
                                    <p>Monday - Friday: 6:00 AM - 8:00 PM<br />
                                        Saturday - Sunday: 7:00 AM - 9:00 PM</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <i className="fas fa-phone"></i>
                                <div>
                                    <h3>Contact</h3>
                                    <p>Phone: 8899006655<br />
                                        Email: hello@beecafe.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="contact-form">
                            <h3>Get in Touch</h3>
                            <form onSubmit={handleContactSubmit}>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    value={contactForm.name}
                                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                    required
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    value={contactForm.email}
                                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                    required
                                />
                                <textarea
                                    placeholder="Your Message"
                                    rows={5}
                                    value={contactForm.message}
                                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                                    required
                                />
                                <button type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-logo">
                            <i className="fas fa-coffee"></i>
                            <span>Bee Cafe</span>
                        </div>
                        <div className="social-links">
                            <a href="#"><i className="fab fa-facebook"></i></a>
                            <a href="#"><i className="fab fa-instagram"></i></a>
                            <a href="#"><i className="fab fa-twitter"></i></a>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2025 Bee Cafe. All rights reserved. | Created by Achuthan</p>
                    </div>
                </div>
            </footer>
        </main>
    )
}