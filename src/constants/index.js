import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `I am a passionate full stack developer with a knack for crafting robust and scalable web applications. With 2+ years of hands-on experience, I have honed my skills in front-end technologies like React.js, HTML, and CSS, as well as back-end technologies like Django, Flask, Node.js, MySQL, and MongoDB. My goal is to leverage my expertise in modern frameworks and cloud-based solutions to create innovative applications that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I’m a full-stack developer with a strong background in cloud technologies, data analysis, and creating scalable, user-centric web applications. Holding a Master’s in Cloud Computing and over two years of experience, I specialize in technologies like Python, React.js, Node.js, and Django to deliver innovative and efficient solutions. Passionate about problem-solving and continuous learning, I actively explore emerging technologies, contribute to open-source projects, and mentor aspiring developers.`;

export const EXPERIENCES = [
  {
    year: "March 2022 - Present",
    role: "Full Stack Developer",
    company: "Tandem Digital (Remote, India)",
    description: `Developed scalable back-end systems with Django, Flask, and Node.js, and created responsive user interfaces using React.js, Tailwind CSS, HTML5, and CSS3. Integrated databases using MySQL and MongoDB to support dynamic application features. Enhanced system reliability and usability, and optimized data workflows with Python.`,
    technologies: ["Django", "Flask", "Node.js", "React.js", "Tailwind CSS", "HTML5", "CSS3", "Python", "MySQL", "MongoDB"],
  },
  {
    year: "September 2020 - February 2022",
    role: "Associate Web Developer",
    company: "Tandem Digital (Remote, India)",
    description: `Built responsive web interfaces with HTML5, CSS3, and JavaScript, ensuring cross-browser compatibility. Improved frontend performance with lazy loading and optimized code for better maintainability.`,
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Frontend Optimization"],
  },
  {
    year: "December 2014 - February 2018",
    role: "QA Tester (Manual and Automation)",
    company: "EA Pvt Limited (Hyderabad, India)",
    description: `Executed manual and automated testing using Selenium, reducing testing cycles by 20%. Documented bugs and collaborated with development teams to ensure software quality.`,
    technologies: ["Selenium", "JIRA", "Manual Testing", "Automation Testing"],
  },
];


export const PROJECTS = [
  {
    title: "Private Cloud Architecture Design and Implementation",
    image: project1,
    description: `Designed a private cloud architecture featuring a whiteboard application. Implemented a robust CI/CD pipeline using Jenkins, optimizing development, testing, and deployment processes. Gained extensive experience with AWS components for efficient cloud infrastructure management and configuration.`,
    technologies: ["Jenkins", "AWS", "CI/CD", "Cloud Infrastructure"],
  },
  {
    title: "Big Data and Analysis Project",
    image: project2,
    description: `Analyzed large datasets using Python libraries such as NumPy and Matplotlib. Developed predictive models with machine learning algorithms like Random Forest, focusing on data-driven decision-making and cloud storage optimization.`,
    technologies: ["Python", "NumPy", "Matplotlib", "Random Forest", "Machine Learning"],
  },
  {
    title: "Learning Management System (LMS) with Cloud-Based Database Integration",
    image: project3,
    description: `Created an intuitive LMS platform with React front-end and Django back-end. Integrated Amazon RDS for scalable cloud-based database storage and conducted comprehensive testing using Jest and Detox, ensuring a seamless user experience.`,
    technologies: ["React", "Django", "Amazon RDS","MySQL"],
  },
  {
    title: "Viva Scheduler",
    image: project4,
    description: `Developing a Next.js application to schedule viva sessions. Features include document uploads, feedback generation, and comprehensive user roles for students, supervisors, and examiners. Technologies include TypeScript, Prisma, PostgreSQL, and Supabase for seamless functionality.`,
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase"],
  },
];


export const CONTACT = {
  address: "Leicester, United Kingdom",
  phoneNo: "P: +44 7818112593 ",
  email: "E: vchitra521rt@gmail.com",
};
