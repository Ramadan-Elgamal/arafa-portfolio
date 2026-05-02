export type SocialLink = {
  label: string;
  value: string;
  url: string;
};

export type PortfolioProject = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
};

export type ServiceItem = {
  name: string;
  description: string;
};

export type ProcessStep = {
  step: number;
  name: string;
  description: string;
};

export type EngineerProfile = {
  basicInfo: {
    name: string;
    title: string;
    email: string;
    phone: string;
    phoneDial: string;
    location: string;
    socialLinks: SocialLink[];
  };
  about: {
    shortBio: string;
    philosophy: string;
    philosophySummary: string;
    educationAndCredentials: string[];
    softwareToolkit: {
      draftingAndModeling: string[];
      renderingAndVisualization: string[];
      postProduction: string[];
    };
  };
  portfolioProjects: PortfolioProject[];
  services: {
    overview: ServiceItem[];
    process: ProcessStep[];
  };
  uiMapping: {
    contactCtas: {
      primary: string;
      secondary: string;
    };
    portfolioFilters: string[];
    highlightedPages: string[];
  };
};

export const engineerProfile: EngineerProfile = {
  basicInfo: {
    name: "Abdallah Arafa",
    title: "Architectural Engineer",
    email: "contact@abdallaharafa.com",
    phone: "+20 100 667 3677",
    phoneDial: "+201006673677",
    location: "Cairo, Egypt",
    socialLinks: [
      {
        label: "LinkedIn",
        value: "linkedin.com/in/abdallah-arafa-arch",
        url: "https://linkedin.com/in/abdallah-arafa-arch",
      },
      {
        label: "Behance",
        value: "behance.net/abdallaharafa",
        url: "https://behance.net/abdallaharafa",
      },
      {
        label: "Instagram",
        value: "@arafa_architecture",
        url: "https://instagram.com/arafa_architecture",
      },
      {
        label: "ArchDaily",
        value: "archdaily.com/author/abdallah-arafa",
        url: "https://archdaily.com/author/abdallah-arafa",
      },
    ],
  },
  about: {
    shortBio:
      "Abdallah Arafa is an Egyptian architectural engineer who specializes in blending contemporary design principles with vernacular aesthetics. With over a decade of experience across residential, commercial, and urban design sectors, he focuses on creating spaces that are both visually striking and deeply functional. His work explores the intersection of light, material, and spatial flow, ensuring every structure responds thoughtfully to its surrounding environment.",
    philosophy:
      "Architecture should be a localized response to a universal need.",
    philosophySummary:
      "His core approach relies on environmental sustainability, utilizing natural light, passive cooling techniques, and locally sourced materials to create buildings that belong exactly where they are built.",
    educationAndCredentials: [
      "B.Sc. in Architectural Engineering, Cairo University",
      "LEED Green Associate, U.S. Green Building Council",
      "Licensed Syndicate Engineer, Egyptian Syndicate of Engineers",
    ],
    softwareToolkit: {
      draftingAndModeling: [
        "AutoCAD",
        "Autodesk Revit (BIM)",
        "SketchUp",
        "Rhino",
      ],
      renderingAndVisualization: ["Lumion", "V-Ray", "Enscape"],
      postProduction: ["Adobe Photoshop", "Illustrator", "InDesign"],
    },
  },
  portfolioProjects: [
    {
      id: "sahel-courtyard-house",
      name: "The Sahel Courtyard House",
      category: "Residential",
      description:
        "A minimalist summer retreat on the North Coast designed around a central, shaded courtyard to maximize cross-ventilation and natural light while maintaining complete family privacy.",
      image: {
        src: "/assets/images/projects/sahel-courtyard-main.jpg",
        alt: "The Sahel Courtyard House residential courtyard concept",
      },
    },
    {
      id: "cairo-tech-hub-commons",
      name: "Cairo Tech Hub Commons",
      category: "Commercial / Urban Design",
      description:
        "An adaptive reuse project transforming an abandoned warehouse in New Cairo into a dynamic, open-plan collaborative workspace for tech startups, featuring exposed steel beams and green walls.",
      image: {
        src: "/assets/images/projects/cairo-tech-hub.jpg",
        alt: "Cairo Tech Hub Commons collaborative workspace interior",
      },
    },
    {
      id: "red-sea-eco-lodge",
      name: "Red Sea Eco-Lodge",
      category: "Hospitality",
      description:
        "A sustainable boutique resort utilizing rammed earth construction and solar integration, designed to blend seamlessly into the rugged coastal mountains of the Red Sea.",
      image: {
        src: "/assets/images/projects/red-sea-lodge.jpg",
        alt: "Red Sea Eco-Lodge sustainable hospitality design",
      },
    },
  ],
  services: {
    overview: [
      {
        name: "Architectural Design",
        description:
          "From initial concept sketches to final construction documents.",
      },
      {
        name: "BIM Modeling",
        description:
          "Comprehensive 3D modeling using Revit for precise structural and spatial coordination.",
      },
      {
        name: "Interior Architecture",
        description:
          "Spatial planning, material selection, and custom detailing.",
      },
      {
        name: "Landscape & Urban Design",
        description:
          "Integrating the built environment with external landscapes and community spaces.",
      },
    ],
    process: [
      {
        step: 1,
        name: "Discovery & Briefing",
        description:
          "A deep dive into the client's needs, site analysis, zoning laws, and budget constraints.",
      },
      {
        step: 2,
        name: "Conceptual Design",
        description:
          "Establishing the big idea through sketches, massing models, and mood boards.",
      },
      {
        step: 3,
        name: "Design Development",
        description:
          "Refining the concept, integrating structural and MEP engineering, and producing 3D visualizations.",
      },
      {
        step: 4,
        name: "Construction Documentation",
        description:
          "Finalizing the highly detailed blueprints and specifications required for contractors to build the project.",
      },
      {
        step: 5,
        name: "Site Supervision",
        description:
          "Overseeing the construction phase to ensure the physical build perfectly matches the design intent.",
      },
    ],
  },
  uiMapping: {
    contactCtas: {
      primary: "Discuss Project",
      secondary: "Submit Inquiry",
    },
    portfolioFilters: [
      "All",
      "Residential",
      "Commercial",
      "Urban",
      "Hospitality",
    ],
    highlightedPages: ["Home", "Work", "About", "Services", "Contact"],
  },
};

export default engineerProfile;
