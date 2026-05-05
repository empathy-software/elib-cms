import fs from 'fs/promises';
import YAML from 'yaml';
import type { ConfigObject, Proto, Plugin } from '~/types/cms';

const configPromise: Promise<ConfigObject> = (async () => {
    let host: string;
    let db_host: string;
    let debugMode: boolean;
    let proto: Proto | undefined;

    const filePath =
        process.env.NODE_ENV === 'development'
            ? '../config.yml'
            : './project/config.yml';

    const data = await fs.readFile(filePath, 'utf8');
    const config = YAML.parse(data);
    host = config.web_root;
    db_host = config.db_server;
    debugMode =
        config.boot_options.environment === 'dev' && config.boot_options.debug_mode;
    proto = config.plugins.some((plugin: Plugin) => {
        return plugin.name === 'SmartySSL';
    })
        ? 'https'
        : 'http';

    return {
        host,
        proto,
        db_host,
        debugMode,
    };
})();

export default configPromise;
