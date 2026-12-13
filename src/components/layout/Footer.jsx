import { Link } from 'react-router-dom';
import { navigation } from './navigation';
import { profile } from '../../data/site';

const FooterLink = ({ item }) =>
  item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className="link-underline text-paper/80 hover:text-paper">
      {item.label}
    </a>
  ) : (
    <Link to={item.to} className="link-underline text-paper/80 hover:text-paper">
      {item.label}
    </Link>
  );

const Footer = () => {
  const groups = navigation.filter((item) => item.children);
  const singles = navigation.filter((item) => !item.children);

  return (
    <footer className="mt-28 bg-ink text-paper">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-2xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-3 max-w-sm font-serif text-lg text-paper/70">{profile.tagline}</p>
          <div className="mt-6 space-y-1 text-paper/80">
            <p>
              <a href={`mailto:${profile.email}`} className="link-underline hover:text-paper">
                {profile.email}
              </a>
            </p>
            <p>
              <a href={profile.phoneHref} className="link-underline hover:text-paper">
                {profile.phone}
              </a>
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="text-sm text-paper/50">{group.label}</p>
              <ul className="mt-3 space-y-2">
                {group.children.map((child) => (
                  <li key={child.label}>
                    <FooterLink item={child} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-sm text-paper/50">More</p>
            <ul className="mt-3 space-y-2">
              {singles.map((item) => (
                <li key={item.label}>
                  <FooterLink item={item} />
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-page flex-col gap-3 px-5 py-6 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <ul className="flex gap-5">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-paper">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
