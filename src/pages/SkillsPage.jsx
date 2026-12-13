import { useRef, useState } from 'react';
import { Brain, Cloud, Building2, Settings, Database, Globe } from 'lucide-react';
import { Page, PageHeader, aboutTabs } from '../components/layout/PageParts';
import { profile } from '../data/site';

const skillsList = [
  {
    title: "AI Innovation",
    description: "Integrating AI into enterprise systems to improve processes, generate solutions, and modernize legacy platforms.",
    icon: Brain,
    detailedDescription: "I've been at the forefront of AI integration in enterprise systems, implementing machine learning models, RAG pipelines, and intelligent automation solutions that transform business processes and deliver measurable results.",
    experience: "5+ years of AI/ML implementation experience",
    technologies: [
      "Azure AI Services (OpenAI, Cognitive Services, Semantic Kernel)",
      "AWS AI Services (Bedrock, SageMaker, Data Transformation service)",
      "LLM Orchestration & Agentic AI Workflows",
      "Vector Databases (Pinecone, Azure Cognitive Search)",
      "RAG (Retrieval-Augmented Generation) Pipelines",
      "Document Intelligence & Data Extraction (invoices, manifests, forms)",
      "AI-Powered Code Generation",
      "Prompt Engineering & Natural Language Processing"
    ],
    achievements: [
      "Implemented AI-powered reporting system reducing cycle time by 97%",
      "Built intelligent document processing with 95% accuracy",
      "Designed agentic AI workflows for enterprise automation"
    ]
  },
  {
    title: "Cloud Architecture",
    description: "Deep expertise in Microsoft Azure and AWS, specializing in cloud-native solutions and microservices architecture.",
    icon: Cloud,
    detailedDescription: "I've architected and implemented cloud-native solutions for enterprise clients, focusing on scalability, security, and cost optimization. My experience spans from initial cloud migration strategies to complex multi-cloud architectures.",
    experience: "8+ years of hands-on cloud architecture experience",
    technologies: [
      "Microsoft Azure (App Services, Functions, AKS, Cosmos DB)",
      "AWS (EC2, Lambda, RDS, S3)",
      "Docker & Kubernetes",
      "Terraform & ARM Templates",
      "Azure DevOps & GitHub Actions",
      "Microservices Architecture",
      "Serverless Computing",
      "Cloud Security & Compliance"
    ],
    achievements: [
      "Led cloud migration for 50+ applications",
      "Reduced infrastructure costs by 40%",
      "Implemented zero-downtime deployment strategies"
    ]
  },
  {
    title: "Software Architecture",
    description: "16+ years architecting enterprise solutions, specializing in microservices and domain-driven design.",
    icon: Building2,
    detailedDescription: "I've designed and implemented enterprise-scale software solutions that handle millions of transactions, focusing on maintainability, scalability, and business alignment through clean architecture principles.",
    experience: "16+ years of enterprise architecture experience",
    technologies: [
      ".NET Framework & .NET Core",
      "C#, JavaScript, TypeScript",
      "Microservices Architecture",
      "Domain-Driven Design (DDD)",
      "Clean Architecture",
      "Event-Driven Architecture",
      "CQRS Pattern",
      "SOLID Principles"
    ],
    achievements: [
      "Architected systems processing 10M+ daily transactions",
      "Led 20+ enterprise application redesigns",
      "Established architectural standards used by 100+ developers"
    ]
  },
  {
    title: "Development Process",
    description: "Expert in TDD, CI/CD practices, and Git version control.",
    icon: Settings,
    detailedDescription: "I've established and optimized development processes that improve code quality, reduce time-to-market, and create sustainable development practices for growing engineering teams.",
    experience: "15+ years of process improvement experience",
    technologies: [
      "Test-Driven Development (TDD)",
      "CI/CD Pipelines",
      "Git & GitHub",
      "Azure DevOps",
      "Agile & Scrum Methodologies",
      "Code Review Processes",
      "Static Code Analysis",
      "Performance Testing"
    ],
    achievements: [
      "Reduced deployment time from days to minutes",
      "Improved code coverage from 40% to 90%+",
      "Established CI/CD practices for 15+ development teams"
    ]
  },
  {
    title: "Enterprise Data",
    description: "20+ years experience with SQL Server, Neo4j, and Elasticsearch platforms.",
    icon: Database,
    detailedDescription: "I've designed and optimized data architectures for enterprise systems, ensuring data integrity, performance, and scalability while implementing modern data patterns and storage solutions.",
    experience: "20+ years of data architecture experience",
    technologies: [
      "SQL Server & Azure SQL",
      "Neo4j Graph Database",
      "Elasticsearch & Kibana",
      "Redis & Azure Cache",
      "Data Modeling & Design",
      "ETL/ELT Processes",
      "Data Warehousing",
      "Performance Tuning"
    ],
    achievements: [
      "Optimized database queries improving performance by 300%",
      "Designed data models for 100+ enterprise applications",
      "Implemented data migration strategies for 1M+ records"
    ]
  },
  {
    title: "Web Technologies",
    description: "Extensive experience with ASP.NET Core, REST APIs, and modern frontend frameworks.",
    icon: Globe,
    detailedDescription: "I've built modern web applications and APIs that serve millions of users, focusing on performance, security, and user experience while maintaining enterprise-grade reliability and scalability.",
    experience: "18+ years of web development experience",
    technologies: [
      "ASP.NET Core & Web API",
      "REST & GraphQL APIs",
      "React & Angular",
      "TypeScript & JavaScript",
      "SignalR & WebSockets",
      "OAuth & JWT Authentication",
      "API Gateway & Load Balancing",
      "Performance Optimization"
    ],
    achievements: [
      "Built APIs serving 5M+ daily requests",
      "Implemented real-time features for 10K+ concurrent users",
      "Reduced API response time by 60%"
    ]
  }
];

const SkillsPage = () => {
  const [selected, setSelected] = useState(0);
  const detailRef = useRef(null);
  const skill = skillsList[selected];
  const Icon = skill.icon;

  const choose = (index) => {
    setSelected(index);
    // On small screens the detail sits below the list, so bring it into view.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Page>
      <PageHeader
        tabs={aboutTabs(profile.resume)}
        title="Core competencies"
        intro="Six areas I have built a career on. Choose one to see the technologies behind it and the results it has produced."
      />

      <div className="grid gap-10 border-t border-ink pt-10 lg:grid-cols-12">
        <div className="lg:col-span-5" role="tablist" aria-label="Competencies" aria-orientation="vertical">
          {skillsList.map((item, index) => {
            const ItemIcon = item.icon;
            const active = index === selected;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                id={`skill-tab-${index}`}
                aria-selected={active}
                aria-controls="skill-panel"
                onClick={() => choose(index)}
                className={`group flex w-full items-start gap-4 border-t border-rule px-4 py-5 text-left transition-colors duration-150 first:border-t-0 ${
                  active ? 'rounded-2xl border-transparent bg-ink text-paper' : 'hover:bg-paper-raised'
                }`}
              >
                <ItemIcon
                  className={`mt-1 h-5 w-5 shrink-0 ${active ? 'text-ledger-soft' : 'text-ledger'}`}
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[1.2rem] font-medium tracking-tight">{item.title}</span>
                  <span className={`mt-1 block font-serif text-[1rem] leading-snug ${active ? 'text-paper/75' : 'text-slate'}`}>
                    {item.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          ref={detailRef}
          id="skill-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${selected}`}
          className="scroll-mt-24 lg:col-span-7"
        >
          <div key={skill.title} className="menu-in rounded-3xl border border-rule bg-paper-raised p-7 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ledger-soft text-ledger">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[1.9rem] font-semibold leading-tight tracking-[-0.025em] text-ink">{skill.title}</h2>
                <p className="text-ledger">{skill.experience}</p>
              </div>
            </div>

            <p className="prose-body mt-7">{skill.detailedDescription}</p>

            <h3 className="mt-10 text-lg font-medium text-ink">Technologies and skills</h3>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {skill.technologies.map((tech) => (
                <li key={tech} className="border-t border-rule py-2.5 text-[0.98rem] text-ink/90">
                  {tech}
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-lg font-medium text-ink">Key achievements</h3>
            <ul className="mt-3 space-y-3">
              {skill.achievements.map((achievement) => (
                <li key={achievement} className="flex gap-4 font-serif text-[1.1rem] leading-relaxed text-ink">
                  <span aria-hidden="true" className="mt-[0.8em] h-[2px] w-4 shrink-0 bg-ledger" />
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Page>
  );
};

export default SkillsPage;
