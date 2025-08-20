export default defineNuxtConfig({
    devtools: { enabled: false },

    app: {
        head: {
            charset: "utf-8",
            viewport: "width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=5",
            htmlAttrs: {
                lang: "ko",
            },
            meta: [{ name: "format-detection", content: "telephone=no" }],
        },
        rootId: "authlabs",
    },

    css: ["@/assets/scss/common.scss"],

    modules: [
        [
            "@pinia/nuxt",
            {
                autoImports: ["defineStore"],
            },
        ],
        "dayjs-nuxt",
    ],

    imports: {
        dirs: ["stores", "types", "enums"],
    },

    runtimeConfig: {
        public: {
            sessionKeyName: "growxselsession",
            mode: process.env.MODE ?? "dev",
            domain: process.env.DOMAIN || "",
            serverApiHost: process.env.API_SERVER_HOST || "",
            clientApiHost: process.env.API_CLIENT_HOST || "",
        },
    },

    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: `@use "@/assets/scss/variables" as *;`,
                },
            },
        },
        server: {
            hmr: {
                protocol: "ws",
                host: "0.0.0.0",
                clientPort: 5173,
                port: 5173,
            },
        },
    },

    hooks: {
        "vite:extendConfig": viteInlineConfig => {
            viteInlineConfig.server = {
                ...viteInlineConfig.server,
                hmr: {
                    protocol: "ws",
                    host: "0.0.0.0",
                    clientPort: 5173,
                    port: 5173,
                },
            };
        },
    },

    features: {
        inlineStyles: false,
    },
});
