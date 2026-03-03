document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const instructorId = params.get("id");

    const coursesData = {
        1: {
            title: "Web Development Bootcamp",
            description: "Learn HTML, CSS, JavaScript from scratch.",
            price: "$99",
            instructorId: 1,
            instructor: "John Smith",
            instructorImage: "images/instructors/john.png",
            preview: "images/courses/Course1.png",
            curriculum: [
        "Introduction to HTML",
        "CSS Fundamentals",
        "JavaScript Basics",
        "Building Your First Project"
    ],
            reviews: ["Amazing course!", "Very practical and clear."]
        },
        2: {
            title: "Machine Learning Basics",
            description: "Introduction to ML and AI concepts.",
            price: "$120",
            instructorId: 2,
            instructor: "Sarah Ahmed",
            instructorImage: "images/instructors/sarah.jpg",
            preview: "images/courses/Course2.png",
            curriculum: [
            "What is Machine Learning?",
            "Supervised vs Unsupervised Learning",
            "Linear Regression",
            "Building ML Model"
             ],

            reviews: ["Loved it!", "Great explanation."]
        },
        3: {
        title: "Dental Health Basics",
        description: "Foundations of oral hygiene and dental care.",
        price: "$80",
        instructorId: 3,
        instructor: "Dr. Emily Carter",
        instructorImage: "images/instructors/emily.jpg",
        preview: "images/courses/Course3.png",
        curriculum: [
            "Introduction to Dental Health",
            "Daily Oral Hygiene",
            "Common Dental Issues",
            "Preventive Care"
        ],
        reviews: ["Very informative!", "Helped me improve my dental routine."]
    },
    4: {
        title: "Animal Welfare and Ethics",
        description: "Explore ethical treatment and welfare of animals.",
        price: "$95",
        instructorId: 4,
        instructor: "Michael Green",
        instructorImage: "images/instructors/michael.jpg",
        preview: "images/courses/Course4.png",
        curriculum: [
            "Principles of Animal Welfare",
            "Ethical Considerations",
            "Animal Rights Movements",
            "Practical Applications"
        ],
        reviews: ["Eye-opening!", "Great for animal lovers."]
    },
    5: {
        title: "Makeup Basics",
        description: "Learn essential makeup techniques and styles.",
        price: "$70",
        instructorId: 5,
        instructor: "Sophia Lee",
        instructorImage: "images/instructors/sophia.jpg",
        preview: "images/courses/Course5.png",
        curriculum: [
            "Skin Preparation",
            "Foundation & Concealer",
            "Eye Makeup Essentials",
            "Day to Night Looks"
        ],
        reviews: ["Loved the tutorials!", "Easy to follow."]
    },
    6: {
        title: "Plant Cultivation Essentials",
        description: "Basics of growing and caring for plants.",
        price: "$85",
        instructorId: 6,
        instructor: "David Johnson",
        instructorImage: "images/instructors/david.jpeg",
        preview: "images/courses/Course6.png",
        curriculum: [
            "Soil and Nutrients",
            "Watering Techniques",
            "Light and Growth",
            "Common Plant Care"
        ],
        reviews: ["Perfect for beginners!", "My plants are thriving."]
    },
     7: {
        title: "Fashion Design Fundamentals",
        description: "Introduction to fashion design and creativity.",
        price: "$110",
        instructorId: 7,
        instructor: "Anna Martinez",
        instructorImage: "images/instructors/anna.jpg",
        preview: "images/courses/Course7.png",
        curriculum: [
            "History of Fashion",
            "Design Principles",
            "Sketching & Patterns",
            "Creating Your First Collection"
        ],
        reviews: ["Very inspiring!", "Great for aspiring designers."]
    },
    8: {
        title: "Cinema Acting Essentials",
        description: "Learn the basics of acting for film.",
        price: "$130",
        instructorId: 8,
        instructor: "James Brown",
        instructorImage: "images/instructors/james.jpg",
        preview: "images/courses/Course8.png",
        curriculum: [
            "Introduction to Acting",
            "Voice & Movement",
            "Character Development",
            "On-Camera Techniques"
        ],
        reviews: ["Fantastic course!", "Boosted my confidence."]
    },
     9: {
        title: "Communication Networks",
        description: "Understand the fundamentals of networking.",
        price: "$140",
        instructorId: 9,
        instructor: "Dr. Laura Chen",
        instructorImage: "images/instructors/laura.jpg",
        preview: "images/courses/Course9.png",
        curriculum: [
            "Basics of Networking",
            "Network Protocols",
            "Wireless Communication",
            "Network Security"
        ],
        reviews: ["Very technical!", "Great explanations."]
    },
    10: {
        title: "Cloud Computing",
        description: "Introduction to cloud platforms and services.",
        price: "$150",
        instructorId: 10,
        instructor: "Robert Wilson",
        instructorImage: "images/instructors/robert.jpg",
        preview: "images/courses/Course10.png",
        curriculum: [
            "Cloud Fundamentals",
            "Popular Cloud Platforms",
            "Deployment Models",
            "Cloud Security"
        ],
        reviews: ["Extremely useful!", "Helped me at work."]
    },
    11: {
        title: "Machine Learning",
        description: "Deeper dive into ML algorithms and applications.",
        price: "$160",
        instructorId: 2,
        instructor: "Sarah Ahmed",
        instructorImage: "images/instructors/sarah.jpg",
        preview: "images/courses/Course11.png",
        curriculum: [
            "ML Algorithms",
            "Model Training",
            "Evaluation Metrics",
            "Real-world Applications"
        ],
        reviews: ["Advanced but clear!", "Loved the projects."]
    },
    12: {
        title: "Cybersecurity Fundamentals",
        description: "Learn the basics of securing systems and data.",
        price: "$135",
        instructorId: 11,
        instructor: "Daniel Kim",
        instructorImage: "images/instructors/daniel.jpg",
        preview: "images/courses/Course12.png",
        curriculum: [
            "Introduction to Cybersecurity",
            "Threats & Vulnerabilities",
            "Security Tools",
            "Best Practices"
        ],
        reviews: ["Very practical!", "Great for beginners."]
    },
    13: {
        title: "Programming Language Foundations",
        description: "Explore the core concepts of programming languages.",
        price: "$125",
        instructorId: 12,
        instructor: "Olivia White",
        instructorImage: "images/instructors/olivia.jpg",
        preview: "images/courses/Course13.png",
        curriculum: [
            "Syntax & Semantics",
            "Data Types",
            "Control Structures",
            "Functions & Modules"
        ],
        reviews: ["Solid foundation!", "Clear explanations."]
    },
    14: {
        title: "Microprocessor & Logic Systems",
        description: "Learn about microprocessors and digital logic.",
        price: "$145",
        instructorId: 13,
        instructor: "Dr. Ahmed Hassan",
        instructorImage: "images/instructors/ahmed.jpg",
        preview: "images/courses/Course14.png",
        curriculum: [
            "Digital Logic Basics",
            "Microprocessor Architecture",
            "Assembly Language",
            "Practical Applications"
        ],
        reviews: ["Very technical!", "Great for engineering students."]
    },
    15: {
        title: "Web Foundations",
        description: "Introduction to the basics of web technologies.",
        price: "$100",
        instructorId: 14,
        instructor: "Emily Davis",
        instructorImage: "images/instructors/emilyD.jpg",
        preview: "images/courses/Course15.png",
        curriculum: [
            "How the Web Works",
            "HTML Basics",
            "CSS Styling",
            "Simple Web Projects"
        ],
        reviews: ["Perfect for beginners!", "Loved the examples."]
    },
    16: {
        title: "Introduction to Artificial Intelligence",
        description: "Explore the fundamentals of AI.",
        price: "$155",
        instructorId: 15,
        instructor: "Dr. Mark Thompson",
        instructorImage: "images/instructors/mark.jpg",
        preview: "images/courses/Course16.png",
        curriculum: [
            "What is AI?",
            "AI History",
            "Key Concepts",
            "Applications of AI"
        ],
        reviews: ["Very engaging!", "Great introduction."]
    }
    };

    const instructorsData = {
    1: {
        name: "John Smith",
        image: "images/instructors/john.png",
        bio: "Senior Web Developer with over 10 years of experience in full-stack development and mentoring students worldwide.",
        qualifications: [
            "MSc Computer Science",
            "Senior Frontend Engineer",
            "Certified JavaScript Developer"
        ],
        reviews: [
            "Very clear explanations!",
            "Helped me build my first website."
        ]
    },

    2: {
        name: "Sarah Ahmed",
        image: "images/instructors/sarah.jpg",
        bio: "Machine Learning specialist passionate about AI research and real-world applications.",
        qualifications: [
            "PhD Artificial Intelligence",
            "Data Scientist",
            "ML Researcher"
        ],
        reviews: [
            "Explains complex topics simply.",
            "Best AI instructor!"
        ]
    },

    3: {
        name: "Dr. Emily Carter",
        image: "images/instructors/emily.jpg",
        bio: "Dental health expert dedicated to promoting oral hygiene awareness.",
        qualifications: [
            "Doctor of Dental Surgery",
            "Public Health Specialist",
            "10+ Years Clinical Experience"
        ],
        reviews: [
            "Very informative course.",
            "Practical and easy to follow."
        ]
    },

    4: {
        name: "Michael Green",
        image: "images/instructors/michael.jpg",
        bio: "Animal welfare advocate and ethics educator.",
        qualifications: [
            "MA Ethics & Philosophy",
            "Animal Rights Activist",
            "Public Speaker"
        ],
        reviews: [
            "Eye-opening content!",
            "Great ethical discussions."
        ]
    },

    5: {
        name: "Sophia Lee",
        image: "images/instructors/sophia.jpg",
        bio: "Professional makeup artist helping beginners master beauty techniques.",
        qualifications: [
            "Certified Makeup Artist",
            "Beauty Industry Consultant",
            "Fashion Show Stylist"
        ],
        reviews: [
            "Loved the tutorials!",
            "Very beginner friendly."
        ]
    },

    6: {
        name: "David Johnson",
        image: "images/instructors/david.jpeg",
        bio: "Plant cultivation expert and sustainable agriculture advocate.",
        qualifications: [
            "BSc Agricultural Science",
            "Urban Gardening Specialist",
            "Sustainability Consultant"
        ],
        reviews: [
            "My plants are thriving now!",
            "Clear and practical tips."
        ]
    },

    7: {
        name: "Anna Martinez",
        image: "images/instructors/anna.jpg",
        bio: "Creative fashion designer inspiring students worldwide.",
        qualifications: [
            "BA Fashion Design",
            "International Designer",
            "Runway Experience"
        ],
        reviews: [
            "Very inspiring!",
            "Great creativity boost."
        ]
    },

    8: {
        name: "James Brown",
        image: "images/instructors/james.jpg",
        bio: "Professional film actor and acting coach.",
        qualifications: [
            "Film & Theatre Graduate",
            "10+ Film Appearances",
            "Acting Workshop Leader"
        ],
        reviews: [
            "Boosted my confidence!",
            "Fantastic teaching style."
        ]
    },

    9: {
        name: "Dr. Laura Chen",
        image: "images/instructors/laura.jpg",
        bio: "Networking expert specializing in communication systems.",
        qualifications: [
            "PhD Communication Engineering",
            "Network Architect",
            "Cybersecurity Consultant"
        ],
        reviews: [
            "Very technical but clear.",
            "Excellent explanations."
        ]
    },

    10: {
        name: "Robert Wilson",
        image: "images/instructors/robert.jpg",
        bio: "Cloud computing professional with enterprise experience.",
        qualifications: [
            "AWS Certified Architect",
            "Cloud Solutions Engineer",
            "DevOps Specialist"
        ],
        reviews: [
            "Extremely useful course!",
            "Helped me at work."
        ]
    },

    11: {
        name: "Daniel Kim",
        image: "images/instructors/daniel.jpg",
        bio: "Cybersecurity analyst focused on system protection.",
        qualifications: [
            "Certified Ethical Hacker",
            "Security Analyst",
            "Information Security Expert"
        ],
        reviews: [
            "Very practical!",
            "Great for beginners."
        ]
    },

    12: {
        name: "Olivia White",
        image: "images/instructors/olivia.jpg",
        bio: "Programming languages researcher and university lecturer.",
        qualifications: [
            "MSc Software Engineering",
            "University Lecturer",
            "Programming Mentor"
        ],
        reviews: [
            "Solid foundation course!",
            "Clear explanations."
        ]
    },

    13: {
        name: "Dr. Ahmed Hassan",
        image: "images/instructors/ahmed.jpg",
        bio: "Electrical engineer specializing in microprocessors.",
        qualifications: [
            "PhD Electrical Engineering",
            "Embedded Systems Specialist",
            "Engineering Consultant"
        ],
        reviews: [
            "Very technical and detailed.",
            "Great for engineering students."
        ]
    },

    14: {
        name: "Emily Davis",
        image: "images/instructors/emilyD.jpg",
        bio: "Web foundations instructor helping beginners understand the internet.",
        qualifications: [
            "Web Development Instructor",
            "Frontend Specialist",
            "Tech Bootcamp Mentor"
        ],
        reviews: [
            "Perfect for beginners!",
            "Loved the examples."
        ]
    },

    15: {
        name: "Dr. Mark Thompson",
        image: "images/instructors/mark.jpg",
        bio: "Artificial Intelligence expert researching modern AI systems.",
        qualifications: [
            "PhD Artificial Intelligence",
            "AI Research Scientist",
            "Technology Speaker"
        ],
        reviews: [
            "Very engaging!",
            "Great introduction to AI."
        ]
    }
};

    const instructor = instructorsData[instructorId];

    if (!instructor) {
        document.body.innerHTML = "<h2>Instructor not found</h2>";
        return;
    }

    // Profile
    document.getElementById("instructor-profile").innerHTML = `
        <img src="${instructor.image}" class="instructor-large-image">
        <h1>${instructor.name}</h1>
        <p>${instructor.bio}</p>
    `;
    // Courses Taught
const instructorCourses = Object.keys(coursesData)
    .filter(id => coursesData[id].instructorId == instructorId);

document.getElementById("instructor-courses").innerHTML =
    instructorCourses.map(id => `
        <div class="instructor-course-card">
            <a href="course-detail.html?id=${id}">
                <h3>${coursesData[id].title}</h3>
                <p>${coursesData[id].price}</p>
            </a>
        </div>
    `).join("");

    // Qualifications
    document.getElementById("instructor-qualifications").innerHTML =
        instructor.qualifications
            .map(q => `<li>✔ ${q}</li>`)
            .join("");

    // Reviews
    document.getElementById("instructor-reviews").innerHTML =
        instructor.reviews
            .map(r => `<p>⭐ ${r}</p>`)
            .join("");
});