/**
 * Portfolio Data
 * Stores all content for the portfolio website.
 * This file is loaded before main.js to ensure data is available.
 */

window.portfolioData = {
    projects: [
        {
            "id": "1",
            "title": "A playfull game",
            "description": "A playfull game",
            "image": "assets/images/Hangman_OG-logo.png",
            "githubUrl": "https://github.com/emeraldz774/hangman.git",
            "liveDemoAvailable": true,
            "liveDemoUrl": "https://github.com/emeraldz774/hangman.git",
            "tags": [
                "Web",
                "Full-Stack"
            ]
        },
        {
            "id": "2",
            "title": "A pattern game",
            "description": "A pattern game",
            "image": "assets/images/pattern.png",
            "githubUrl": "https://github.com/emeraldz774/pattern.git",
            "liveDemoAvailable": true,
            "liveDemoUrl": "https://github.com/emeraldz774/pattern.git",
            "tags": [
                "Web"
            ]
        }
    ],
    education: [
        {
            "institution": "University of Technology",
            "program": "Bachelor of Science in Computer Science",
            "startDate": "2019",
            "endDate": "2023",
            "location": "New York, USA",
            "notes": [
                "Specialized in Software Engineering and AI",
                "Dean's List for Academic Excellence",
                "Completed capstone project on Machine Learning"
            ]
        },
        {
            "institution": "Algorithmics Academy Online",
            "program": "Full-Stack Web Development Bootcamp",
            "startDate": "2023",
            "endDate": "2024",
            "location": "Online",
            "notes": [
                "Intensive 6-month program",
                "Built 10+ real-world projects",
                "Learned modern frameworks and best practices"
            ]
        },
        {
            "institution": "High School of Sciences",
            "program": "High School Diploma - Science Track",
            "startDate": "2016",
            "endDate": "2019",
            "location": "Boston, USA",
            "notes": [
                "Focus on Mathematics and Physics",
                "Computer Science Club President"
            ]
        }
    ],
    skills: [
        {
            "category": "Programming Languages",
            "items": [
                { "name": "JavaScript", "level": "Advanced", "icon": "devicon-javascript-plain colored" },
                { "name": "Python", "level": "Advanced", "icon": "devicon-python-plain colored" },
                { "name": "HTML", "level": "Advanced", "icon": "devicon-html5-plain colored" },
                { "name": "CSS", "level": "Advanced", "icon": "devicon-css3-plain colored" }
            ]
        },
        {
            "category": "Databases & Framework",
            "items": [
                { "name": "SQLITE3", "level": "Advanced", "icon": "devicon-sqlite-plain-wordmark" },
                { "name": "Flask", "level": "Intermediate", "icon": "devicon-flask-original-wordmark" }
            ]
        },
        {
            "category": "DevOps & Tools",
            "items": [
                { "name": "Vs Code", "level": "Advanced", "icon": "devicon-vscode-plain colored" },
                { "name": "Git", "level": "Advanced", "icon": "devicon-git-plain colored" }
            ]
        }
    ]
};
