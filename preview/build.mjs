import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const output = process.argv[2]
    ? resolve(process.argv[2])
    : fileURLToPath(new URL('../dist', import.meta.url));

const [template, themeCss, previewCss, previewJs, favicon] = await Promise.all([
    readFile(new URL('index.html', import.meta.url), 'utf8'),
    readFile(new URL('../style.css', import.meta.url), 'utf8'),
    readFile(new URL('preview.css', import.meta.url), 'utf8'),
    readFile(new URL('preview.js', import.meta.url), 'utf8'),
    readFile(new URL('../assets/favicon.svg', import.meta.url))
]);

const replacements = {
    __FAVICON__: 'data:image/svg+xml;base64,' + favicon.toString('base64'),
    __THEME_CSS__: themeCss.replace(/<\/style/gi, '<\\/style'),
    __PREVIEW_CSS__: previewCss.replace(/<\/style/gi, '<\\/style'),
    __PREVIEW_JS__: previewJs.replace(/<\/script/gi, '<\\/script')
};

await mkdir(output, { recursive: true });
await writeFile(resolve(output, 'index.html'), template.replace(
    /__(?:FAVICON|THEME_CSS|PREVIEW_CSS|PREVIEW_JS)__/g,
    (placeholder) => replacements[placeholder]
));
