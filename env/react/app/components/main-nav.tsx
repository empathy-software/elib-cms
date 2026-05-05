import { NavLink } from 'react-router';
import type { MenuItem } from '../types/cms';
import { slugify } from '~/shared/sections';



export function getHrefFromLabel(label: string): string {
  const slug = slugify(label);
  return slug === 'splash' ? '/' : `/${slug}`;
}

type MainNavProps = {
  items: MenuItem[];
};

export default function MainNav({ items }: MainNavProps) {
  return (
    <nav
      aria-label="Main navigation"
      className="flex flex-wrap items-center gap-x-2 gap-y-2"
    >
      {items.map((item) => {
        const href = getHrefFromLabel(item.label);

        return (
          <NavLink
            key={item.id}
            to={href}
            end={href === '/'}
            className={({ isActive }) =>
              [
                'rounded-full px-4 py-2 text-sm font-semibold tracking-tight transition-colors duration-200',
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/65 hover:bg-white/5 hover:text-white',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );
}
