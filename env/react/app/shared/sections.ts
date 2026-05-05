

export function slugify(name: string) {
    return name.toLowerCase().replace(/\s/g, '');
}

export function getHrefFromLabel(label: string): string {
    const slug = slugify(label);
    return slug === 'home' ? '/' : `/${slug}`;
}

export function isCmsSectionActive(pathname: string, href: string): boolean {
    if (href === '/') {
        return pathname === '/';
    }

    return pathname === href || pathname.startsWith(`${href}/`);
}