export type ServiceDetail = {
  slug: string;
  name: string;
  title: string;
  description: string;
  metaDescription: string;
  scope: string[];
  process: string[];
  outcome: string;
};

export const services: ServiceDetail[] = [
  {
    slug: "web-development",
    name: "Web Development",
    title: "Website development for your business",
    description: "A business website can explain what you offer, help people find the right next step and make it easier to contact you. We shape the pages and features around your business and the content you have.",
    metaDescription: "Learn about BEKs Build website development in Ghana: mobile-friendly business websites, landing pages, enquiry forms, WhatsApp links and basic SEO.",
    scope: ["One-page or multi-page business websites", "Service pages and project galleries", "WhatsApp links, enquiry forms and Google Maps", "Mobile-friendly layout and basic SEO"],
    process: ["Agree on the pages, audience and main action the site should support", "Review the content and page structure before development", "Build and share a preview, then prepare the approved site for launch"],
    outcome: "A website with clear information, practical contact paths and a layout that works on phones and larger screens.",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    title: "Mobile apps shaped around real tasks",
    description: "We plan and build mobile app experiences around what customers or team members need to do, keeping the key screens and actions clear.",
    metaDescription: "Explore mobile app design and development from BEKs Build in Ghana, for customer experiences and internal team tools.",
    scope: ["Customer-facing app experiences", "Internal tools for teams", "Core screens and user journeys", "Connections to agreed business workflows"],
    process: ["Map the users and tasks the app needs to support", "Shape the screens and flow before implementation", "Build and review the agreed features with you"],
    outcome: "A mobile experience focused on the people using it and the tasks they need to complete.",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    title: "UI/UX design that makes tasks clearer",
    description: "Good interface design helps people understand where they are, what they can do and how to complete a task. We plan the structure and visual interface before development.",
    metaDescription: "See BEKs Build UI/UX design services in Ghana, including user flows, interface design and interactive prototypes.",
    scope: ["User flows and page structure", "Interface design for web and mobile", "Interactive prototypes", "Design review before development"],
    process: ["Understand users, content and important tasks", "Organise screens and navigation into a clear flow", "Review a prototype and refine it with your feedback"],
    outcome: "A reviewed interface direction that gives the development work a clear, agreed structure.",
  },
  {
    slug: "cloud-solutions",
    name: "Cloud Solutions",
    title: "Cloud setup and deployment support",
    description: "We help plan and set up the cloud and deployment parts needed to run your digital tools, based on the project’s requirements.",
    metaDescription: "Learn about cloud setup, deployment and system integration support from BEKs Build in Ghana.",
    scope: ["Cloud setup for an agreed project", "Deployment support", "Integration between agreed systems", "A handover covering the setup"],
    process: ["Review the application and hosting requirements", "Agree on the required setup and integrations", "Configure, deploy and review the working environment"],
    outcome: "A project-specific cloud setup and deployment path that is documented for handover.",
  },
  {
    slug: "seo-digital-marketing",
    name: "SEO & Digital Marketing",
    title: "SEO foundations for your digital presence",
    description: "We can help make your website’s purpose and pages clearer to search engines and visitors, and guide you through the basics of your business presence online.",
    metaDescription: "Explore basic SEO and digital presence support from BEKs Build, including page metadata and Google Business setup guidance.",
    scope: ["Basic on-page SEO setup", "Clear page titles and descriptions", "Mobile-friendly page structure", "Google Business setup guidance"],
    process: ["Review the pages and services your site needs to describe", "Set up agreed page metadata and structure", "Share guidance for maintaining your online business information"],
    outcome: "A clearer baseline for your site and business information online. Search placement depends on many factors and is not guaranteed.",
  },
  {
    slug: "maintenance-support",
    name: "Maintenance & Support",
    title: "Ongoing website care and support",
    description: "After launch, a site may need updates, backups and small content changes. Our Care Plan brings those routine tasks and a support contact into one ongoing arrangement.",
    metaDescription: "Learn what BEKs Build website maintenance and Care Plan support can cover: updates, backups, small changes and priority support.",
    scope: ["Website updates and backups", "Small content changes", "Priority support", "Ongoing help after launch"],
    process: ["Review the site and the support you need", "Agree on the care scope and how to request changes", "Handle included updates and support requests"],
    outcome: "A straightforward way to get routine website care and help with small changes after launch.",
  },
  {
    slug: "custom-software",
    name: "Custom Software",
    title: "Custom software for your workflow",
    description: "When off-the-shelf tools do not match the way your organisation works, we can discuss a system built around your processes and users.",
    metaDescription: "Explore custom software from BEKs Build in Ghana, including business systems, POS, and church, school or hotel systems.",
    scope: ["Business systems and point of sale tools", "Church, school or hotel systems", "Workflow-specific features and reporting", "Project scope based on your requirements"],
    process: ["Map users, workflows and information the system must handle", "Agree on the first features and project scope", "Build and review the system in stages"],
    outcome: "A system planned around your organisation’s actual workflows, with the features agreed for the project.",
  },
];

export const getService = (slug: string | undefined) => services.find((service) => service.slug === slug);
