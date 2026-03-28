import type {
  NavItem,
  Program,
  Facility,
  FAQ,
  Testimonial,
  ContactInfo,
  SocialLink,
  TeamMember,
  BlogPost,
  ProgramPageContent,
  FacilityDetail,
} from "./types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Field Trips", href: "/programs/field-trips" },
      { label: "Summer Camps", href: "/programs/summer-camps" },
      { label: "Pre-Apprenticeship", href: "/programs/pre-apprenticeship" },
      {
        label: "Professional Development",
        href: "/programs/professional-development",
      },
    ],
  },
  { label: "Facilities", href: "/facilities" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const PROGRAMS: Program[] = [
  {
    id: "field-trips",
    name: "Field Trips",
    description:
      "Hands-on STEM adventures for school groups. Students explore real labs, build projects, and spark curiosity through interactive challenges.",
    icon: "Bus",
    href: "/programs/field-trips",
  },
  {
    id: "summer-camps",
    name: "Summer Camps",
    description:
      "Week-long immersive experiences in robotics, coding, electronics, and more. Designed for ages 8-18 with beginner to advanced tracks.",
    icon: "Sun",
    href: "/programs/summer-camps",
  },
  {
    id: "pre-apprenticeship",
    name: "Pre-Apprenticeship",
    description:
      "Career-ready training in skilled trades and technology. Earn certifications and gain real-world experience in our professional workshops.",
    icon: "Wrench",
    href: "/programs/pre-apprenticeship",
  },
  {
    id: "professional-development",
    name: "Professional Development",
    description:
      "Upskill with workshops in advanced manufacturing, digital fabrication, and emerging technologies for educators and professionals.",
    icon: "GraduationCap",
    href: "/programs/professional-development",
  },
];

export const FACILITIES: Facility[] = [
  {
    id: "first-arena",
    name: "FIRST Arena",
    description:
      "A competition-ready arena for FIRST Robotics events. Features a full-size playing field, team pits, and spectator seating for thrilling robot competitions.",
    thumbnail: "/images/facilities/first-arena.jpg",
    images: [
      "/images/facilities/first-arena.jpg",
      "/images/facilities/first-arena-2.jpg",
    ],
  },
  {
    id: "electronics-lab",
    name: "Electronics Lab",
    description:
      "Fully equipped with soldering stations, oscilloscopes, 3D printers, and microcontroller kits. Perfect for learning circuit design and embedded systems.",
    thumbnail: "/images/facilities/electronics-lab.jpg",
    images: [
      "/images/facilities/electronics-lab.jpg",
      "/images/facilities/electronics-lab-2.jpg",
    ],
  },
  {
    id: "wood-shop",
    name: "Wood Shop",
    description:
      "Professional-grade woodworking facility with CNC routers, laser cutters, table saws, and hand tools. From furniture to fine art, bring ideas to life.",
    thumbnail: "/images/facilities/wood-shop.jpg",
    images: [
      "/images/facilities/wood-shop.jpg",
      "/images/facilities/wood-shop-2.jpg",
    ],
  },
  {
    id: "makerspace",
    name: "Makerspace",
    description:
      "An open creative workshop with 3D printers, vinyl cutters, sewing machines, and prototyping tools. The ultimate space for turning imagination into reality.",
    thumbnail: "/images/facilities/makerspace.jpg",
    images: [
      "/images/facilities/makerspace.jpg",
      "/images/facilities/makerspace-2.jpg",
    ],
  },
  {
    id: "metal-shop",
    name: "Metal Shop",
    description:
      "Industrial metalworking with MIG/TIG welders, plasma cutters, lathes, and milling machines. Learn fabrication skills used in aerospace and manufacturing.",
    thumbnail: "/images/facilities/metal-shop.jpg",
    images: [
      "/images/facilities/metal-shop.jpg",
      "/images/facilities/metal-shop-2.jpg",
    ],
  },
  {
    id: "teaching-kitchen",
    name: "Teaching Kitchen",
    description:
      "A commercial-grade kitchen for food science and culinary STEM. Explore chemistry through cooking, nutrition science, and food technology.",
    thumbnail: "/images/facilities/teaching-kitchen.jpg",
    images: [
      "/images/facilities/teaching-kitchen.jpg",
      "/images/facilities/teaching-kitchen-2.jpg",
    ],
  },
];

export const FAQS: FAQ[] = [
  {
    question: "What are your hours of operation?",
    answer:
      "We're open Monday through Friday from 9:00 AM to 6:00 PM, and Saturday from 10:00 AM to 4:00 PM. We're closed on Sundays and major holidays.",
  },
  {
    question: "What age groups do you serve?",
    answer:
      "Our programs serve ages 8 and up! We have youth programs (ages 8-18), adult workforce training, and professional development for educators.",
  },
  {
    question: "How much do programs cost?",
    answer:
      "Pricing varies by program. Field trips start at $15 per student, summer camps range from $200-$400 per week, and professional development workshops vary. Scholarships are available for qualifying families.",
  },
  {
    question: "How do I book a field trip?",
    answer:
      "Contact us through our booking form or call us directly. We recommend booking at least 3 weeks in advance. We can accommodate groups of 15-120 students.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes! We have a free parking lot with over 100 spaces, including accessible parking. Bus parking is available for field trip groups.",
  },
  {
    question: "Do you offer scholarships or financial aid?",
    answer:
      "Yes, we believe STEM education should be accessible to everyone. We offer need-based scholarships for summer camps and youth programs. Contact us to learn more about eligibility.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "My daughter came home from summer camp and immediately started building a robot from spare parts. The Austin STEM Center didn't just teach her skills — it ignited a passion.",
    name: "Maria G.",
    role: "Parent",
  },
  {
    quote:
      "The pre-apprenticeship program changed my career trajectory. I went from having no technical skills to landing a job in advanced manufacturing within 6 months.",
    name: "James T.",
    role: "Pre-Apprenticeship Graduate",
  },
  {
    quote:
      "As a teacher, the professional development workshops gave me practical tools to bring STEM into my classroom in ways I never imagined. My students are more engaged than ever.",
    name: "Dr. Sarah K.",
    role: "Middle School Science Teacher",
  },
  {
    quote:
      "Our field trip was the highlight of the school year. The hands-on labs let every student feel like a real scientist. We're already booking next year's visit.",
    name: "Coach Rivera",
    role: "5th Grade Teacher",
  },
];

export const CONTACT_INFO: ContactInfo = {
  address: "11525 Stonehollow Dr., Suite A100, Austin, TX 78758, USA",
  addressUrl: "https://share.google/eAPiP5yi9uPc0KGka",
  phone: "(512) 220-1698",
  email: "social@austinstemcenter.org",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "Instagram",
    href: "https://www.instagram.com/austinstemcenter/",
    icon: "Instagram",
  },
  {
    platform: "YouTube",
    href: "https://www.youtube.com/@AustinSTEMCenter",
    icon: "Youtube",
  },
  {
    platform: "X",
    href: "https://x.com/austinstemcntr",
    icon: "Twitter",
  },
  {
    platform: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61582624215226",
    icon: "Facebook",
  },
  {
    platform: "TikTok",
    href: "https://www.tiktok.com/@austin.stem.center",
    icon: "Video",
  },
  {
    platform: "Bluesky",
    href: "https://bsky.app/profile/austinstemcenter.org",
    icon: "Globe",
  },
];

export const GRAND_OPENING_DATE = "2026-06-01T10:00:00-05:00";

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Peter Wang", role: "Co-Founder" },
  { name: "Evan Marchman", role: "Co-Founder" },
  { name: "Danny Beesley", role: "Executive Director" },
  { name: "Lexi Little", role: "Chief Operations Officer" },
  { name: "Adrian Perez", role: "Experiential Learning & Content" },
  { name: "Luke Spence", role: "Director of Shop & Mentorship" },
  { name: "Rylee Lippenholz", role: "Logistics Manager" },
  { name: "Meason Wiley", role: "Experiential Learning & Design" },
  { name: "Joseph Williams", role: "Shop Steward" },
];

export const ABOUT_CONTENT = [
  "At the Austin STEM Center (ASC), we create the space and opportunity for learning to leave the classroom and come to life in the real world. We believe that when learning is hands-on, applied, and connected to real challenges, that is where true impact is made. ASC is innovating how STEM is taught by making learning active, accessible, and grounded in real tools, systems, and problem-solving.",
  "As a nonprofit innovation hub partnered with ATX Robotics Inc., ASC brings together schools, companies, and communities to grow real talent and solve real problems. Our facilities and programs support a wide range of learning experiences, including robotics, engineering, manufacturing, and emerging technologies. With spaces like our in-house FIRST Robotics arena alongside fabrication labs and learning environments, ASC functions as a support community where learners can explore interests, build skills, and discover pathways connected to real-world applications.",
  "If our mission resonates with you, we invite you to support this work. Your donation helps expand access to high-impact STEM learning experiences and ensures that more learners have the opportunity to explore, build, and discover what is possible.",
];

export const ABOUT_TEAM_INTRO =
  "The Austin STEM Center (ASC) team brings together leaders in robotics, engineering, education, design, and workforce development who share a commitment to hands-on, real-world learning. With experience spanning advanced manufacturing, open-source technology, makerspaces, and national STEM initiatives, our team designs programs and spaces that help learners move from curiosity to capability. Together, we focus on building access, skill, and clear pathways that connect learning to robotics-driven innovation and the future of work.";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "something-big-just-opened",
    title:
      "Something Big Just Opened in Central Texas And It's About to Change How Your Kids Learn",
    author: "Rylee Lippenholz",
    date: "March 24, 2026",
    excerpt:
      "There are moments you don't realize you've been waiting for until they finally arrive. This is one of those moments for STEM education in Central Texas.",
  },
  {
    slug: "painting-stem-into-history",
    title: "Painting STEM Into History",
    author: "Ken Hawthorn",
    date: "September 8, 2025",
    excerpt:
      "A creative exploration of how art and STEM intersect at the Austin STEM Center, from watercolor chemistry to design thinking.",
  },
  {
    slug: "discussing-backside-power",
    title: "Discussing Backside Power with Middle School Students",
    author: "Ken Hawthorn",
    date: "July 22, 2025",
    excerpt:
      "Most adults do not study the technical process behind semiconductor manufacturing. But these middle school students dove right in.",
  },
];

export const FACILITY_DETAILS: FacilityDetail[] = [
  {
    id: "first-arena",
    name: "FIRST Arena",
    description: [
      "The FIRST Robotics Competition (FRC) Arena is a dedicated build, testing, and competition-style practice space designed to support advanced robotics engineering and teamwork. Learners can assemble full-scale FRC robots, practice on regulation-sized field elements, and test drivetrains, mechanisms, sensors, and control systems in a real-world competitive environment.",
      "The arena is equipped with modular field components, safety barriers, tools, and power infrastructure to support rapid prototyping, iteration, and match simulation. This space allows teams to refine robot performance, practice game strategy, and develop collaboration, leadership, and problem-solving skills essential to high-level robotics competition.",
    ],
  },
  {
    id: "wood-shop",
    name: "Wood Shop",
    description: [
      "The woodshop is a fully equipped fabrication space where learners explore how raw materials become finished products. The centerpiece of the space is a large-format CNC router with a 4×8 cutting area, capable of handling full sheets of plywood and large-scale builds. The shop also includes table saws, miter saws, drill presses, routers, spindle sanders, and full dust collection systems to ensure a clean and safe environment.",
      "The CNC router is housed in its own room, allowing students to run the machine safely while observing the process through a large viewing window. This space supports ASC programs, facility build-outs, and community learning experiences, and is also used to train educators so they can bring these skills back to their own classrooms and shops.",
    ],
  },
  {
    id: "metal-shop",
    name: "Metal Shop",
    description: [
      "Our full-scale metal shop gives learners rare access to the tools and processes used in modern manufacturing. The space is equipped for metal forming, machining, and cutting, including advanced equipment such as a CNC mill, fiber laser, multiple CO₂ lasers, and manual machining tools. As the shop continues to grow, it will also include a CNC press brake and professional-grade welding equipment capable of handling multiple materials and processes.",
      "This shop serves as a core support space for field trips, workforce development, and pre-apprenticeship programs. Students will have the opportunity to safely interact with large-scale machines during structured experiences. The goal is exposure, understanding, and hands-on engagement that demystifies manufacturing and connects learning directly to real industry practices.",
    ],
  },
  {
    id: "electronics-lab",
    name: "Electronics Lab",
    description: [
      "The Electronics Lab is a combined electronics and computer lab designed to teach both hardware and software skills. Learners can explore CAD and vector design software used to operate CNC machines and lasers, as well as dive into electronics through circuit building, microcontrollers, servos, and power systems.",
      "The lab is fully equipped with soldering stations, power supplies, tools, and components that allow learners to build, test, and troubleshoot electronic systems. The space also supports computer teardown and rebuilds, helping learners understand how digital and physical systems work together in modern technology.",
    ],
  },
  {
    id: "makerspace",
    name: "Makerspace",
    description: [
      "The Makerspace is dedicated to prototyping, design, and fabrication that requires a controlled, clean environment. This space includes a bank of 3D printers capable of printing engineering-grade materials, along with vacuum forming machines, sewing machines, and dye-sublimation printers for apparel and product creation.",
      "This space bridges creativity and engineering, giving learners hands-on experience with modern prototyping tools while exploring design, iteration, and production. It supports everything from student projects to workforce-focused skill building and product development.",
    ],
  },
  {
    id: "teaching-kitchen",
    name: "Teaching Kitchen",
    description: [
      "The ASC kitchen is a functional learning space designed to support programming, events, and hands-on experiences that connect food, science, and community. The kitchen is equipped to accommodate group use and serves as a flexible environment for culinary exploration, nutrition-based learning, and hospitality support during workshops, camps, and professional gatherings.",
      "This space allows learners to explore the science behind food, measurement, and process while also supporting larger events and community programs. Whether used as part of a structured learning experience or to support collaboration and connection across programs, the kitchen plays an important role in making ASC a welcoming and fully functional learning environment.",
    ],
  },
];

export const PROGRAM_PAGES: ProgramPageContent[] = [
  {
    id: "field-trips",
    name: "Field Trips",
    href: "/programs/field-trips",
    aboutText: [
      "Field trips at the Austin STEM Center (ASC) are immersive, hands-on learning experiences designed to help students see how what they learn in the classroom shows up in the real world. Students explore modern tools, materials, and technologies while engaging with real processes used in manufacturing, engineering, and design.",
      "Field trips are ideal for elementary, middle, and high school groups and are designed to complement classroom learning while sparking curiosity and confidence.",
    ],
    experienceHeading: "What Students Experience",
    experienceItems: [
      "Guided exploration of ASC's metal shop, wood shop, maker spaces, and labs",
      "Safe interaction with industry tools and machines",
      "Exposure to careers in STEM, skilled trades, and technical fields",
      "Learning that emphasizes curiosity, problem-solving, and how things are made",
    ],
    whyText:
      "ASC offers access to tools and environments students rarely see in traditional classrooms. Our field trips are built around real equipment, real processes, and real-world relevance, helping students connect learning to future opportunities.",
  },
  {
    id: "summer-camps",
    name: "Summer Camps",
    href: "/programs/summer-camps",
    aboutText: [
      "Summer camps at the Austin STEM Center (ASC) are immersive, multi-day experiences that give students the time and space to explore, build, and create. Camps are designed around hands-on projects, collaboration, and experimentation, helping students develop confidence and problem-solving skills while having fun.",
      "Camps are available for a range of age groups and interests, with programming rooted in STEM, design, and making.",
    ],
    experienceHeading: "What Campers Experience",
    experienceItems: [
      "Project-based learning using real tools and materials",
      "Exposure to engineering, fabrication, design, and technology",
      "Opportunities to test ideas, iterate, and learn through doing",
      "A supportive environment that values curiosity and creativity",
    ],
    whyText:
      "ASC camps go beyond themed activities. Campers work in real labs and shops, guided by educators who understand both learning and industry. The result is a summer experience that is engaging, meaningful, and skill-building.",
    extraCta: [
      {
        label: "Contact Us With Any Questions!",
        href: "https://calendly.com/rylee-austinstemcenter/30min",
      },
      {
        label: "Learn More About Our Camps!",
        href: "https://austinstemcenter.org/view-camps/",
      },
    ],
  },
  {
    id: "pre-apprenticeship",
    name: "Pre-Apprentice Program",
    href: "/programs/pre-apprenticeship",
    aboutText: [
      "The Austin STEM Center (ASC) pre-apprenticeship programs are designed for high school students and young adults eager to explore careers in robotics, automation, advanced manufacturing, and other technical fields. These programs emphasize hands-on learning, practical skill development, and exposure to the in-demand technologies shaping today's workforce.",
      "ASC pre-apprenticeships help individuals build foundational technical skills and identify the career pathways that best fit their interests and strengths. Through hands-on learning and collaboration with industry partners, participants gain clarity around next steps, whether that leads to further training, apprenticeships, education, or entry into the workforce.",
    ],
    experienceHeading: "What Participants Experience",
    experienceItems: [
      "Hands-on training with industry-relevant equipment",
      "Exposure to real manufacturing and technical workflows",
      "Skill development aligned with workforce needs",
      "A clear bridge between education and employment",
    ],
    whyText:
      "ASC operates at the intersection of education and industry. Our facilities, partnerships, and hands-on approach allow participants to build confidence, capability, and clarity around career pathways that are often underrepresented in traditional education.",
  },
  {
    id: "professional-development",
    name: "Professional Development",
    href: "/programs/professional-development",
    aboutText: [
      "The professional development programs at the Austin STEM Center (ASC) are designed for educators, corporate teams, and organizations looking to build practical skills, improve problem-solving, and better understand modern tools and processes.",
      "These experiences move beyond lectures and theory, focusing instead on hands-on learning and real-world application.",
    ],
    experienceHeading: "What Participants Experience",
    experienceItems: [
      "Interactive workshops using real tools and technologies",
      "Training that connects theory to practice",
      "Opportunities to explore how learning, making, and innovation intersect",
      "Experiences tailored to educators, teams, or industry partners",
    ],
    whyText:
      "ASC operates at the intersection of education and industry. Our facilities, partnerships, and hands-on approach allow participants to build confidence, capability, and clarity around career pathways that are often underrepresented in traditional education.",
  },
];
