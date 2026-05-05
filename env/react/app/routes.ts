import {
    type RouteConfig,
    route,
    index,
    layout,
} from '@react-router/dev/routes';

export default [
    layout('routes/site-shell.tsx', [
        index('routes/home.tsx'),

        route(
            '.well-known/appspecific/com.chrome.devtools.json',
            'routes/null.tsx'
        ),
        route('*', 'routes/home.tsx', { id: 'home-catchall' }),
    ]),
] satisfies RouteConfig;