import { Page, PageHeader, aboutTabs } from '../components/layout/PageParts';
import { profile } from '../data/site';

// Newest first. `summary` shows as a highlighted lead; `points` as a list. Set current: true on the present role.
const roles = [
  {
    title: 'AI Senior Manager',
    company: 'EisnerAmper',
    period: 'Dec 2026 – Present',
    current: true,
    summary:
      'EisnerAmper is a leading global accounting, tax, and business advisory firm, ranked as the 13th-largest accounting firm in the United States, with over $1.2 billion in annual revenue, more than 5,000 professionals, and an international presence spanning nine countries.',
    body: 'My role focuses on architecting enterprise AI solutions and designing strategic AI initiatives that drive business transformation, operational efficiency, intelligent automation, and innovation across the organization.',
  },
  {
    title: 'Independent Consultant',
    period: 'Feb 2026 – Nov 2026',
    location: 'Miami, Florida',
    summary:
      'Independent consulting practice delivering AI-powered enterprise solutions, software architecture, and digital transformation for organizations.',
    points: [
      'Designed and implemented AI solutions including document intelligence, data extraction, and agentic workflows that automate complex business processes',
      'Architected cloud-native solutions on Azure and AWS, modernizing legacy systems into scalable, intelligent platforms',
      'Collaborated directly with C-level executives to translate business objectives into actionable technical strategies',
      'Delivered measurable results: 97% reduction in reporting cycles, 300% performance improvements, 40% cost reductions',
    ],
  },
  {
    title: 'Senior Software Architect',
    company: 'Ellucian (formerly Anthology)',
    period: 'Apr 2014 – Feb 2026',
    location: 'Remote',
    summary:
      'Led AI-driven initiatives transforming development workflows, data operations, and operational monitoring across enterprise education technology platforms.',
    points: [
      'Spearheaded data transformation projects leveraging AI to analyze complex data patterns, generate intelligent migration strategies, and automate manual processes',
      'Improved velocity using AI-powered code generation tools, accelerating project delivery while maintaining high code quality standards',
      'Generated automated code tests using AI, enabling comprehensive test coverage with reduced manual effort',
      'Established Test Driven Development (TDD) and loosely coupled architecture standards across development teams',
      'Led architectural guidance for major C# solution enhancements, driving modernization initiatives',
      'Transformed development practices through cloud-based solution implementation and modern DevOps workflows',
    ],
  },
  {
    title: 'Senior Solution Architect & Team Lead',
    company: 'Avisena',
    period: 'Apr 2013 – Apr 2014',
    location: 'Miami, Florida',
    points: [
      'Delivered 300% improvement in system response time by modernizing legacy solution to .NET MVC4 and re-architecting data access layer',
      'Established Test Driven Development (TDD) practices across the development team, mentoring all developers and elevating code quality standards',
      'Transformed software architecture through SOA implementation, resulting in enhanced speed, capability, and system reliability',
      'Led end-to-end software development initiatives, driving modernization efforts that significantly improved operational performance',
    ],
  },
  {
    title: 'Regional I.T. Manager / Sr. Programmer',
    company: 'Richemont Latin America & Caribbean LLC',
    period: 'May 2004 – Mar 2006',
    location: 'Miami, Florida',
    summary: 'Richemont is the parent company for Cartier, one of the most recognized luxury brands in the world.',
    points: [
      'Delivered 40% increase in department productivity while reducing IT budget by 30% through lean practices and cross-functional team leadership',
      'Owned end-to-end IT operations strategy, budgets, and delivery for Latin America & Caribbean region, driving infrastructure and software initiatives',
      'Served as player-coach (PM + senior engineer), directing cross-functional IT team and establishing operational excellence standards',
    ],
  },
  {
    title: 'Sr. Programmer / Project Manager',
    company: 'DigitalEra Group LLC',
    period: 'Sept 2000 – May 2004',
    location: 'Miami, Florida',
    points: [
      'Architected and delivered enterprise B2B solution for Cartier Latin America, automating retail operations across the entire region',
      'Led full software development lifecycle from requirements gathering and specification writing to UI design, data modeling, and implementation',
      'Optimized project costs through strategic offshore team management while maintaining quality through rigorous code reviews and QA processes',
    ],
  },
  {
    title: 'Sr. Programmer / Project Manager',
    company: 'Trapezoid Inc.',
    period: 'Jan 2000 – Sept 2000',
    location: 'Miami, Florida',
    points: [
      'Led architecture and development of software solutions for diverse client portfolio, from startups to mid-to-large enterprises, delivering operational improvements',
      'Directed all software projects and development teams (including offshore), establishing technical standards and driving successful project delivery',
    ],
  },
  {
    title: 'Sr. Programmer / Oracle DBA',
    company: 'CHS Electronics Inc.',
    period: 'Sept 1998 – Dec 1999',
    location: 'Miami, Florida',
    points: [
      'Delivered 60% reduction in customer service operational costs through development of self-service web-portal for 4,000+ customer base',
      'Architected and developed Internet E-Commerce solution as senior team member, enabling scalable self-service capabilities that transformed customer service operations',
    ],
  },
];

const Role = ({ role }) => (
  <li className="grid gap-5 border-t border-rule py-12 lg:grid-cols-12 lg:gap-10">
    <div className="lg:col-span-3">
      <p className="tabular text-[1.05rem] font-medium text-ink">{role.period}</p>
      {role.location && <p className="mt-1 text-slate">{role.location}</p>}
      {role.current && (
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber/10 px-3 py-1 text-sm text-[#8a5d0f]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber" />
          Current role
        </p>
      )}
    </div>

    <div className="lg:col-span-9">
      <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em] text-ink">
        {role.title}
      </h2>
      {role.company && <p className="mt-1 text-[1.15rem] text-ledger">{role.company}</p>}

      {role.summary && (
        <p className="mt-6 max-w-[68ch] border-l-2 border-ledger pl-5 font-serif text-[1.2rem] leading-[1.6] text-ink">
          {role.summary}
        </p>
      )}
      {role.body && <p className="prose-body mt-6">{role.body}</p>}

      {role.points && (
        <ul className="mt-6 max-w-[72ch] space-y-3">
          {role.points.map((point) => (
            <li key={point} className="flex gap-4 font-serif text-[1.08rem] leading-relaxed text-ink/90">
              <span aria-hidden="true" className="mt-[0.8em] h-[2px] w-4 shrink-0 bg-ledger" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  </li>
);

const ExperiencePage = () => (
  <Page>
    <PageHeader
      tabs={aboutTabs(profile.resume)}
      title="Professional experience"
      intro="From building e-commerce platforms in 1998 to leading enterprise AI strategy today."
    />
    <ol className="border-b border-rule">
      {roles.map((role) => (
        <Role key={`${role.title}-${role.period}`} role={role} />
      ))}
    </ol>
  </Page>
);

export default ExperiencePage;
