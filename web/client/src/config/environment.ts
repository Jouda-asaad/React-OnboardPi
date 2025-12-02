// Environment configuration

interface SocketConfig {
    url: string;
    options: {
        transports: string[];
        timeout?: number;
    };
}

interface Environment {
    production: boolean;
    demo: boolean;
    obdSocket: SocketConfig;
    appSocket: SocketConfig;
}

const getHostname = () => {
    if (typeof window !== 'undefined') {
        return window.location.hostname;
    }
    return 'localhost';
};

export const environment: Environment = {
    production: import.meta.env.PROD,
    demo: false,
    obdSocket: {
        url: `http://${getHostname()}:60000`,
        options: {
            transports: ['websocket'],
            timeout: 30000,
        },
    },
    appSocket: {
        url: typeof window !== 'undefined' ? window.origin : 'http://localhost:8080',
        options: {
            transports: ['websocket'],
        },
    },
};

export const demoEnvironment: Environment = {
    ...environment,
    demo: true,
};
