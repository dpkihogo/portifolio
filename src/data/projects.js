export const projects = [
  {
    id: 1,
    title: "AI Poultry Farm Management System",
    description:
      "An intelligent poultry farm management platform designed to help farmers manage chicken records, batches, vaccination schedules, breeding information, incubation data, and other farm operations. The system includes AI-assisted functionality to help users make better poultry management decisions.",
    detailedDescription:
      "This comprehensive poultry farm management system addresses the challenges faced by small and medium-scale poultry farmers in managing complex farm operations. The platform centralizes all farm data including flock records, batch tracking, vaccination schedules, breeding logs, and incubation monitoring. The AI component analyzes historical data and current conditions to provide actionable insights for optimizing productivity, reducing mortality rates, and improving overall farm profitability.",
    problem:
      "Poultry farmers struggle with fragmented record-keeping, missed vaccination schedules, and lack of data-driven insights for decision-making, leading to reduced productivity and increased losses.",
    features: [
      "Comprehensive flock and batch management",
      "Vaccination schedule tracking with reminders",
      "Breeding and incubation data logging",
      "AI-powered decision support and recommendations",
      "Real-time farm analytics dashboard",
      "Multi-user access for farm teams",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "AI"],
    category: "ai",
    github: "https://github.com/davidkihogo/poultry-farm-management",
    liveDemo: null,
    image: "/src/assets/farma_management_system.jpg",
  },
  {
    id: 2,
    title: "Driver Drowsiness Detection System",
    description:
      "A computer vision-based system designed to detect signs of driver fatigue and drowsiness and provide an alert to improve road safety.",
    detailedDescription:
      "This safety-critical system uses computer vision and machine learning to monitor driver alertness in real-time. By analyzing facial features, eye closure duration, and head pose, the system can detect early signs of drowsiness and trigger timely alerts. The solution aims to reduce accidents caused by driver fatigue, particularly in commercial transportation and long-haul driving scenarios.",
    problem:
      "Driver fatigue is a leading cause of road accidents worldwide. Existing solutions are often expensive, intrusive, or lack real-time detection accuracy.",
    features: [
      "Real-time facial feature analysis",
      "Eye closure and blink rate monitoring",
      "Head pose estimation for distraction detection",
      "Audio and visual alert system",
      "Drowsiness event logging and reporting",
      "Lightweight model optimized for edge devices",
    ],
    technologies: ["Python", "Computer Vision", "AI"],
    category: "ai",
    github:
      "https://github.com/Mrdavidkihogo/driver-drowsiness-detection-and-alert-system",
    liveDemo: null,
    image: null,
  },
  {
    id: 6,
    title: "WiFi Billing System",
    description:
      "A system concept for managing WiFi users, subscriptions, bandwidth, billing, and network usage.",
    detailedDescription:
      "A comprehensive WiFi billing and management system designed for internet service providers, cafes, and institutions offering WiFi services. The system handles user authentication, subscription plans, bandwidth allocation, usage monitoring, automated billing, and network administration tools.",
    problem:
      "Small to medium WiFi providers lack affordable, feature-rich billing systems to manage subscribers, enforce bandwidth limits, and automate billing processes.",
    features: [
      "User authentication and session management",
      "Subscription plan management",
      "Bandwidth allocation and throttling",
      "Usage monitoring and reporting",
      "Automated billing and payment tracking",
      "Admin dashboard for network management",
    ],
    technologies: ["HTML", "CSS", "Python", "MySQL"],
    category: "systems",
    github: "https://github.com/davidkihogo/wifi-billing-system",
    liveDemo: null,
    image: null,
  },
];

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI" },
  { id: "mobile", label: "Mobile" },
  { id: "systems", label: "Systems" },
];
