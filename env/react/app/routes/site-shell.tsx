import React, { useState, useContext, useEffect, useMemo } from 'react';
import {
    Outlet,
    useLoaderData,
    useNavigation,
    useRouteLoaderData,
} from 'react-router';
import type { Route } from './+types/site-shell';
import { getHomeData } from '~/shared/home-data';

const DISPLAY_FORK_LINK = true;

export async function loader({ params, request }: Route.LoaderArgs) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const route = params['*'] === undefined ? '/splash/' : `/${params['*']}`;

    return {
        homeData: await getHomeData(route, request, pathname),
    };
}

export default function SiteShell() {
    const data = useLoaderData<typeof loader>();
    const { configData: config } = useRouteLoaderData('root');

    const { homeData } = data;
    const template = homeData.sectionData?.content?.template as string;

    const navigation = useNavigation();
    const bodyId = template;

    return (
        <>
            <Outlet />
        </>
    );
}