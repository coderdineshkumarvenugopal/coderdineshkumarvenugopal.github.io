import { Code2, Database, Layout, Server, Rocket, Plane, User, BookOpen, Presentation, Stethoscope, Briefcase, Award } from "lucide-react";

export const portfolioData = {
    personal: {
        name: "Dinesh Kumar K V",
        role: "Full Stack Software Engineer",
        description: "Specializing in Java 17+, Spring Boot, and Enterprise SaaS platforms.",
        location: "Bangalore, Karnataka",
        phone: "+91 82486 78568",
        email: "dineshkumarvenugopal3@gmail.com",
        socials: {
            linkedin: "https://linkedin.com/in/kv04",
            github: "https://github.com/coderdineshkumarvenugopal",
            leetcode: "https://leetcode.com/u/kv04",
        },
    },
    skills: [
        "Java", "C", "C++", "Python", "SQL", "JavaScript", "TypeScript",
        "React.js", "Next.js", "Vue.js", "Redux Toolkit", "Tailwind CSS", "Ant Design",
        "Spring Boot", "REST APIs", "Microservices", "Hibernate",
        "AWS", "Docker", "Kubernetes", "MySQL", "PostgreSQL", "MongoDB",
        "Prometheus", "Grafana", "Loki", "Sentry"
    ],
    experience: [
        {
            id: 1,
            role: "Engineering Trainee",
            company: "Aumnee",
            period: "Aug 2025 – Jan 2026",
            description: "Proactively resolved production incidents and executed Root Cause Analysis (RCA) for Loan Origination Systems.",
        },
        {
            id: 2,
            role: "Software Engineering Intern (Frontend)",
            company: "Aumnee",
            period: "Aug 2024 – Apr 2025",
            description: "Optimized application performance by 30% using code splitting and Webpack tuning.",
        },
        {
            id: 3,
            role: "Software Engineering Intern",
            company: "FreshSpar Tech",
            period: "Jan 2024 – Jul 2024",
            description: "Developed user-friendly SaaS platforms using React JS with a focus on UI/UX and cryptography.",
        },
        {
            id: 4,
            role: "Engineering Intern",
            company: "ISRO Propulsion Research Complex",
            period: "Jan 2023 – Feb 2023",
            description: "Developed an image capturing application for the Chandrayaan-3 mission using Structured Text Programming.",
        },
    ],
    projects: [
        {
            id: 1,
            title: "IRCTC - Enhanced UI",
            icon: Plane,
            date: "2025",
            points: [
                "Ticket booking app featuring AI-based UI.",
                "Included dedicated seat booking functionality.",
            ],
            github: "https://github.com/coderdineshkumarvenugopal/irctc-ui",
            demo: "https://coderdineshkumarvenugopal.github.io/irctc-ui/",
        },
        {
            id: 1,
            title: "Library Management",
            icon: Plane,
            date: "2025",
            points: [
                "Library management app",
                "Included fine calculation for overdue books.",
                "Included blocking and unblocking of users.",


            ],
            github: "https://github.com/coderdineshkumarvenugopal/Library-Management",
            demo: "https://library-management-1-xs5s.onrender.com/login",
        },
        {
            id: 1,
            title: "Investment Dashboard",
            icon: Plane,
            date: "2025",
            points: [
                "Investment dashboard app",
                "Included SIP and Lumpsum calculations.",
                "Included tax calculations.",
                "Included capital gains calculations.",

            ],
            github: "https://github.com/coderdineshkumarvenugopal/investment-dashboard-api",
            demo: "https://inversement-calculator.vercel.app/",
        },
        {
            id: 1,
            title: "IRCTC - Enhanced UI",
            icon: Plane,
            date: "2025",
            points: [
                "Ticket booking app featuring AI-based UI.",
                "Included dedicated seat booking functionality.",
            ],
            github: "https://github.com/coderdineshkumarvenugopal/irctc-ui",
            demo: "https://coderdineshkumarvenugopal.github.io/irctc-ui/",
        },
        {
            id: 2,
            title: "Snake Game",
            icon: Code2,
            date: "2024",
            points: [
                "Console application built with Java.",
                "Utilized Stack Data Structures for core game logic.",
            ],
            github: "https://github.com/coderdineshkumarvenugopal/snake-game",
        },
        {
            id: 3,
            title: "Ayush Portal",
            icon: BookOpen,
            date: "2024",
            points: [
                "Collaborative full-stack portal.",
                "Connects Ayurveda startups with potential investors.",
            ],
            github: "https://github.com/coderdineshkumarvenugopal/ayush-portal",
        },
        {
            id: 4,
            title: "Hovel",
            icon: Rocket,
            date: "2023",
            points: [
                "Web application connecting slum communities.",
                "Facilitates communication with government agencies.",
            ],
            github: "https://github.com/coderdineshkumarvenugopal/hovel",
        },
        {
            id: 5,
            title: "PregMed",
            icon: Stethoscope,
            date: "2023",
            points: [
                "Healthcare app providing remote maternal health information.",
                "Integrates information on various maternal benefits.",
            ],
            github: "https://github.com/coderdineshkumarvenugopal/pregmed",
        }
    ],
    education: [
        {
            id: 1,
            degree: "B.E. in Electronics and Communication Engineering",
            institution: "Sri Krishna College of Engineering and Technology",
            cgpa: "8.69/10",
            period: "2020 - 2025"
        }
    ],
    achievements: [
        {
            id: 1,
            title: "2nd place at Inter-college Hackathon",
            icon: Award
        },
        {
            id: 2,
            title: "Student Volunteer at IEEE Madras Section",
            icon: User
        }
    ],
    certifications: [
        { id: 1, title: "Data Structures and Algorithms (Java & JS)", icon: Database },
        { id: 2, title: "React - The Complete Guide", icon: Layout },
        { id: 3, title: "Front End Web Development", icon: Layout },
        { id: 4, title: "Data Visualization", icon: Presentation },
        { id: 5, title: "Machine Learning", icon: Server },
    ]
};
