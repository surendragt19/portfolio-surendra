import CardProject from "./CardProject";
import SectionTitle from "./SectionTitle";

const Projects = () => {
    const project1 = {
        title: "E-Commerce App",
        description: "Implemented functionalities add to cart, payment integration, admin/user dashboards, product search/filtering, order tracking.",
        link: "https://khatu-shyam-traders.onrender.com",
        github: "https://github.com/surendragt19/khatu_shyam_traders",
        image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        technology: ["MERN Stack","Context API","JWT","Bcrypt", "Bootstrap","Braintree"],
    };

    const project2 = {
        title: "REAL-TIME CHAT APP",
        description: "Implemented real-time messaging, user authentication, group chat features, notifications, and message history.",
        link: "https://github.com/surendragt19/Real-Time-Chat-App/",
        github: "https://github.com/surendragt19/Real-Time-Chat-App/",
        image: "https://images.pexels.com/photos/1111369/pexels-photo-1111369.jpeg",
        technology: ["MERN Stack","Socket.io,", "Tailwind CSS"],
    };
    const project3 = {
        title: "Brain Tumor Detection",
        description: "Developed a brain tumor detection system using Flask, CNN for image analysis, and React for the user interface.",
        link: "https://github.com/surendragt19/brain-tumor-detection",
        github: "https://github.com/surendragt19/brain-tumor-detection",
        image: "https://images.pexels.com/photos/17483869/pexels-photo-17483869/free-photo-of-an-artist-s-illustration-of-artificial-intelligence-ai-this-image-represents-how-machine-learning-is-inspired-by-neuroscience-and-the-human-brain-it-was-created-by-novoto-studio-as-par.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        technology: ["CNN","Flask","Python","ReactJS"],
    };
    const project4 = {
        title: "Institute Managenent System",
        description: "Created an Institute Management System using PHP and MySQL for managing student records, attendance, and faculty information.",
        link: "https://github.com/surendragt19/instituemgmtsystem",
        github: "https://github.com/surendragt19/instituemgmtsystem",
        image: "https://images.pexels.com/photos/5530454/pexels-photo-5530454.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        technology: ["PHP","MySQL","Javascript", "Bootstrap"],
    };
    const project5 = {
        title: "Online Food Order",
        description: "Implemented functionalities including add to cart, User dashboards, product search/filtering, order history tracking.",
        link: "https://online-food-dsz9.onrender.com/",
        github: "https://github.com/surendragt19/online-food",
        image: "https://images.pexels.com/photos/5077068/pexels-photo-5077068.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        technology: ["MERN Stack","Redux Toolkit","JWT", "Bootstrap"],
    };
    const project6 = {
        title: "Attendance Mgmt System",
        description: "Developed a face recognition-based attendance system leveraging facial recognition technology to accurately track attendance in schools, offices, and events.",
        link: "https://github.com/surendragt19/Attendance-Mgmt-System-face-recognition-in-Flask",
        github: "https://github.com/surendragt19/Attendance-Mgmt-System-face-recognition-in-Flask",
        image: "https://images.pexels.com/photos/8423046/pexels-photo-8423046.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        technology: ["Numpy","Flask","Python","Pandas"],
    };


    const project7 = {
        title: "Recruitment Portal",
        description: "Built a recruitment portal with candidate and recruiter dashboards, resume management, authentication and job search via REST APIs.",
        link: "https://job-frontend-rho.vercel.app/",
        github: "https://github.com/surendragt19",
        image: "./assets/images/recruitment-portal.svg",
        technology: ["MERN Stack","JWT","MongoDB","REST APIs"],
    };
    const project8 = {
        title: "TrueVote",
        description: "Built an AI-based online voting system with facial recognition for voter verification, secure authentication and voting management.",
        link: "https://github.com/surendragt19/TrueVote-AIBased-EVoting-System",
        github: "https://github.com/surendragt19/TrueVote-AIBased-EVoting-System",
        image: "./assets/images/truevote.svg",
        technology: ["MERN Stack","TensorFlow","Face-api.js","JWT"],
    };

    const projects = [project1, project2,project3,project4,project5,project6,project7,project8];

    return (
        <section id="projects" className="section">
            <SectionTitle index="03" title="Projects" subtitle="A selection of things I've built, from full-stack web apps to AI-powered systems." />
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {projects.map((project, index) => (
                    <CardProject key={index} project={project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
