import { Dialog, DialogPanel } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { NavLink } from 'react-router';
import type { MenuItem } from '../types/cms';
import { slugify, getHrefFromLabel} from '~/shared/sections';

type MobileNavDrawerProps = {
  items: MenuItem[];
  open: boolean;
  onClose: () => void;
};


export default function MobileNavDrawer({
  items,
  open,
  onClose,
}: MobileNavDrawerProps) {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50 lg:hidden">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 flex justify-end">
          <DialogPanel
            className="
              flex h-full w-full max-w-sm transform flex-col
              bg-[#060b24] text-white shadow-2xl ring-1 ring-white/10
              transition duration-300 ease-out
            "
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="text-sm font-semibold tracking-[0.2em] text-white/60 uppercase">
                Navigation
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl p-2 text-white/70 transition hover:bg-white/5 hover:text-white"
                aria-label="Close navigation"
              >
                <XMarkIcon className="size-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1"
              >
                {items.map((item) => {
                  const href = getHrefFromLabel(item.label);

                  return (
                    <NavLink
                      key={item.id}
                      to={href}
                      end={href === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        [
                          'block rounded-2xl px-4 py-3 transition-colors duration-200',
                          isActive
                            ? 'bg-white/10 text-white'
                            : 'text-white/70 hover:bg-white/5 hover:text-white',
                        ].join(' ')
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="text-base font-semibold tracking-tight">
                            {item.label}
                          </div>

                          {item.blurb ? (
                            <p
                              className={[
                                'mt-1 text-sm leading-6',
                                isActive ? 'text-white/65' : 'text-white/45',
                              ].join(' ')}
                            >
                              {item.blurb}
                            </p>
                          ) : null}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-white/10 px-5 py-4">
              <p className="text-sm leading-6 text-white/45">
                Senior web development consultancy since 2008.
              </p>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
