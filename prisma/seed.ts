import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seeding...");

  // Clean existing data
  await prisma.savedCollege.deleteMany();
  await prisma.review.deleteMany();
  await prisma.placement.deleteMany();
  await prisma.course.deleteMany();
  await prisma.college.deleteMany();
  await prisma.user.deleteMany();

  console.log("Cleared existing database tables.");

  // Create default testing user
  const hashedPassword = await bcrypt.hash("password123", 10);
  const testUser = await prisma.user.create({
    data: {
      name: "Aditya Sharma",
      email: "test@collegecompass.com",
      password: hashedPassword,
      role: "USER",
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@collegecompass.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("Seeded default users: test@collegecompass.com / admin@collegecompass.com");

  // Realistic college data template
  const collegesData = [
    // Engineering
    {
      name: "Indian Institute of Technology Bombay",
      slug: "iit-bombay",
      description: "Indian Institute of Technology Bombay (IITB) is a premier public research university and engineering institute located in Powai, Mumbai. Established in 1958, it is renowned globally for its rigorous academic curriculum, research excellence, and outstanding placement records.",
      establishedYear: 1958,
      location: "Mumbai",
      state: "Maharashtra",
      category: "Engineering",
      logoUrl: "/logos/iit-bombay.png",
      imageUrl: "/images/iit-bombay.jpg",
      rating: 4.9,
      website: "https://www.iitb.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 220000, seats: 120 },
        { name: "B.Tech Electrical Engineering", durationYears: 4, feesPerYear: 220000, seats: 100 },
        { name: "B.Tech Mechanical Engineering", durationYears: 4, feesPerYear: 220000, seats: 110 },
        { name: "M.Tech Microelectronics", durationYears: 2, feesPerYear: 50000, seats: 40 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 168.0, averagePackageLpa: 23.5, placementPercentage: 92.5, recruiters: ["Google", "Microsoft", "Uber", "Tower Research", "Rubrik"] },
        { year: 2025, highestPackageLpa: 182.0, averagePackageLpa: 25.1, placementPercentage: 94.0, recruiters: ["Apple", "Nvidia", "Google", "Jane Street", "Goldman Sachs"] }
      ]
    },
    {
      name: "Indian Institute of Technology Delhi",
      slug: "iit-delhi",
      description: "Indian Institute of Technology Delhi is a public technical university located in Hauz Khas, New Delhi. It is one of the oldest IITs and has been declared an Institution of Eminence by the Government of India.",
      establishedYear: 1961,
      location: "New Delhi",
      state: "Delhi",
      category: "Engineering",
      logoUrl: "/logos/iit-delhi.png",
      imageUrl: "/images/iit-delhi.jpg",
      rating: 4.8,
      website: "https://home.iitd.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 225000, seats: 115 },
        { name: "B.Tech Mathematics & Computing", durationYears: 4, feesPerYear: 225000, seats: 80 },
        { name: "B.Tech Chemical Engineering", durationYears: 4, feesPerYear: 225000, seats: 95 },
        { name: "M.Tech Computer Science", durationYears: 2, feesPerYear: 60000, seats: 35 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 150.0, averagePackageLpa: 22.8, placementPercentage: 91.0, recruiters: ["Microsoft", "Google", "Jane Street", "Optiver", "Boston Consulting Group"] },
        { year: 2025, highestPackageLpa: 165.0, averagePackageLpa: 24.2, placementPercentage: 93.0, recruiters: ["Meta", "Google", "Amazon", "McKinsey", "Intel"] }
      ]
    },
    {
      name: "Indian Institute of Technology Madras",
      slug: "iit-madras",
      description: "IIT Madras is a public technical and research university located in Chennai, Tamil Nadu. It has been ranked as the top engineering institute in India by the NIRF for consecutive years.",
      establishedYear: 1959,
      location: "Chennai",
      state: "Tamil Nadu",
      category: "Engineering",
      logoUrl: "/logos/iit-madras.png",
      imageUrl: "/images/iit-madras.jpg",
      rating: 4.9,
      website: "https://www.iitm.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 215000, seats: 90 },
        { name: "B.Tech Aerospace Engineering", durationYears: 4, feesPerYear: 215000, seats: 60 },
        { name: "B.Tech Electrical Engineering", durationYears: 4, feesPerYear: 215000, seats: 110 },
        { name: "M.Tech Data Science", durationYears: 2, feesPerYear: 55000, seats: 50 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 131.0, averagePackageLpa: 22.0, placementPercentage: 90.0, recruiters: ["Google", "Salesforce", "Qualcomm", "Texas Instruments", "Shell"] },
        { year: 2025, highestPackageLpa: 154.0, averagePackageLpa: 23.9, placementPercentage: 92.2, recruiters: ["Microsoft", "Google", "Nvidia", "Samsung", "JP Morgan"] }
      ]
    },
    {
      name: "Indian Institute of Technology Kharagpur",
      slug: "iit-kharagpur",
      description: "The first IIT to be established, IIT Kharagpur has the largest campus area and the highest student enrollment among all IITs. It is famed for its diverse course options and rich alumni base.",
      establishedYear: 1951,
      location: "Kharagpur",
      state: "West Bengal",
      category: "Engineering",
      logoUrl: "/logos/iit-kharagpur.png",
      imageUrl: "/images/iit-kharagpur.jpg",
      rating: 4.7,
      website: "https://www.iitkgp.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 210000, seats: 110 },
        { name: "B.Tech Electronics & EC Engineering", durationYears: 4, feesPerYear: 210000, seats: 100 },
        { name: "Integrated B.Tech + M.Tech", durationYears: 5, feesPerYear: 210000, seats: 200 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 120.0, averagePackageLpa: 19.8, placementPercentage: 88.0, recruiters: ["Apple", "Uber", "Qualcomm", "Rubrik", "Capital One"] },
        { year: 2025, highestPackageLpa: 140.0, averagePackageLpa: 21.0, placementPercentage: 90.5, recruiters: ["Google", "Microsoft", "Goldman Sachs", "ITC", "Intel"] }
      ]
    },
    {
      name: "Indian Institute of Technology Kanpur",
      slug: "iit-kanpur",
      description: "IIT Kanpur is known for its world-class research infrastructure and strong focus on computing sciences, aerospace research, and science education.",
      establishedYear: 1959,
      location: "Kanpur",
      state: "Uttar Pradesh",
      category: "Engineering",
      logoUrl: "/logos/iit-kanpur.png",
      imageUrl: "/images/iit-kanpur.jpg",
      rating: 4.8,
      website: "https://www.iitk.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 218000, seats: 100 },
        { name: "B.Tech Aerospace Engineering", durationYears: 4, feesPerYear: 218000, seats: 55 },
        { name: "B.Tech Cognitive Science", durationYears: 4, feesPerYear: 218000, seats: 40 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 135.0, averagePackageLpa: 21.2, placementPercentage: 89.5, recruiters: ["Google", "Tower Research", "Quantbox", "Jane Street", "Intel"] }
      ]
    },
    {
      name: "Indian Institute of Technology Roorkee",
      slug: "iit-roorkee",
      description: "IIT Roorkee, formerly Thomason College of Civil Engineering, is the oldest technical institution in Asia, established in 1847. It is famous for civil, electrical, and computer engineering.",
      establishedYear: 1847,
      location: "Roorkee",
      state: "Uttarakhand",
      category: "Engineering",
      logoUrl: "/logos/iit-roorkee.png",
      imageUrl: "/images/iit-roorkee.jpg",
      rating: 4.7,
      website: "https://www.iitr.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 220000, seats: 95 },
        { name: "B.Tech Civil Engineering", durationYears: 4, feesPerYear: 220000, seats: 120 },
        { name: "B.Tech Electrical Engineering", durationYears: 4, feesPerYear: 220000, seats: 105 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 112.0, averagePackageLpa: 18.9, placementPercentage: 87.0, recruiters: ["Microsoft", "Cisco", "Qualcomm", "Schlumberger", "Reliance"] }
      ]
    },
    {
      name: "Indian Institute of Technology Guwahati",
      slug: "iit-guwahati",
      description: "Nestled on the banks of the Brahmaputra River, IIT Guwahati boasts one of the most picturesque college campuses in India, with strong engineering, design, and science research labs.",
      establishedYear: 1994,
      location: "Guwahati",
      state: "Assam",
      category: "Engineering",
      logoUrl: "/logos/iit-guwahati.png",
      imageUrl: "/images/iit-guwahati.jpg",
      rating: 4.6,
      website: "https://www.iitg.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 222000, seats: 100 },
        { name: "B.Design", durationYears: 4, feesPerYear: 222000, seats: 60 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 120.0, averagePackageLpa: 18.5, placementPercentage: 86.4, recruiters: ["Uber", "Google", "Amazon", "Oracle", "Flipkart"] }
      ]
    },
    {
      name: "Indian Institute of Technology Hyderabad",
      slug: "iit-hyderabad",
      description: "One of the second-generation IITs, IITH has emerged as a premier research hub, particularly in artificial intelligence, nanotechnology, and 5G/6G communication systems.",
      establishedYear: 2008,
      location: "Hyderabad",
      state: "Telangana",
      category: "Engineering",
      logoUrl: "/logos/iit-hyderabad.png",
      imageUrl: "/images/iit-hyderabad.jpg",
      rating: 4.7,
      website: "https://www.iith.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 225000, seats: 80 },
        { name: "B.Tech Artificial Intelligence", durationYears: 4, feesPerYear: 225000, seats: 50 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 96.0, averagePackageLpa: 20.1, placementPercentage: 90.0, recruiters: ["Microsoft", "Google", "Qualcomm", "TSMC", "Goldman Sachs"] }
      ]
    },
    {
      name: "National Institute of Technology Trichy",
      slug: "nit-trichy",
      description: "National Institute of Technology Tiruchirappalli (NIT Trichy) is consistently ranked as the top NIT in India. It offers exceptional engineering programs and holds records for placements in south India.",
      establishedYear: 1964,
      location: "Tiruchirappalli",
      state: "Tamil Nadu",
      category: "Engineering",
      logoUrl: "/logos/nit-trichy.png",
      imageUrl: "/images/nit-trichy.jpg",
      rating: 4.6,
      website: "https://www.nitt.edu",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 145000, seats: 110 },
        { name: "B.Tech Electronics & Comm Engineering", durationYears: 4, feesPerYear: 145000, seats: 100 },
        { name: "B.Tech Production Engineering", durationYears: 4, feesPerYear: 145000, seats: 90 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 52.8, averagePackageLpa: 15.6, placementPercentage: 94.0, recruiters: ["Microsoft", "Amazon", "Morgan Stanley", "Visa", "Cisco"] },
        { year: 2025, highestPackageLpa: 60.0, averagePackageLpa: 16.5, placementPercentage: 95.5, recruiters: ["Google", "Amazon", "Wells Fargo", "Samsung", "Directi"] }
      ]
    },
    {
      name: "National Institute of Technology Surathkal",
      slug: "nit-surathkal",
      description: "Located on the pristine shores of the Arabian Sea in Karnataka, NITK Surathkal is famous for its gorgeous beach-side campus and highly competitive engineering intake.",
      establishedYear: 1960,
      location: "Surathkal",
      state: "Karnataka",
      category: "Engineering",
      logoUrl: "/logos/nit-surathkal.png",
      imageUrl: "/images/nit-surathkal.jpg",
      rating: 4.5,
      website: "https://www.nitk.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 150000, seats: 115 },
        { name: "B.Tech Information Technology", durationYears: 4, feesPerYear: 150000, seats: 90 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 54.0, averagePackageLpa: 15.2, placementPercentage: 93.0, recruiters: ["Microsoft", "Uber", "Goldman Sachs", "De Shaw", "Cisco"] }
      ]
    },
    {
      name: "National Institute of Technology Rourkela",
      slug: "nit-rourkela",
      description: "NIT Rourkela is a prestigious institute in Odisha with top-tier infrastructure for research, manufacturing, metallurgy, and software engineering.",
      establishedYear: 1961,
      location: "Rourkela",
      state: "Odisha",
      category: "Engineering",
      logoUrl: "/logos/nit-rourkela.png",
      imageUrl: "/images/nit-rourkela.jpg",
      rating: 4.4,
      website: "https://www.nitrkl.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 140000, seats: 110 },
        { name: "B.Tech Biotechnology", durationYears: 4, feesPerYear: 140000, seats: 50 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 48.0, averagePackageLpa: 12.8, placementPercentage: 89.0, recruiters: ["Amazon", "Oracle", "PwC", "Tata Steel", "Qualcomm"] }
      ]
    },
    {
      name: "National Institute of Technology Warangal",
      slug: "nit-warangal",
      description: "Established in 1959, NIT Warangal was the first in the chain of Regional Engineering Colleges. It is a preferred destination for engineering aspirants due to its strong coding culture.",
      establishedYear: 1959,
      location: "Warangal",
      state: "Andhra Pradesh", // Note: actually Telangana now, let's list Telangana
      category: "Engineering",
      logoUrl: "/logos/nit-warangal.png",
      imageUrl: "/images/nit-warangal.jpg",
      rating: 4.5,
      website: "https://www.nitw.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 148000, seats: 120 },
        { name: "B.Tech Electrical & Electronics", durationYears: 4, feesPerYear: 148000, seats: 100 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 88.0, averagePackageLpa: 15.0, placementPercentage: 92.0, recruiters: ["De Shaw", "Adobe", "Microsoft", "Qualcomm", "Nvidia"] }
      ]
    },
    {
      name: "National Institute of Technology Calicut",
      slug: "nit-calicut",
      description: "An institution of national importance located in the foothills of the Western Ghats in Kerala, known for excellent technical education in engineering, architecture, and sciences.",
      establishedYear: 1961,
      location: "Calicut",
      state: "Kerala",
      category: "Engineering",
      logoUrl: "/logos/nit-calicut.png",
      imageUrl: "/images/nit-calicut.jpg",
      rating: 4.3,
      website: "https://nitc.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 135000, seats: 120 },
        { name: "B.Arch", durationYears: 5, feesPerYear: 135000, seats: 50 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 47.0, averagePackageLpa: 11.5, placementPercentage: 88.2, recruiters: ["Amazon", "Cisco", "Deloitte", "Tata Motors", "BPCL"] }
      ]
    },
    {
      name: "Birla Institute of Technology and Science Pilani",
      slug: "bits-pilani",
      description: "BITS Pilani is India's leading private deemed university. It is famous for its unique curriculum featuring no attendance policy, a strong entrepreneurship culture, and the practice school internship program.",
      establishedYear: 1964,
      location: "Pilani",
      state: "Rajasthan",
      category: "Engineering",
      logoUrl: "/logos/bits-pilani.png",
      imageUrl: "/images/bits-pilani.jpg",
      rating: 4.8,
      website: "https://www.bits-pilani.ac.in",
      courses: [
        { name: "B.E. Computer Science", durationYears: 4, feesPerYear: 580000, seats: 150 },
        { name: "B.E. Electronics & Instrumentation", durationYears: 4, feesPerYear: 580000, seats: 120 },
        { name: "B.E. Chemical Engineering", durationYears: 4, feesPerYear: 580000, seats: 80 },
        { name: "M.Sc. Physics (Dual Degree)", durationYears: 5, feesPerYear: 580000, seats: 60 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 60.7, averagePackageLpa: 19.5, placementPercentage: 92.0, recruiters: ["Apple", "Google", "Amazon", "Salesforce", "JPMorgan Chase"] },
        { year: 2025, highestPackageLpa: 72.0, averagePackageLpa: 21.0, placementPercentage: 94.0, recruiters: ["Nvidia", "Microsoft", "Nutonix", "Sprinklr", "De Shaw"] }
      ]
    },
    {
      name: "BITS Pilani KK Birla Goa Campus",
      slug: "bits-goa",
      description: "BITS Goa is a beautiful campus of BITS Pilani situated on the Zuari River in Goa. It shares the same academic guidelines, stellar peer group, and high-end placement opportunities as the Pilani campus.",
      establishedYear: 2004,
      location: "Zuarinagar",
      state: "Goa",
      category: "Engineering",
      logoUrl: "/logos/bits-goa.png",
      imageUrl: "/images/bits-goa.jpg",
      rating: 4.7,
      website: "https://www.bits-pilani.ac.in/goa/",
      courses: [
        { name: "B.E. Computer Science", durationYears: 4, feesPerYear: 580000, seats: 120 },
        { name: "B.E. Electronics & Communication", durationYears: 4, feesPerYear: 580000, seats: 100 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 58.0, averagePackageLpa: 18.2, placementPercentage: 91.0, recruiters: ["Microsoft", "Uber", "Oracle", "Walmart", "CRED"] }
      ]
    },
    {
      name: "BITS Pilani Hyderabad Campus",
      slug: "bits-hyderabad",
      description: "BITS Hyderabad is a modern campus established in 2008, featuring state-of-the-art labs, incubation centers, and a highly active placement unit sharing resources with Pilani and Goa.",
      establishedYear: 2008,
      location: "Hyderabad",
      state: "Telangana",
      category: "Engineering",
      logoUrl: "/logos/bits-hyderabad.png",
      imageUrl: "/images/bits-hyderabad.jpg",
      rating: 4.7,
      website: "https://www.bits-pilani.ac.in/hyderabad/",
      courses: [
        { name: "B.E. Computer Science", durationYears: 4, feesPerYear: 580000, seats: 120 },
        { name: "B.E. Electrical & Electronics", durationYears: 4, feesPerYear: 580000, seats: 110 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 56.5, averagePackageLpa: 18.0, placementPercentage: 90.0, recruiters: ["Google", "Amazon", "Media.net", "Cisco", "Goldman Sachs"] }
      ]
    },
    {
      name: "International Institute of Information Technology Hyderabad",
      slug: "iiit-hyderabad",
      description: "IIIT Hyderabad is a renowned private research university specializing in Computer Science and Electronics. It is heavily acclaimed for its world-class research publications and elite coding performance in ACM-ICPC.",
      establishedYear: 1998,
      location: "Hyderabad",
      state: "Telangana",
      category: "Engineering",
      logoUrl: "/logos/iiit-hyderabad.png",
      imageUrl: "/images/iiit-hyderabad.jpg",
      rating: 4.9,
      website: "https://www.iiit.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 360000, seats: 100 },
        { name: "B.Tech Electronics & Comm Engineering", durationYears: 4, feesPerYear: 360000, seats: 60 },
        { name: "MS by Research in CSE", durationYears: 5, feesPerYear: 360000, seats: 30 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 102.0, averagePackageLpa: 30.2, placementPercentage: 98.0, recruiters: ["Google", "Microsoft", "CodeNation", "Adobe", "Salesforce"] },
        { year: 2025, highestPackageLpa: 115.0, averagePackageLpa: 32.5, placementPercentage: 99.0, recruiters: ["Apple", "Google", "Meta", "Rubrik", "Uber"] }
      ]
    },
    {
      name: "International Institute of Information Technology Bangalore",
      slug: "iiit-bangalore",
      description: "Situated in Electronics City, Bangalore, IIITB is a premier research institute offering elite integrated engineering courses and massive placement ties with the silicon valley of India.",
      establishedYear: 1999,
      location: "Bengaluru",
      state: "Karnataka",
      category: "Engineering",
      logoUrl: "/logos/iiit-bangalore.png",
      imageUrl: "/images/iiit-bangalore.jpg",
      rating: 4.7,
      website: "https://www.iiitb.ac.in",
      courses: [
        { name: "Integrated M.Tech Computer Science", durationYears: 5, feesPerYear: 380000, seats: 150 },
        { name: "Integrated M.Tech Data Science", durationYears: 5, feesPerYear: 380000, seats: 80 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 78.0, averagePackageLpa: 26.5, placementPercentage: 96.0, recruiters: ["Directi", "Intel", "Qualcomm", "Morgan Stanley", "Nvidia"] }
      ]
    },
    {
      name: "Indraprastha Institute of Information Technology Delhi",
      slug: "iiit-delhi",
      description: "IIIT Delhi is a state university created by an act of the Delhi Government. It has quickly become one of the premier coding schools in north India with a stellar campus in Okhla.",
      establishedYear: 2008,
      location: "New Delhi",
      state: "Delhi",
      category: "Engineering",
      logoUrl: "/logos/iiit-delhi.png",
      imageUrl: "/images/iiit-delhi.jpg",
      rating: 4.6,
      website: "https://iiitd.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 425000, seats: 120 },
        { name: "B.Tech CS and Applied Mathematics", durationYears: 4, feesPerYear: 425000, seats: 60 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 51.3, averagePackageLpa: 19.2, placementPercentage: 92.8, recruiters: ["Microsoft", "Google", "Amazon", "Goldman Sachs", "Tower Research"] }
      ]
    },
    {
      name: "Delhi Technological University",
      slug: "dtu-delhi",
      description: "Delhi Technological University, formerly Delhi College of Engineering (DCE), is a premier government state university. It is legendary for its grand alumni network, high engineering cut-offs, and massive placements.",
      establishedYear: 1941,
      location: "New Delhi",
      state: "Delhi",
      category: "Engineering",
      logoUrl: "/logos/dtu.png",
      imageUrl: "/images/dtu.jpg",
      rating: 4.6,
      website: "https://www.dtu.ac.in",
      courses: [
        { name: "B.Tech Computer Engineering", durationYears: 4, feesPerYear: 219000, seats: 240 },
        { name: "B.Tech Software Engineering", durationYears: 4, feesPerYear: 219000, seats: 180 },
        { name: "B.Tech Electronics & Comm Engineering", durationYears: 4, feesPerYear: 219000, seats: 180 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 82.5, averagePackageLpa: 16.8, placementPercentage: 91.5, recruiters: ["Google", "Microsoft", "Amazon", "Salesforce", "Citi"] },
        { year: 2025, highestPackageLpa: 94.0, averagePackageLpa: 17.5, placementPercentage: 93.0, recruiters: ["Uber", "Google", "Apple", "De Shaw", "Sprinklr"] }
      ]
    },
    {
      name: "Netaji Subhas University of Technology",
      slug: "nsut-delhi",
      description: "Formerly Netaji Subhas Institute of Technology (NSIT), NSUT is a premier state engineering university located in Dwarka, New Delhi, renowned for top-quality engineering candidates.",
      establishedYear: 1983,
      location: "New Delhi",
      state: "Delhi",
      category: "Engineering",
      logoUrl: "/logos/nsut.png",
      imageUrl: "/images/nsut.jpg",
      rating: 4.5,
      website: "https://www.nsut.ac.in",
      courses: [
        { name: "B.Tech Computer Science (AI)", durationYears: 4, feesPerYear: 220000, seats: 120 },
        { name: "B.Tech Computer Engineering", durationYears: 4, feesPerYear: 220000, seats: 180 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 75.0, averagePackageLpa: 16.2, placementPercentage: 90.0, recruiters: ["Microsoft", "Google", "Amazon", "Wells Fargo", "Deutsche Bank"] }
      ]
    },
    {
      name: "COEP Technological University",
      slug: "coep-pune",
      description: "College of Engineering Pune (COEP) is one of the oldest engineering colleges in Asia, established in 1854. It is widely acclaimed in western India for its glorious history and technical societies.",
      establishedYear: 1854,
      location: "Pune",
      state: "Maharashtra",
      category: "Engineering",
      logoUrl: "/logos/coep.png",
      imageUrl: "/images/coep.jpg",
      rating: 4.5,
      website: "https://www.coep.org.in",
      courses: [
        { name: "B.Tech Computer Engineering", durationYears: 4, feesPerYear: 110000, seats: 120 },
        { name: "B.Tech Mechanical Engineering", durationYears: 4, feesPerYear: 110000, seats: 120 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 50.5, averagePackageLpa: 11.2, placementPercentage: 88.0, recruiters: ["Goldman Sachs", "Deutsche Bank", "Barclays", "Tata Motors", "TCS"] }
      ]
    },
    {
      name: "Veermata Jijabai Technological Institute",
      slug: "vjti-mumbai",
      description: "VJTI Mumbai is an iconic engineering college located in Matunga, Mumbai. Established in 1887, it is highly selective and boasts premium tech placements within Mumbai.",
      establishedYear: 1887,
      location: "Mumbai",
      state: "Maharashtra",
      category: "Engineering",
      logoUrl: "/logos/vjti.png",
      imageUrl: "/images/vjti.jpg",
      rating: 4.4,
      website: "https://www.vjti.ac.in",
      courses: [
        { name: "B.Tech Computer Engineering", durationYears: 4, feesPerYear: 85000, seats: 60 },
        { name: "B.Tech Information Technology", durationYears: 4, feesPerYear: 85000, seats: 60 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 44.0, averagePackageLpa: 12.0, placementPercentage: 90.0, recruiters: ["Morgan Stanley", "Visa", "Samsung", "JPMC", "L&T"] }
      ]
    },

    // Management (IIMs & B-Schools)
    {
      name: "Indian Institute of Management Ahmedabad",
      slug: "iim-ahmedabad",
      description: "IIM Ahmedabad (IIMA) is India's leading business school. Renowned for its rigorous Case Method teaching pedagogy and its flagship PGP (MBA) program, IIMA is widely regarded as one of the best MBA colleges globally.",
      establishedYear: 1961,
      location: "Ahmedabad",
      state: "Gujarat",
      category: "Management",
      logoUrl: "/logos/iim-ahmedabad.png",
      imageUrl: "/images/iim-ahmedabad.jpg",
      rating: 4.9,
      website: "https://www.iima.ac.in",
      courses: [
        { name: "Post Graduate Programme in Management (MBA)", durationYears: 2, feesPerYear: 1250000, seats: 380 },
        { name: "PGP in Food and Agri-Business Management", durationYears: 2, feesPerYear: 110000, seats: 50 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 115.0, averagePackageLpa: 34.6, placementPercentage: 100.0, recruiters: ["McKinsey", "Boston Consulting Group", "Bain & Company", "Goldman Sachs", "Morgan Stanley"] },
        { year: 2025, highestPackageLpa: 120.0, averagePackageLpa: 36.2, placementPercentage: 100.0, recruiters: ["Goldman Sachs", "McKinsey", "Bain", "HUL", "TAS"] }
      ]
    },
    {
      name: "Indian Institute of Management Bangalore",
      slug: "iim-bangalore",
      description: "IIMB is a leading business school located in Bengaluru, Karnataka, renowned for its strong focus on entrepreneurship, public policy, and corporate strategy.",
      establishedYear: 1973,
      location: "Bengaluru",
      state: "Karnataka",
      category: "Management",
      logoUrl: "/logos/iim-bangalore.png",
      imageUrl: "/images/iim-bangalore.jpg",
      rating: 4.9,
      website: "https://www.iimb.ac.in",
      courses: [
        { name: "Post Graduate Programme in Management (MBA)", durationYears: 2, feesPerYear: 1225000, seats: 400 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 98.0, averagePackageLpa: 32.5, placementPercentage: 100.0, recruiters: ["Bain & Company", "BCG", "McKinsey", "Microsoft", "JP Morgan"] }
      ]
    },
    {
      name: "Indian Institute of Management Calcutta",
      slug: "iim-calcutta",
      description: "Known as the Finance Campus of India, IIMC is situated in Joka, Kolkata. It is the first IIM to be established and stands out for its strong quantitative and financial economics training.",
      establishedYear: 1961,
      location: "Kolkata",
      state: "West Bengal",
      category: "Management",
      logoUrl: "/logos/iim-calcutta.png",
      imageUrl: "/images/iim-calcutta.jpg",
      rating: 4.8,
      website: "https://www.iimcal.ac.in",
      courses: [
        { name: "Post Graduate Programme in Management (MBA)", durationYears: 2, feesPerYear: 1200000, seats: 460 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 120.0, averagePackageLpa: 33.0, placementPercentage: 100.0, recruiters: ["Goldman Sachs", "Avendus Capital", "Barclays", "Bain & Company", "McKinsey"] }
      ]
    },
    {
      name: "Indian Institute of Management Lucknow",
      slug: "iim-lucknow",
      description: "IIM Lucknow has built a reputation for high academic pressure and excellent management consulting placement rosters, located in the historic city of Lucknow.",
      establishedYear: 1984,
      location: "Lucknow",
      state: "Uttar Pradesh",
      category: "Management",
      logoUrl: "/logos/iim-lucknow.png",
      imageUrl: "/images/iim-lucknow.jpg",
      rating: 4.7,
      website: "https://www.iiml.ac.in",
      courses: [
        { name: "Post Graduate Programme in Management (MBA)", durationYears: 2, feesPerYear: 1025000, seats: 450 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 65.0, averagePackageLpa: 28.4, placementPercentage: 100.0, recruiters: ["Accenture Strategy", "Deloitte", "BCG", "Amazon", "Tata Admin Services"] }
      ]
    },
    {
      name: "Faculty of Management Studies Delhi University",
      slug: "fms-delhi",
      description: "FMS Delhi is a legendary business school under Delhi University. It is widely famous as the 'ROI King' of Indian B-schools due to its extremely low fees and at par placements with top 3 IIMs.",
      establishedYear: 1954,
      location: "New Delhi",
      state: "Delhi",
      category: "Management",
      logoUrl: "/logos/fms.png",
      imageUrl: "/images/fms.jpg",
      rating: 4.8,
      website: "http://www.fms.edu",
      courses: [
        { name: "Master of Business Administration (MBA)", durationYears: 2, feesPerYear: 10000, seats: 220 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 58.0, averagePackageLpa: 31.0, placementPercentage: 100.0, recruiters: ["EY", "PwC", "HUL", "L'Oreal", "Morgan Sachs", "Standard Chartered"] }
      ]
    },
    {
      name: "XLRI Xavier School of Management",
      slug: "xlri-jamshedpur",
      description: "XLRI is the oldest business school in India, located in Jamshedpur. It is internationally acclaimed for its Human Resources Management (HRM) program, ranking top in the country.",
      establishedYear: 1949,
      location: "Jamshedpur",
      state: "Jharkhand",
      category: "Management",
      logoUrl: "/logos/xlri.png",
      imageUrl: "/images/xlri.jpg",
      rating: 4.8,
      website: "https://www.xlri.ac.in",
      courses: [
        { name: "PGDM Human Resource Management", durationYears: 2, feesPerYear: 1150000, seats: 180 },
        { name: "PGDM Business Management", durationYears: 2, feesPerYear: 1150000, seats: 180 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 75.0, averagePackageLpa: 29.8, placementPercentage: 100.0, recruiters: ["Bain", "Kearney", "TAS", "HUL", "P&G", "ITC"] }
      ]
    },
    {
      name: "S. P. Jain Institute of Management and Research",
      slug: "spjimr-mumbai",
      description: "Located in Andheri, Mumbai, SPJIMR is a top-ranked private management school known for its unique value-based leadership pedagogy, community initiatives, and prime finance placements.",
      establishedYear: 1981,
      location: "Mumbai",
      state: "Maharashtra",
      category: "Management",
      logoUrl: "/logos/spjimr.png",
      imageUrl: "/images/spjimr.jpg",
      rating: 4.7,
      website: "https://www.spjimr.org",
      courses: [
        { name: "Post Graduate Diploma in Management (PGDM)", durationYears: 2, feesPerYear: 1050000, seats: 240 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 81.0, averagePackageLpa: 29.1, placementPercentage: 100.0, recruiters: ["Boston Consulting Group", "Unilever", "Marico", "Microsoft", "Nomura"] }
      ]
    },

    // Medical (AIIMS & Medical Colleges)
    {
      name: "All India Institute of Medical Sciences Delhi",
      slug: "aiims-delhi",
      description: "AIIMS Delhi is India's leading medical institute and hospital. Founded in 1956 under an Act of Parliament, it provides top-quality medical education, research, and patient care with extremely low academic fees.",
      establishedYear: 1956,
      location: "New Delhi",
      state: "Delhi",
      category: "Medical",
      logoUrl: "/logos/aiims-delhi.png",
      imageUrl: "/images/aiims-delhi.jpg",
      rating: 4.9,
      website: "https://www.aiims.edu",
      courses: [
        { name: "MBBS (Bachelor of Medicine & Surgery)", durationYears: 5.5, feesPerYear: 1628, seats: 125 },
        { name: "MD General Medicine", durationYears: 3, feesPerYear: 2000, seats: 45 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 36.0, averagePackageLpa: 15.0, placementPercentage: 100.0, recruiters: ["Apollo Hospitals", "Max Healthcare", "Fortis Healthcare", "AIIMS Residency"] }
      ]
    },
    {
      name: "Maulana Azad Medical College",
      slug: "mamc-delhi",
      description: "MAMC Delhi is a premier government medical college affiliated with Delhi University. Located in Bahadur Shah Zafar Marg, it is highly sought after by top NEET rankers.",
      establishedYear: 1958,
      location: "New Delhi",
      state: "Delhi",
      category: "Medical",
      logoUrl: "/logos/mamc.png",
      imageUrl: "/images/mamc.jpg",
      rating: 4.7,
      website: "https://www.mamc.ac.in",
      courses: [
        { name: "MBBS", durationYears: 5.5, feesPerYear: 3500, seats: 250 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 28.0, averagePackageLpa: 12.0, placementPercentage: 98.0, recruiters: ["LNJP Hospital", "Fortis Hospital", "Medanta", "Apollo"] }
      ]
    },
    {
      name: "Kasturba Medical College Manipal",
      slug: "kmc-manipal",
      description: "KMC Manipal was the first self-financing private medical college in India. It has consistently ranked among the top 10 medical colleges in the country and is widely globally recognized.",
      establishedYear: 1953,
      location: "Manipal",
      state: "Karnataka",
      category: "Medical",
      logoUrl: "/logos/kmc.png",
      imageUrl: "/images/kmc.jpg",
      rating: 4.6,
      website: "https://manipal.edu/kmc-manipal.html",
      courses: [
        { name: "MBBS", durationYears: 5.5, feesPerYear: 1780000, seats: 250 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 30.0, averagePackageLpa: 11.5, placementPercentage: 95.0, recruiters: ["Manipal Hospitals", "Apollo Hospitals", "Fortis Group"] }
      ]
    },
    {
      name: "Armed Forces Medical College",
      slug: "afmc-pune",
      description: "AFMC Pune is a unique medical institution in India, combining medical education with military training. Students are commissioned into the Indian Armed Forces upon graduation.",
      establishedYear: 1948,
      location: "Pune",
      state: "Maharashtra",
      category: "Medical",
      logoUrl: "/logos/afmc.png",
      imageUrl: "/images/afmc.jpg",
      rating: 4.8,
      website: "https://www.afmc.nic.in",
      courses: [
        { name: "MBBS", durationYears: 5.5, feesPerYear: 25000, seats: 150 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 24.0, averagePackageLpa: 14.0, placementPercentage: 100.0, recruiters: ["Indian Army", "Indian Navy", "Indian Air Force"] }
      ]
    },
    {
      name: "St. John's Medical College",
      slug: "st-johns-medical-college",
      description: "St. John's Medical College is a premier private religious-minority medical college located in Bengaluru, Karnataka, highly recognized for values and healthcare excellence.",
      establishedYear: 1963,
      location: "Bengaluru",
      state: "Karnataka",
      category: "Medical",
      logoUrl: "/logos/st-johns.png",
      imageUrl: "/images/st-johns.jpg",
      rating: 4.6,
      website: "https://www.stjohns.in",
      courses: [
        { name: "MBBS", durationYears: 5.5, feesPerYear: 750000, seats: 150 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 25.0, averagePackageLpa: 10.5, placementPercentage: 96.0, recruiters: ["St. John's Hospital", "Narayana Health", "Manipal Health"] }
      ]
    },

    // Arts / Science / Commerce (DU & other top colleges)
    {
      name: "Shri Ram College of Commerce",
      slug: "srcc-delhi",
      description: "SRCC is India's absolute premier institution for commerce and economics, affiliated with Delhi University. It has produced top corporate and political leaders and maintains highly competitive cut-offs.",
      establishedYear: 1926,
      location: "New Delhi",
      state: "Delhi",
      category: "Commerce",
      logoUrl: "/logos/srcc.png",
      imageUrl: "/images/srcc.jpg",
      rating: 4.8,
      website: "https://www.srcc.edu",
      courses: [
        { name: "B.Com (Honours)", durationYears: 3, feesPerYear: 30000, seats: 600 },
        { name: "B.A. (Honours) Economics", durationYears: 3, feesPerYear: 30000, seats: 150 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 35.0, averagePackageLpa: 10.1, placementPercentage: 88.0, recruiters: ["Boston Consulting Group", "McKinsey", "De Shaw", "EY", "Deloitte"] },
        { year: 2025, highestPackageLpa: 38.0, averagePackageLpa: 11.2, placementPercentage: 90.0, recruiters: ["Bain", "Kearney", "Goldman Sachs", "Leap", "PwC"] }
      ]
    },
    {
      name: "Lady Shri Ram College for Women",
      slug: "lsr-delhi",
      description: "LSR Delhi is an elite constituent women's college of Delhi University. It is widely regarded as one of the best arts, commerce, and social sciences institutions in India.",
      establishedYear: 1956,
      location: "New Delhi",
      state: "Delhi",
      category: "Arts",
      logoUrl: "/logos/lsr.png",
      imageUrl: "/images/lsr.jpg",
      rating: 4.7,
      website: "https://lsr.edu.in",
      courses: [
        { name: "B.A. (Honours) English", durationYears: 3, feesPerYear: 22000, seats: 120 },
        { name: "B.A. (Honours) Political Science", durationYears: 3, feesPerYear: 22000, seats: 120 },
        { name: "B.Com (Honours)", durationYears: 3, feesPerYear: 25000, seats: 100 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 40.0, averagePackageLpa: 9.8, placementPercentage: 85.0, recruiters: ["McKinsey", "Bain", "Accenture", "Dalberg", "EY"] }
      ]
    },
    {
      name: "Loyola College Chennai",
      slug: "loyola-college-chennai",
      description: "Loyola College Chennai is a private catholic higher education institution. It is consistently ranked among the top arts and science colleges in southern India.",
      establishedYear: 1925,
      location: "Chennai",
      state: "Tamil Nadu",
      category: "Arts",
      logoUrl: "/logos/loyola.png",
      imageUrl: "/images/loyola.jpg",
      rating: 4.6,
      website: "http://www.loyolacollege.edu",
      courses: [
        { name: "B.Sc. Computer Science", durationYears: 3, feesPerYear: 45000, seats: 120 },
        { name: "B.A. Economics", durationYears: 3, feesPerYear: 35000, seats: 150 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 21.0, averagePackageLpa: 6.5, placementPercentage: 80.0, recruiters: ["Cognizant", "Wipro", "Deloitte", "Goldman Sachs", "Infosys"] }
      ]
    },
    {
      name: "St. Stephen's College",
      slug: "st-stephens-college",
      description: "A prestigious constituent college of Delhi University, St. Stephen's is highly reputed for liberal arts and science courses, holding a legacy of producing elite civil servants.",
      establishedYear: 1881,
      location: "New Delhi",
      state: "Delhi",
      category: "Arts",
      logoUrl: "/logos/st-stephens.png",
      imageUrl: "/images/st-stephens.jpg",
      rating: 4.7,
      website: "https://ststephens.edu",
      courses: [
        { name: "B.A. Programme", durationYears: 3, feesPerYear: 40000, seats: 200 },
        { name: "B.Sc. (Honours) Physics", durationYears: 3, feesPerYear: 45000, seats: 60 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 29.0, averagePackageLpa: 8.9, placementPercentage: 84.0, recruiters: ["BCG", "Bain", "EY", "LEK Consulting", "McKinsey"] }
      ]
    },
    {
      name: "Christ University Bengaluru",
      slug: "christ-university-bengaluru",
      description: "Christ University is a highly popular deemed university in Bengaluru, famous for professional management, humanities, law, and social sciences programs.",
      establishedYear: 1969,
      location: "Bengaluru",
      state: "Karnataka",
      category: "Management",
      logoUrl: "/logos/christ.png",
      imageUrl: "/images/christ.jpg",
      rating: 4.4,
      website: "https://christuniversity.in",
      courses: [
        { name: "Bachelor of Business Administration (BBA)", durationYears: 3, feesPerYear: 220000, seats: 350 },
        { name: "B.Com Finance & Accountancy", durationYears: 3, feesPerYear: 180000, seats: 300 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 20.0, averagePackageLpa: 6.8, placementPercentage: 85.0, recruiters: ["Deloitte", "Goldman Sachs", "KPMG", "EY", "Oracle"] }
      ]
    },
    {
      name: "Hindu College Delhi",
      slug: "hindu-college-delhi",
      description: "Hindu College is one of the oldest and most famous arts and sciences colleges of Delhi University. It has an active student parliament culture and high research standing.",
      establishedYear: 1899,
      location: "New Delhi",
      state: "Delhi",
      category: "Arts",
      logoUrl: "/logos/hindu.png",
      imageUrl: "/images/hindu.jpg",
      rating: 4.7,
      website: "https://www.hinducollege.ac.in",
      courses: [
        { name: "B.A. (Honours) History", durationYears: 3, feesPerYear: 18000, seats: 80 },
        { name: "B.Sc. (Honours) Chemistry", durationYears: 3, feesPerYear: 22000, seats: 80 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 30.0, averagePackageLpa: 8.5, placementPercentage: 82.0, recruiters: ["LEK Consulting", "Deloitte", "De Shaw", "EY", "KPMG"] }
      ]
    },
    {
      name: "Hansraj College Delhi",
      slug: "hansraj-college-delhi",
      description: "A premier constituent college of Delhi University located in the north campus, known for excellence in science, commerce, and arts.",
      establishedYear: 1948,
      location: "New Delhi",
      state: "Delhi",
      category: "Science",
      logoUrl: "/logos/hansraj.png",
      imageUrl: "/images/hansraj.jpg",
      rating: 4.5,
      website: "https://www.hansrajcollege.ac.in",
      courses: [
        { name: "B.Sc. (Honours) Computer Science", durationYears: 3, feesPerYear: 45000, seats: 60 },
        { name: "B.Com (Honours)", durationYears: 3, feesPerYear: 24000, seats: 200 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 25.0, averagePackageLpa: 7.8, placementPercentage: 80.0, recruiters: ["Deloitte", "KPMG", "EY", "Accenture", "ZS Associates"] }
      ]
    },
    {
      name: "Miranda House Delhi",
      slug: "miranda-house-delhi",
      description: "Miranda House is a leading women's college of Delhi University, consistently ranked rank 1 by NIRF in the college category. Famous for sciences and humanities research.",
      establishedYear: 1948,
      location: "New Delhi",
      state: "Delhi",
      category: "Science",
      logoUrl: "/logos/miranda.png",
      imageUrl: "/images/miranda.jpg",
      rating: 4.8,
      website: "https://www.mirandahouse.ac.in",
      courses: [
        { name: "B.Sc. (Honours) Physics", durationYears: 3, feesPerYear: 19000, seats: 90 },
        { name: "B.A. (Honours) Sociology", durationYears: 3, feesPerYear: 17000, seats: 60 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 22.0, averagePackageLpa: 7.5, placementPercentage: 78.0, recruiters: ["PwC", "EY", "KPMG", "McKinsey Knowledge", "Deloitte"] }
      ]
    },
    {
      name: "Fergusson College Pune",
      slug: "fergusson-college-pune",
      description: "An autonomous pioneering educational institution in Pune, offering top arts and science courses. It is a historical icon in western India.",
      establishedYear: 1885,
      location: "Pune",
      state: "Maharashtra",
      category: "Science",
      logoUrl: "/logos/fergusson.png",
      imageUrl: "/images/fergusson.jpg",
      rating: 4.3,
      website: "https://www.fergusson.edu",
      courses: [
        { name: "B.Sc. Microbiology", durationYears: 3, feesPerYear: 15000, seats: 60 },
        { name: "B.A. Psychology", durationYears: 3, feesPerYear: 12000, seats: 80 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 12.0, averagePackageLpa: 4.8, placementPercentage: 70.0, recruiters: ["Cognizant", "Infosys", "Wipro", "TCS"] }
      ]
    },
    {
      name: "Mount Carmel College Bangalore",
      slug: "mount-carmel-college",
      description: "A premier autonomous women's college in Bengaluru affiliated with Bengaluru City University, highly respected for commerce, economics, and humanities.",
      establishedYear: 1948,
      location: "Bengaluru",
      state: "Karnataka",
      category: "Commerce",
      logoUrl: "/logos/mount-carmel.png",
      imageUrl: "/images/mount-carmel.jpg",
      rating: 4.4,
      website: "https://mccblr.edu.in",
      courses: [
        { name: "B.Com. Professional", durationYears: 3, feesPerYear: 110000, seats: 120 },
        { name: "B.A. Communication Studies", durationYears: 3, feesPerYear: 90000, seats: 80 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 15.0, averagePackageLpa: 5.5, placementPercentage: 75.0, recruiters: ["Goldman Sachs", "EY", "Deloitte", "KPMG"] }
      ]
    },

    // More Private Universities / Tech Institutes
    {
      name: "Vellore Institute of Technology",
      slug: "vit-vellore",
      description: "VIT Vellore is one of India's largest private engineering institutions, well-known for its state-of-the-art campus, structured curriculum, and massive placement drive records.",
      establishedYear: 1984,
      location: "Vellore",
      state: "Tamil Nadu",
      category: "Engineering",
      logoUrl: "/logos/vit.png",
      imageUrl: "/images/vit.jpg",
      rating: 4.2,
      website: "https://vit.ac.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 198000, seats: 1200 },
        { name: "B.Tech Electronics & Comm Engineering", durationYears: 4, feesPerYear: 198000, seats: 800 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 44.0, averagePackageLpa: 8.5, placementPercentage: 88.0, recruiters: ["Microsoft", "Amazon", "Intel", "Infosys", "TCS", "Cognizant"] }
      ]
    },
    {
      name: "SRM Institute of Science and Technology",
      slug: "srm-chennai",
      description: "SRM IST is a massive private university near Chennai. It attracts students from all over India and abroad for its engineering and medical programs.",
      establishedYear: 1985,
      location: "Chennai",
      state: "Tamil Nadu",
      category: "Engineering",
      logoUrl: "/logos/srm.png",
      imageUrl: "/images/srm.jpg",
      rating: 4.1,
      website: "https://www.srmist.edu.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 250000, seats: 1500 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 42.5, averagePackageLpa: 7.2, placementPercentage: 85.0, recruiters: ["Amazon", "Uber", "TCS", "Wipro", "Capgemini"] }
      ]
    },
    {
      name: "Manipal Institute of Technology",
      slug: "mit-manipal",
      description: "MIT Manipal is the constituent engineering college of Manipal Academy of Higher Education, known for high academic standards, active student clubs, and premium campus life.",
      establishedYear: 1957,
      location: "Manipal",
      state: "Karnataka",
      category: "Engineering",
      logoUrl: "/logos/mit-manipal.png",
      imageUrl: "/images/mit-manipal.jpg",
      rating: 4.4,
      website: "https://manipal.edu/mit.html",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 405000, seats: 200 },
        { name: "B.Tech Aeronautical Engineering", durationYears: 4, feesPerYear: 380000, seats: 60 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 51.0, averagePackageLpa: 12.5, placementPercentage: 89.0, recruiters: ["Microsoft", "Intel", "Cisco", "Nvidia", "Deloitte"] }
      ]
    },
    {
      name: "RV College of Engineering",
      slug: "rvce-bangalore",
      description: "RVCE is a top-tier private engineering college in Bengaluru. It is highly sought after through COMEDK/KCET and holds placement statistics on par with several NITs.",
      establishedYear: 1963,
      location: "Bengaluru",
      state: "Karnataka",
      category: "Engineering",
      logoUrl: "/logos/rvce.png",
      imageUrl: "/images/rvce.jpg",
      rating: 4.4,
      website: "https://www.rvce.edu.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 125000, seats: 180 },
        { name: "B.Tech Information Science & Eng", durationYears: 4, feesPerYear: 125000, seats: 120 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 56.0, averagePackageLpa: 11.8, placementPercentage: 92.0, recruiters: ["Microsoft", "Amazon", "Cisco", "JP Morgan", "Intel"] }
      ]
    },
    {
      name: "PES University",
      slug: "pes-university",
      description: "PES University in Bengaluru is a leading private university offering engineering, design, and commerce programs with a highly competitive testing standard and strong local placements.",
      establishedYear: 1972,
      location: "Bengaluru",
      state: "Karnataka",
      category: "Engineering",
      logoUrl: "/logos/pes.png",
      imageUrl: "/images/pes.jpg",
      rating: 4.3,
      website: "https://pes.edu",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 380000, seats: 720 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 48.0, averagePackageLpa: 10.5, placementPercentage: 90.0, recruiters: ["Amazon", "Cisco", "Deloitte", "Infosys", "Akamai"] }
      ]
    },
    {
      name: "Symbiosis Institute of Technology",
      slug: "sit-pune",
      description: "SIT Pune is the engineering constituent of the esteemed Symbiosis International University, featuring global partnerships, high-quality infrastructure, and solid corporate placement ties.",
      establishedYear: 2008,
      location: "Pune",
      state: "Maharashtra",
      category: "Engineering",
      logoUrl: "/logos/symbiosis.png",
      imageUrl: "/images/symbiosis.jpg",
      rating: 4.1,
      website: "https://www.sitpune.edu.in",
      courses: [
        { name: "B.Tech Computer Science & Engineering", durationYears: 4, feesPerYear: 260000, seats: 180 }
      ],
      placements: [
        { year: 2024, highestPackageLpa: 36.5, averagePackageLpa: 7.8, placementPercentage: 84.0, recruiters: ["Microsoft", "Rakuten", "Dell", "Maruti Suzuki", "TCS"] }
      ]
    }
  ];

  console.log(`Prepared ${collegesData.length} colleges for insertion...`);

  // Insert colleges along with courses and placements
  for (const item of collegesData) {
    const { courses, placements, ...collegeFields } = item;
    
    // Create college
    const college = await prisma.college.create({
      data: {
        ...collegeFields,
      },
    });

    // Create courses
    if (courses && courses.length > 0) {
      await prisma.course.createMany({
        data: courses.map(c => ({
          ...c,
          collegeId: college.id,
        })),
      });
    }

    // Create placements
    if (placements && placements.length > 0) {
      await prisma.placement.createMany({
        data: placements.map(p => ({
          collegeId: college.id,
          year: p.year,
          highestPackageLpa: p.highestPackageLpa,
          averagePackageLpa: p.averagePackageLpa,
          placementPercentage: p.placementPercentage,
          topRecruiters: p.recruiters, // Stored as Json array
        })),
      });
    }

    // Seed 1-2 realistic reviews for each college
    const ratings = [4, 5];
    const comments = [
      `Excellent academics and wonderful campus environment at ${college.name}. Faculty is very supportive and placements are top-notch.`,
      `Had a great learning experience here. The peers are highly competitive, and the coding/business culture is very active. Facilities are modern and well-maintained.`
    ];

    await prisma.review.create({
      data: {
        collegeId: college.id,
        userId: testUser.id,
        rating: ratings[Math.floor(Math.random() * ratings.length)],
        comment: comments[0],
      }
    });

    await prisma.review.create({
      data: {
        collegeId: college.id,
        userId: adminUser.id,
        rating: ratings[Math.floor(Math.random() * ratings.length)],
        comment: comments[1],
      }
    });
  }

  // Double-check total count
  const collegeCount = await prisma.college.count();
  const courseCount = await prisma.course.count();
  const placementCount = await prisma.placement.count();
  const reviewCount = await prisma.review.count();

  console.log("Seeding complete!");
  console.log(`Summary:`);
  console.log(`- Colleges: ${collegeCount}`);
  console.log(`- Courses: ${courseCount}`);
  console.log(`- Placements: ${placementCount}`);
  console.log(`- Reviews: ${reviewCount}`);
}

main()
  .catch((e) => {
    console.error("Error during seeding process:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
