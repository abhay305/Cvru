require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Notice = require('./models/Notice');
const Faculty = require('./models/Faculty');
const Subject = require('./models/Subject');
// const Department = require('./models/Department');
const Placement = require('./models/Placement');

connectDB();

const seed = async () => {
  try {
    // Clear Existing
    await User.deleteMany();
    await Notice.deleteMany();
    await Faculty.deleteMany();
    await Subject.deleteMany();
    // await Department.deleteMany();
    await Placement.deleteMany();

    // Default Admins and Students [cite, 143]
    await User.create({ name: 'System Administrator', email: 'admin@cvru.ac.in', password: 'admin123', role: 'admin' });   
    await User.create({ name: 'Rahul Sharma', email: 'rahul@gmail.com', password: 'password123', role: 'student' }); 

    // Notices [cite 3, 4]
    await Notice.create([
      { title: "End Semester Examination Schedule – Dec 2025", date: "2025-11-20", tag: "Exam", urgent: true }, 
      { title: "Workshop on AI & Machine Learning – Registration Open", date: "2025-11-18", tag: "Event", urgent: false }, 
      { title: "GATE 2026 Coaching Sessions Starting Dec 1", date: "2025-11-15", tag: "Academic", urgent: false },
      { title: "Annual Technical Fest 'TECNOVERSE 2025' Details", date: "2025-11-10", tag: "Event", urgent: false },
      { title: "Revised Academic Calendar for Odd Semester", date: "2025-11-05", tag: "Academic", urgent: true } 
    ]);

    // Faculty [cite: 4, 5]
    await Faculty.create([
  {
    name: "Prof. Ashutosh Ranjan",
    designation: "HOD & Professor",
    qual: "Ph.D (NIT Patna)",
    exp: "20 yrs",
    spec: "Software Engineering & Web Technologies",
    subjects: ["Software Engineering", "Web Dev", "Cloud Computing"],
    img: "AR"
  },

  {
    name: "Dr. Nadir Kamal",
    designation: "Professor",
    qual: "Ph.D (IIT Kanpur)",
    exp: "18 yrs",
    spec: "Theory of Computation & Compiler Design",
    subjects: ["TOC", "Compiler Design", "Algorithms"],
    img: "NK"
  },

  {
    name: "Saurabh Singh Rajput",
    designation: "Assistant Professor",
    qual: "M.Tech (CSVTU)",
    exp: "9 yrs",
    spec: "Operating Systems & Mobile Computing",
    subjects: ["OS", "Android Dev", "Data Structures"],
    img: "SR"
  },

  {
    name: "Deepak Kumar Singh",
    designation: "Assistant Professor",
    qual: "M.Tech (NIT Jamshedpur)",
    exp: "7 yrs",
    spec: "Microprocessors & IoT",
    subjects: ["8085", "IoT", "Digital Electronics"],
    img: "DK"
  },

  {
    name: "Taqueer Akhtar",
    designation: "Associate Professor",
    qual: "M.Tech (AMU)",
    exp: "11 yrs",
    spec: "Cybersecurity & Networks",
    subjects: ["CN", "Cryptography", "Cybersecurity"],
    img: "TA"
  },

  {
    name: "Amit Kunwar",
    designation: "Associate Professor",
    qual: "Ph.D (BHU)",
    exp: "13 yrs",
    spec: "Artificial Intelligence & Machine Learning",
    subjects: ["AI", "ML", "Deep Learning"],
    img: "AK"
  },

  {
    name: "Tannu Pandey",
    designation: "Assistant Professor",
    qual: "M.Tech (RGPV)",
    exp: "5 yrs",
    spec: "Communication Skills & Soft Computing",
    subjects: ["Communication Skills", "Soft Skills"],
    img: "TP"
  },

  {
    name: "Sweta Jha",
    designation: "Assistant Professor",
    qual: "M.Tech (IIT Dhanbad)",
    exp: "8 yrs",
    spec: "Database Systems & Data Science",
    subjects: ["DBMS", "Big Data", "Data Science"],
    img: "SJ"
  }
]);

    // Subjects [cite: 6, 7, 8, 9, 10, 11, 12, 13]
    await Subject.create([
  // ─── SEMESTER 1 ─────────────────────────────────────────────────────────
  { sem: 1, code: "CS101", name: "Introduction to Programming", faculty: "Prof. Ashutosh Ranjan", credits: 4 },
  { sem: 1, code: "CS102", name: "Engineering Mathematics I", faculty: "Dr. Nadir Kamal", credits: 4 },
  { sem: 1, code: "CS103", name: "Digital Electronics", faculty: "Deepak Kumar Singh", credits: 3 },
  { sem: 1, code: "CS104", name: "Communication Skills", faculty: "Tannu Pandey", credits: 2 },

  // ─── SEMESTER 2 ─────────────────────────────────────────────────────────
  { sem: 2, code: "CS201", name: "Data Structures", faculty: "Saurabh Singh Rajput", credits: 4 },
  { sem: 2, code: "CS202", name: "Object Oriented Programming", faculty: "Prof. Ashutosh Ranjan", credits: 4 },
  { sem: 2, code: "CS203", name: "Discrete Mathematics", faculty: "Dr. Nadir Kamal", credits: 3 },
  { sem: 2, code: "CS204", name: "Computer Organization", faculty: "Deepak Kumar Singh", credits: 3 },

  // ─── SEMESTER 3 ─────────────────────────────────────────────────────────
  { sem: 3, code: "CS301", name: "Database Management Systems", faculty: "Sweta Jha", credits: 4 },
  { sem: 3, code: "CS302", name: "Operating Systems", faculty: "Saurabh Singh Rajput", credits: 4 },
  { sem: 3, code: "CS303", name: "Design & Analysis of Algorithms", faculty: "Dr. Nadir Kamal", credits: 4 },
  { sem: 3, code: "CS304", name: "Computer Networks", faculty: "Taqueer Akhtar", credits: 3 },

  // ─── SEMESTER 4 ─────────────────────────────────────────────────────────
  { sem: 4, code: "CS401", name: "Artificial Intelligence", faculty: "Amit Kunwar", credits: 4 },
  { sem: 4, code: "CS402", name: "Software Engineering", faculty: "Sweta Jha", credits: 3 },
  { sem: 4, code: "CS403", name: "Theory of Computation", faculty: "Dr. Nadir Kamal", credits: 4 },
  { sem: 4, code: "CS404", name: "Web Technologies", faculty: "Prof. Ashutosh Ranjan", credits: 3 },

  // ─── SEMESTER 5 ─────────────────────────────────────────────────────────
  { sem: 5, code: "CS501", name: "Compiler Design", faculty: "Dr. Nadir Kamal", credits: 4 },
  { sem: 5, code: "CS502", name: "Computer Graphics & Multimedia", faculty: "Amit Kunwar", credits: 3 },
  { sem: 5, code: "CS503", name: "Microprocessors & Interfacing", faculty: "Deepak Kumar Singh", credits: 4 },
  { sem: 5, code: "CS504", name: "Data Science Essentials", faculty: "Sweta Jha", credits: 3 },

  // ─── SEMESTER 6 ─────────────────────────────────────────────────────────
  { sem: 6, code: "CS601", name: "Information Security & Cryptography", faculty: "Taqueer Akhtar", credits: 4 },
  { sem: 6, code: "CS602", name: "Big Data Analytics", faculty: "Sweta Jha", credits: 4 },
  { sem: 6, code: "CS603", name: "Cloud Computing Architectures", faculty: "Prof. Ashutosh Ranjan", credits: 3 },
  { sem: 6, code: "CS604", name: "Object Oriented Analysis & Design", faculty: "Amit Kunwar", credits: 3 },

  // ─── SEMESTER 7 ─────────────────────────────────────────────────────────
  { sem: 7, code: "CS701", name: "Machine Learning Foundations", faculty: "Amit Kunwar", credits: 4 },
  { sem: 7, code: "CS702", name: "Cybersecurity & Digital Forensics", faculty: "Taqueer Akhtar", credits: 4 },
  { sem: 7, code: "CS703", name: "Mobile Application Development", faculty: "Saurabh Singh Rajput", credits: 3 },
  { sem: 7, code: "CS704", name: "Advanced Data Mining", faculty: "Sweta Jha", credits: 3 },

  // ─── SEMESTER 8 ─────────────────────────────────────────────────────────
  { sem: 8, code: "CS801", name: "Internet of Things (IoT)", faculty: "Deepak Kumar Singh", credits: 3 },
  { sem: 8, code: "CS802", name: "Neural Networks & Deep Learning", faculty: "Amit Kunwar", credits: 4 },
  { sem: 8, code: "CS803", name: "Major Project Execution & Viva", faculty: "Dr. Nadir Kamal", credits: 8 }
]);

    // Departments [cite: 13, 14, 15, 16, 17, 18, 19]
    // await Department.create([
    //   { code: "CSE", name: "Computer Science & Engineering", hod: "Dr. Ramesh Kumar Sharma", students: 480, faculty: 18, labs: 6, icon: "💻" }, 
    //   { code: "ECE", name: "Electronics & Communication Engg.", hod: "Dr. Suresh Mishra", students: 360, faculty: 14, labs: 5, icon: "📡" },
    //   { code: "ME", name: "Mechanical Engineering", hod: "Dr. Vikram Singh", students: 300, faculty: 12, labs: 8, icon: "⚙️" },
    //   { code: "CIVIL", name: "Civil Engineering", hod: "Dr. Anjali Dewangan", students: 240, faculty: 10, labs: 4, icon: "🏗️" }, 
    //   { code: "MBA", name: "Master of Business Administration", hod: "Dr. Pradeep Gupta", students: 180, faculty: 8, labs: 2, icon: "📊" },
    //   { code: "BCA", name: "Bachelor of Computer Applications", hod: "Ms. Shweta Chandel", students: 200, faculty: 9, labs: 3, icon: "🖥️" } 
    // ]);

    // Placements   
    await Placement.create([
      { company: "TCS", year: 2025, students: 42, package: "3.6 LPA" }, 
      { company: "Infosys", year: 2025, students: 38, package: "4.0 LPA" },   
      { company: "Wipro", year: 2025, students: 29, package: "3.5 LPA" },   
      { company: "Cognizant", year: 2025, students: 35, package: "4.2 LPA" },   
      { company: "HCL Tech", year: 2025, students: 22, package: "3.8 LPA" },   
      { company: "Accenture", year: 2025, students: 18, package: "4.5 LPA" }   
    ]);

    console.log("Database structural populating seed commands completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error(`Error populating master tables seed elements: ${error.message}`);
    process.exit(1);
  }
};

seed();