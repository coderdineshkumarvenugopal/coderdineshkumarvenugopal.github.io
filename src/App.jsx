import React from 'react'
import Navbar from './components/Navigation/Navbar'
import Hero from './components/Hero/Hero'
import Skills from './components/Sections/Skills'
import ExperienceTimeline from './components/Experience/ExperienceTimeline'
import Projects from './components/Sections/Projects'
import Certifications from './components/Sections/Certifications'
import Education from './components/Sections/Education'
import ContactForm from './components/Contact/ContactForm'

function App() {
    return (
        <div className="bg-background min-h-screen font-sans">
            <Navbar />
            <div className="relative z-10 w-full">
                <Hero />
                <Skills />
                <ExperienceTimeline />
                <Education />
                <Projects />
                <Certifications />
                <ContactForm />

                {/* Footer */}
                <footer className="border-t border-white/5 py-8 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Dinesh Kumar K V. Built to scale.</p>
                </footer>
            </div>
        </div>
    )
}

export default App
