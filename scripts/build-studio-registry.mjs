import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

export async function buildStudioRegistry(destination) {
    const registry = JSON.parse(await readFile("registry/v2/registry.json", "utf8"));
    const [studio] = registry.items;
    const files = await Promise.all(studio.files.map(async (file) => ({
        ...file,
        content: await readFile(file.path, "utf8"),
    })));
    await mkdir(destination, { recursive: true });
    await cp("registry/v2", destination, { recursive: true });
    await writeFile(join(destination, "studio.json"), JSON.stringify({
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        ...studio,
        files,
    }, null, 2) + "\n");
}
