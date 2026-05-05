import {
    Outlet
} from 'react-router';
import type { Route } from './+types/site-shell';
import { getHomeData } from '~/shared/home-data';


export async function loader({ params }: Route.LoaderArgs) {
    const route = params['*'] === undefined ? '/splash/' : `/${params['*']}`;
    return {
        homeData: await getHomeData(route),
    };
}

export default function SiteShell() {
    return (
        <>
            <Outlet />
        </>
    );
}
