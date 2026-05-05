import { useState } from 'react';
import { Bars3Icon } from '@heroicons/react/24/outline';
import MobileNavDrawer from './mobile-nav-drawer';
import type { MenuItem } from '../types/cms';

type MobileNavToggleProps = {
  items: MenuItem[];
};

export default function MobileNavToggle({ items }: MobileNavToggleProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="cursor-pointer rounded-xl p-2 text-white/70 transition hover:bg-white/5 hover:text-white lg:hidden"
        aria-label="Open navigation"
      >
        <Bars3Icon className="size-6" />
      </button>

      <MobileNavDrawer
        items={items}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
