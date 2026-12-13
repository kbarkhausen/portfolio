import { Download, Mail, Github, Linkedin, Twitter } from 'lucide-react';
import { Page, Split, PointList, aboutTabs } from '../components/layout/PageParts';
import { certifications } from '../components/CertificationIcons';
import { profile } from '../data/site';

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Twitter: Twitter };

// Label/value rows, ruled like a ledger.
const FactRow = ({ label, children }) => (
  <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-rule py-3.5 first:border-t-0">
    <dt className="font-serif italic text-slate">{label}</dt>
    <dd className="text-ink">{children}</dd>
  </div>
);

const Hero = () => (
  <section className="grid gap-12 pb-20 pt-10 sm:pt-16 lg:grid-cols-12 lg:gap-10">
    <div className="min-w-0 lg:col-span-7 xl:col-span-8">
      {aboutTabs(profile.resume)}

      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        <img
          src={profile.photo}
          alt={profile.name}
          className="hero-portrait aspect-square w-28 shrink-0 rounded-full object-cover shadow-[0_24px_40px_-24px_rgba(15,30,51,0.6)] ring-1 ring-ink/10 [object-position:50%_25%] sm:w-[clamp(8rem,13vw,11rem)]"
        />
        <h1 className="text-[clamp(2.75rem,6vw,5.75rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-ink">
          Klaus
          <br />
          Barkhausen
        </h1>
      </div>

      <p className="mt-8 text-[1.35rem] font-medium tracking-tight text-ink">{profile.positioning}</p>
      <p className="mt-3 max-w-xl font-serif text-[1.45rem] leading-[1.45] text-slate">{profile.statement}</p>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <Download className="h-4 w-4" aria-hidden="true" />
          Download resume
        </a>
        <a href={`mailto:${profile.email}`} className="btn-secondary">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email me
        </a>
        <ul className="ml-1 flex items-center gap-1">
          {profile.socials.map((s) => {
            const Icon = socialIcons[s.label];
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full text-slate transition-colors hover:bg-white hover:text-ink"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>

    <aside className="max-w-xl self-end lg:col-span-5 lg:max-w-none xl:col-span-4" aria-label="At a glance">
      <dl className="rounded-3xl border border-rule bg-paper-raised px-6 py-3 shadow-[0_24px_48px_-32px_rgba(15,30,51,0.4)]">
        <FactRow label="Now">
          <span className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-amber" />
            <span>
              {profile.currentRole}
              <span className="block text-slate">{profile.currentCompany}</span>
            </span>
          </span>
        </FactRow>
        <FactRow label="Based in">{profile.location}</FactRow>
        <FactRow label="Languages">{profile.languages}</FactRow>
        <FactRow label="Contact">
          <a href={`mailto:${profile.email}`} className="link-underline block">
            {profile.email}
          </a>
          <a href={profile.phoneHref} className="link-underline tabular block">
            {profile.phone}
          </a>
        </FactRow>
        <FactRow label="Certified">
          <ul className="space-y-2.5">
            {certifications.map(({ provider, title, Icon }) => (
              <li key={provider} className="flex items-center gap-3" title={title}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-rule bg-white">
                  <Icon />
                </span>
                <span className="leading-snug">
                  {title}
                  {title === 'AI Fundamentals' && <span className="text-slate">, {provider}</span>}
                </span>
              </li>
            ))}
          </ul>
        </FactRow>
      </dl>
    </aside>
  </section>
);

const AboutPage = () => (
  <Page>
    <Hero />

    <section className="grid gap-8 border-t border-ink py-16 lg:grid-cols-12 lg:gap-10">
      <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink lg:col-span-7">
        Modernizing enterprise software architecture with AI, cloud, and scalable innovation
      </h2>
      <div className="space-y-6 lg:col-span-5 lg:pt-2">
        <p className="font-serif text-[1.35rem] leading-[1.5] text-ink">
          I integrate AI into enterprise systems to improve processes, generate solutions, and revitalize legacy
          platforms, and I prove it with measurable outcomes.
        </p>
      </div>
    </section>

    <Split title="Background">
      <p className="prose-body">
        With 25+ years in enterprise software architecture, I now specialize in designing AI-powered, cloud-native
        solutions that transform how organizations work. I've delivered business-critical platforms for global leaders
        like Cartier, Aflac, and McAfee, modernizing legacy systems into intelligent platforms, including reducing a
        30-day reporting cycle to 1 day for a luxury brand now used worldwide.
      </p>
    </Split>

    <Split title="AI and automation expertise">
      <p className="prose-body">
        I bring technical depth across the Microsoft stack (C#, .NET, SQL Server, Azure), with a growing portfolio of
        work in AI integration:
      </p>
      <PointList
        items={[
          'Embedding machine learning models into transactional systems',
          'Leveraging Azure AI Services, Semantic Kernel, and vector databases like Pinecone',
          'Architecting secure, scalable APIs and RAG pipelines',
          'Designing modular systems that support agentic AI workflows and legacy co-existence',
        ]}
      />
    </Split>

    <Split title="My role as a technology leader">
      <p className="prose-body">I serve as a technical leader driving:</p>
      <PointList
        items={[
          'AI-enablement of existing enterprise platforms',
          '.NET modernization for scalable, secure cloud deployments',
          'Continuous improvement in DevOps, CI/CD, and software quality',
          'Mentorship and best-practice enforcement across globally distributed teams',
        ]}
      />
    </Split>

    <Split title="Value proposition">
      <p className="prose-body">
        I thrive at the intersection of strategy and execution: architecting for scalability, innovating with AI, and
        aligning software platforms with business growth. Whether as a hands-on architect, strategic consultant, or AI
        integration lead, I bring clarity, innovation, and measurable results to every project.
      </p>
    </Split>

    <section className="mt-6 rounded-[2rem] bg-ledger px-7 py-12 text-paper sm:px-12 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-serif text-[1.3rem] leading-[1.55] text-paper/85">
            Fluent in English and Spanish, I'm passionate about empowering organizations to adopt AI responsibly and at
            scale, transforming not just their technology, but their trajectory.
          </p>
          <p className="mt-6 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">
            Ready to bring transformative technical leadership to any project.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <a href={`mailto:${profile.email}`} className="btn bg-paper text-ink hover:bg-white">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email me
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn border border-paper/40 text-paper hover:border-paper"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>
        </div>
      </div>
    </section>
  </Page>
);

export default AboutPage;
