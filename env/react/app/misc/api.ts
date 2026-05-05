import type {
    Section,
    ConfigObject,
    MenuData,
    UpstreamErrorShape
} from '~/types/cms';
import type { Response as GotResponse } from 'got';
import configData from './config';
import got from 'got';



export async function fetchConfig(): Promise<ConfigObject> {
    return await configData;
}

export function throwUpstreamResponse(
    res: GotResponse<unknown>,
    defaultMessage = 'Upstream request failed'
): never {
    const status = res.statusCode && res.statusCode >= 404 ? res.statusCode : 502;

    const body: UpstreamErrorShape = {
        message: defaultMessage,
        upstreamStatus: res.statusCode,
        upstreamBody: res.body,
    };

    throw new Response(JSON.stringify(body), {
        status,
        headers: {
            'Content-Type': 'application/json',
        },
    });
}


export async function fetchSection(route: string): Promise<Section> {
    const config = await configData;

    const proxyHost = process.env.API_BASE || '';
    const apiKey = process.env.MIKEJW_INTERNAL_API_KEY || '';

    let url = `${proxyHost}/site${route}`;
    if (!proxyHost) {
        url = `${config.proto}://${config.host}/site${route}`;
    }

    const res = await got<Section>(url, {
        headers: {
            Host: proxyHost ? config.host : '',
            ['X-Internal-Api-Key']: apiKey,
        },
        responseType: 'json',
        throwHttpErrors: false,
        retry: { limit: 0 },
    });
    if (res.statusCode < 200 || res.statusCode >= 300) {
        // res is Response<Section>, helper takes Response<unknown> – that’s fine
        throwUpstreamResponse(res, 'Section request failed');
    }
    return res.body;
}

export async function fetchMenu(): Promise<MenuData> {
    const config = await configData;

    const proxyHost = process.env.API_BASE || '';
    const apiKey = process.env.MIKEJW_INTERNAL_API_KEY || '';

    let url = `${proxyHost}/site`;
    if (!proxyHost) {
        url = `${config.proto}://${config.host}/site`;
    }

    const res = await got<MenuData>(url, {
        headers: {
            Host: proxyHost ? config.host : '',
            ['X-Internal-Api-Key']: apiKey,
        },
        responseType: 'json',
        throwHttpErrors: false,
        retry: { limit: 0 },
    });
    if (res.statusCode < 200 || res.statusCode >= 300) {
        // res is Response<Section>, helper takes Response<unknown> – that’s fine
        throwUpstreamResponse(res, 'Section request failed');
    }
    return res.body;
}


