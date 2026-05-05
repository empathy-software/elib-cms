import { useRouteLoaderData } from 'react-router';
import type { Route } from '../routes/+types/site-shell';

export function useHomeData() {
    const data =
        useRouteLoaderData<Route.ComponentProps['loaderData']>('routes/site-shell');

    return data?.homeData;
}
