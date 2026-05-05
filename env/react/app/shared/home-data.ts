import { fetchConfig, fetchSection, fetchMenu } from '~/misc/api';
import type { Section, ConfigObject, MenuData } from '~/types/cms';

export async function getConfigData(): Promise<ConfigObject> {
    return await fetchConfig();
}


// app/shared/home-data.ts
export async function getHomeData(route: string, request: Request, pathname: string): Promise<
    { sectionData: Section, menuData: MenuData, env: any}
> {
    const version = process.env.APP_VERSION ?? '';

    let sectionData = {} as Section;
    let menuData = {} as MenuData;

    try {
        const [data, menu] = await Promise.all([
            fetchSection(route),
            fetchMenu()
        ]);

        sectionData = {
            ...data,
        };

        menuData = { ...menu };


    } catch (err: any) {

        if (err instanceof Response) {
            throw err; // ✅ don’t clobber the detailed error
        }

        const error =
            err?.status === 404
                ? {
                    status: 404,
                    statusText: 'Not Found',
                }
                : {
                    status: 500,
                    statusText: 'Unknown Error',
                };

        //console.log(err);
        throw new Response(null, error);
    }

    return {
        sectionData,
        menuData,
        env: {
            VERSION: version,
            SITE_KEY: import.meta.env.VITE_SITE_KEY || process.env.SITE_KEY,
        },
    };
}