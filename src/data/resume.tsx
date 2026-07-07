import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Mehmet Cinar",
  initials: "MC",
  url: "https://cv.mcinar.pro",
  location: "Marche-en-Famenne, Belgium",
  locationLink: "https://www.google.com/maps/place/Marche-en-Famenne",
  description:
    "Full-stack Developer focused on creating robust applications with an eye for detail.",
  summary:
    "Full-stack developer with **15+ years of experience** across front-end and back-end — .NET Framework/Core, ASP.NET MVC, React, Next.js and the Node.js ecosystem. I design, build and maintain high-quality software that meets technical requirements and delivers real business value, working closely with teams to create reliable, scalable applications that improve operations and support business growth.",
  avatarUrl: "/me.png",
  skills: [
    "C#",
    ".NET / .NET Core",
    "ASP.NET MVC",
    "Entity Framework",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Tailwind CSS",
    "Material UI",
    "SQL Server",
    "PostgreSQL",
    "Oracle",
    "Azure Cloud",
    "Docker",
    "Keycloak",
    "Git",
  ],
  languages: [
    { name: "French", level: "Native" },
    { name: "English", level: "Intermediate" },
    { name: "Turkish", level: "Fluent" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "mehmetcinarpro@gmail.com",
    tel: "+352661909497",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mcinarpro",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/mehmet-cinar",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/mcinarpro",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:mehmetcinarpro@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Edda Luxembourg",
      href: "https://www.edda.lu/",
      badges: [],
      location: "Luxembourg",
      title: "Full-stack Developer",
      logoUrl: "/edda.png",
      start: "Jul 2019",
      end: "Present",
      description:
        "Engaged with La Luxembourgeoise (LALUX) across the full spectrum of development for their insurance platform — coding new features, rigorous testing and technical documentation with .NET Core, React and associated technologies, and managing deployments on IIS for seamless operation.",
    },
    {
      company: "advensys s.a.",
      href: "https://www.advensys-ict.be/",
      badges: [],
      location: "Belgium",
      title: "Full-stack Developer",
      logoUrl: "/advensys.png",
      start: "Mar 2017",
      end: "Jun 2019",
      description:
        "Led several web development initiatives, overseeing project life cycles from conception to deployment. Architected robust web solutions and mentored junior developers, enhancing team skills and project outcomes.",
    },
    {
      company: "Oniryx",
      href: "https://www.oniryx.be/",
      badges: [],
      location: "Belgium",
      title: "Consultant .NET Developer",
      logoUrl: "/oniryx.png",
      start: "Sep 2016",
      end: "Feb 2017",
      description:
        "Consultant .NET Developer for FOREM Charleroi. Built a sophisticated engine to assess and determine the eligibility of job seekers for employment assistance, involving intricate algorithmic programming and system design with .NET technologies.",
    },
    {
      company: "advensys s.a.",
      href: "https://www.advensys-ict.be/",
      badges: [],
      location: "Belgium",
      title: ".NET Developer & ERP Specialist",
      logoUrl: "/advensys.png",
      start: "May 2012",
      end: "Aug 2016",
      description:
        "Specialized as a .NET Developer & ERP Specialist, contributing to the development and enhancement of the Mercator & Modullo ERP systems. Streamlined business processes and integrated scalable solutions across multiple client platforms.",
    },
  ],

  education: [
    {
      school: "HEB - ESI (Brussels)",
      href: "https://he2b.be/formations/bachelier-en-informatique/",
      degree: "Bachelor in Computer Science",
      logoUrl: "/he2b.png",
      start: "2007",
      end: "2010",
    },
    {
      school: "Business Training",
      href: "https://www.businesstraining.be/",
      degree: "Certified .NET Developer",
      logoUrl: "/businesstraining.svg",
      start: "2012",
      end: "2012",
    },
  ],

  projects: [
    {
      title: "easyPENSION PRO — LALUX",
      href: "https://www.lalux.lu/en/easypension-pro-member",
      dates: "2020 – 2022",
      description:
        "Dynamic online platform for Luxembourg employers and employees to manage complementary pension plans, with robust retirement planning and added security for disability and death scenarios — interactive, secure online management.",
      technologies: [".NET Core", "REST Web API", "Clean Architecture", "React", "Next.js", "TypeScript", "Oracle", "IIS", "Keycloak"],
      links: [],
      image: "/proj-easypension.jpg",
      video: "",
    },
    {
      title: "Cargolux Compass",
      href: "https://www.cargolux.com/",
      dates: "2022 – 2023",
      description:
        "Comprehensive tool for managing air cargo logistics, enhancing route planning and cargo tracking capabilities.",
      technologies: [".NET Core", "REST Web API", "LINQ", "React", "TypeScript", "Material UI", "SQL Server", "Azure Cloud"],
      links: [],
      image: "/proj-cargolux.jpg",
      video: "",
    },
    {
      title: "eTravel — Cargolux",
      href: "https://www.cargolux.com/",
      dates: "2023 – 2024",
      description:
        "Application for Cargolux to facilitate crew management and flight operations, improving efficiency and compliance with aviation regulations.",
      technologies: [".NET Core", "REST Web API", "LINQ", "React", "TypeScript", "SQL Server", "Azure Cloud", "Azure Functions"],
      links: [],
      image: "/proj-cargolux.jpg",
      video: "",
    },
    {
      title: "100comptable",
      href: "https://100comptable.com",
      dates: "2024",
      description:
        "Website for 100comptable, a digital accounting firm in Luxembourg, providing streamlined online services for businesses and self-employed individuals — real-time financial tracking, document management and personalized tax assistance.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      links: [],
      image: "/proj-100comptable.jpg",
      video: "",
    },
    {
      title: "Lexus Boutique",
      href: "https://www.lexusboutique-store.eu/",
      dates: "2017 – 2018",
      description:
        "E-commerce platform for Lexus Boutique, facilitating online sales and showcasing luxury Lexus merchandise.",
      technologies: ["ASP.NET MVC", "C#", "jQuery", "SQL Server", "IIS", "Windows Server", "Responsive Design"],
      links: [],
      image: "/proj-lexus.jpg",
      video: "",
    },
    {
      title: "CED B2B Platform",
      href: "https://www.chronodiffusion.be/",
      dates: "2018",
      description:
        "B2B e-commerce platform for Chrono Euro Diffusion, enhancing online trade for luxury watches and jewelry.",
      technologies: ["ASP.NET MVC", "C#", "jQuery", "Bootstrap", "SQL Server", "IIS", "Responsive Design"],
      links: [],
      image: "/proj-ced.jpg",
      video: "",
    },
    {
      title: "Modullo ShareCenter",
      href: "https://modullo.net/produit-erp/sharecenter/",
      dates: "2018 – 2019",
      description:
        "Centralized, secure platform for managing sensitive information for clients, suppliers and employees, streamlining access and improving operational security.",
      technologies: [".NET Framework", "ASP.NET MVC", "DevExpress", "jQuery", "C#", "SQL Server", "IIS"],
      links: [],
      image: "/proj-modullo-sharecenter.jpg",
      video: "",
    },
    {
      title: "Employee Portal — Field & Concept",
      href: "https://www.field-concept.com/",
      dates: "2018 – 2019",
      description:
        "Employee portal to manage HR tasks such as vacation requests, expense notes, tasks and timesheet entries, improving workflow efficiency.",
      technologies: [".NET Framework", "ASP.NET MVC", "DevExpress", "jQuery", "C#", "SQL Server", "IIS"],
      links: [],
      image: "/proj-field-concept.jpg",
      video: "",
    },
    {
      title: "DOM Hoberg",
      href: "https://www.dom-security.com/be/en",
      dates: "2013 – 2015",
      description:
        "Key daily-use program for Hoberg to manage their cylinder security products, streamlining operations, improving data handling and boosting overall business efficiency.",
      technologies: ["WinForms", "C#", "ASP.NET MVC", "DevExpress", "SQL Server", "IIS"],
      links: [],
      image: "/proj-dom-security.jpg",
      video: "",
    },
    {
      title: "Modullo ERP",
      href: "https://modullo.net/produit-erp/gestion-commerciale/",
      dates: "2012 – 2016",
      description:
        "ERP Commercial Management module supporting SMEs in their operational tasks — streamlining business processes across commercial management, CRM and HR.",
      technologies: [".NET Framework", "WinForms", "DevExpress", "C#", "SQL Server"],
      links: [],
      image: "/proj-modullo-erp.jpg",
      video: "",
    },
  ],

  hackathons: [],
};
