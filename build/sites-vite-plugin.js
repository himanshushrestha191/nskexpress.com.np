import { access, copyFile, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

async function exists(path) {
    try {
        await access(path);
        return true;
    } catch (error) {
        if (error.code === "ENOENT") return false;
        throw error;
    }
}

export function sites() {
    let root = process.cwd();

    return {
        name: "skycast-sites",
        apply: "build",
        transformIndexHtml(html) {
            const siteOrigin = process.env.GITHUB_ACTIONS
                ? "https://himanshushrestha191.github.io/weatherapp"
                : "__SITE_ORIGIN__";
            return html.replaceAll("__SITE_ORIGIN__", siteOrigin);
        },
        configResolved(config) {
            root = config.root;
        },
        async closeBundle() {
            const hostingOutput = resolve(root, "dist", ".openai");
            const serverOutput = resolve(root, "dist", "server");
            const hostingConfig = resolve(root, ".openai", "hosting.json");
            const workerSource = resolve(root, "worker", "index.js");

            await rm(hostingOutput, { recursive: true, force: true });
            await mkdir(hostingOutput, { recursive: true });
            await mkdir(serverOutput, { recursive: true });

            if (await exists(hostingConfig)) {
                await copyFile(hostingConfig, resolve(hostingOutput, "hosting.json"));
            }
            await copyFile(workerSource, resolve(serverOutput, "index.js"));
        },
    };
}
