// This file is also distributed on its own. Only import Node built-ins here.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
export const version = '0.1.0';
export const folder = '.spark-ui';
export const command = 'node .spark-ui/cli.mjs';
const help = `Spark UI ${version}
  init | list | search <terms> | component <name>
  usage <name> | props <name> | parts <name> | css <name>
  examples <name> | example <name> <id> | guides | guide <id> | info | doctor
  Options: --json --full --cwd <directory> --version`;
// Check each path component before reading or writing user-controlled files.
export function local(root, file) {
    let target = root;
    for (const part of file.split('/')) {
        if (!/^[\w.-]+$/.test(part) || part === '.' || part === '..')
            throw Error(`Invalid path: ${file}`);
        target = path.join(target, part);
        if (fs.lstatSync(target, { throwIfNoEntry: false })?.isSymbolicLink())
            throw Error(`Refusing symbolic link: ${target}`);
    }
    return target;
}
export function read(root, file) {
    const target = local(root, file);
    if (!fs.statSync(target).isFile())
        throw Error('Expected file: ' + file);
    return fs.readFileSync(target, 'utf8');
}
export function findRoot(from) {
    for (let dir = from;; dir = path.dirname(dir)) {
        if (fs.existsSync(local(dir, folder + '/spark.json')))
            return dir;
        if (path.dirname(dir) === dir)
            throw Error('No .spark-ui/spark.json found. Run spark-llm setup --framework react (or svelte) in the app.');
    }
}
export function config(dir) {
    const data = JSON.parse(read(dir, 'spark.json'));
    if (!['react', 'svelte'].includes(data?.framework) || typeof data.ui !== 'string' || !data.ui)
        throw Error('Invalid .spark-ui/spark.json. Expected framework (react or svelte) and ui import alias.');
    return data;
}
function markdown(dir, sub = '') {
    return fs
        .readdirSync(sub ? local(dir, sub) : dir, { withFileTypes: true })
        .flatMap((entry) => {
        if (!/^[\w.-]+$/.test(entry.name) || entry.name.startsWith('.'))
            return [];
        const file = sub ? sub + '/' + entry.name : entry.name;
        if (entry.isDirectory() && file !== 'incoming')
            return markdown(dir, file);
        return entry.isFile() && file.endsWith('.md') ? [file] : [];
    })
        .sort();
}
function summary(body) {
    return (body
        .split('\n')
        .find((line) => line.trim() && !line.startsWith('#'))
        ?.trim() ?? '');
}
function query(dir, action, args, full) {
    const settings = config(dir);
    const files = ['list', 'guides', 'examples', 'search'].includes(action) ? markdown(dir) : [];
    const [name, id] = args;
    const base = `components/${name}`;
    const location = `${settings.framework} · ${settings.ui} · ${dir}`;
    const missing = (what) => Error(`Unknown or missing ${what}. Run ${command} list, guides or search <terms>.`);
    function document(file, next = []) {
        if (!fs.existsSync(local(dir, file)))
            throw missing(file);
        return { content: read(dir, file), sources: [file], next };
    }
    function details(page, links) {
        const next = links.filter((link) => {
            const [verb, key, sample] = link.split(' ');
            if (verb === 'examples') {
                const path = local(dir, base + '/examples');
                return (fs.existsSync(path) &&
                    fs
                        .readdirSync(path, { withFileTypes: true })
                        .some((entry) => entry.isFile() && /^[-\w]+\.md$/.test(entry.name)));
            }
            const target = verb === 'guide'
                ? 'guides/' + key
                : verb === 'example'
                    ? base + '/examples/' + sample
                    : base + '/' + verb;
            return fs.statSync(local(dir, target + '.md'), { throwIfNoEntry: false })?.isFile();
        });
        return document(base + '/' + page + '.md', next);
    }
    function listing(pattern, prefix) {
        const items = files.flatMap((file) => {
            const key = pattern.exec(file)?.[1];
            return key ? [{ name: key, description: summary(read(dir, file)), file }] : [];
        });
        if (!items.length)
            throw missing(prefix);
        return {
            items,
            content: items.map((i) => `- ${i.name} — ${i.description}`).join('\n'),
            sources: items.map((i) => i.file),
            next: [prefix + ' ' + items[0].name],
        };
    }
    switch (action) {
        case 'init':
            return {
                content: [location, read(dir, 'instructions.md'), read(dir, 'project.md')].join('\n\n'),
                sources: ['instructions.md', 'project.md'],
            };
        case 'info':
        case 'doctor': {
            const manifest = JSON.parse(read(dir, 'manifest.json'));
            const issues = [];
            if (action === 'doctor') {
                for (const file of [
                    'cli.mjs',
                    'instructions.md',
                    'project.md',
                    ...Object.keys(manifest.files),
                ]) {
                    if (!fs.existsSync(local(dir, file)))
                        issues.push('Missing or deleted: ' + file);
                }
                if (settings.ui === 'YOUR_UI_ALIAS')
                    issues.push('Set ui in spark.json and run spark-llm update to resolve placeholder imports.');
                if (manifest.framework !== settings.framework || manifest.format !== 1)
                    issues.push('Snapshot configuration mismatch');
                for (const file of Object.keys(manifest.agents)) {
                    if (!fs.existsSync(local(path.dirname(dir), file)))
                        issues.push('Missing integration: ' + file);
                }
                if (manifest.cli !== version)
                    issues.push('CLI version differs from snapshot. Check spark-llm update --dry-run.');
                if (fs.existsSync(local(dir, 'incoming')) &&
                    fs
                        .readdirSync(local(dir, 'incoming'), { recursive: true, withFileTypes: true })
                        .some((entry) => entry.isFile()))
                    issues.push('Review .spark-ui/incoming/ and remove resolved files.');
            }
            return {
                content: [
                    location,
                    `CLI ${version} · docs ${manifest.docs} · format ${manifest.format}`,
                    ...new Set(issues),
                ].join('\n'),
                sources: ['spark.json', 'manifest.json'],
                failed: !!issues.length,
            };
        }
        case 'list':
            return listing(/^components\/([^/]+)\/README\.md$/, 'component');
        case 'component':
            return details('README', [
                `usage ${name}`,
                `props ${name}`,
                `parts ${name}`,
                `css ${name}`,
                `examples ${name}`,
                `guide pattern-${name}`,
            ]);
        case 'usage':
            return details(action, [
                `guide pattern-${name}`,
                `example ${name} object`,
                `example ${name} slots`,
                `parts ${name}`,
                `css ${name}`,
                'guide design',
                'guide accessibility',
            ]);
        case 'parts':
            return details(action, [`example ${name} parts`, `css ${name}`, 'guide composition']);
        case 'css':
            return details(action, ['guide design', 'guide styling', 'guide themes']);
        case 'props':
            return details(action, [`parts ${name}`, `examples ${name}`]);
        case 'examples':
            return listing(new RegExp('^' + base + '/examples/([^/]+)\\.md$'), 'example ' + name);
        case 'example':
            return document(`${base}/examples/${id}.md`);
        case 'guides':
            return listing(/^guides\/([^/]+)\.md$/, 'guide');
        case 'guide':
            return document(`guides/${name}.md`);
        case 'search': {
            const words = args.join(' ').toLowerCase().trim().split(/\s+/);
            const hits = files
                .flatMap((file) => {
                const body = read(dir, file);
                const title = body.match(/^# (.+)/m)?.[1] ?? file;
                const fields = [file, title, summary(body), body].map((s) => s.toLowerCase().replaceAll('-', ' '));
                const ranks = words.map((w) => fields.findIndex((s) => s.includes(w.replaceAll('-', ' '))));
                if (ranks.includes(-1))
                    return [];
                const exact = file === 'components/' + words.join('-') + '/README.md' ||
                    file === 'guides/' + words.join('-') + '.md';
                const score = exact ? -1 : ranks.reduce((a, b) => a + b, 0);
                return [{ file, title, score }];
            })
                .sort((a, b) => a.score - b.score || a.file.localeCompare(b.file, 'en'));
            const items = full ? hits : hits.slice(0, 12);
            return {
                items,
                content: items.length
                    ? items.map((i) => `- ${i.title} — ${folder}/${i.file}`).join('\n') +
                        (items.length < hits.length ? '\nMore matches available with --full.' : '')
                    : 'No matches.',
                next: items.slice(0, 3).flatMap(({ file }) => {
                    const [section, name, page, sample] = file.split('/');
                    if (section === 'guides')
                        return ['guide ' + name.slice(0, -3)];
                    if (section !== 'components')
                        return [];
                    if (page === 'README.md')
                        return ['component ' + name];
                    if (['usage.md', 'props.md', 'parts.md', 'css.md'].includes(page))
                        return [page.slice(0, -3) + ' ' + name];
                    return page === 'examples' && sample
                        ? ['example ' + name + ' ' + sample.slice(0, -3)]
                        : [];
                }),
            };
        }
        default:
            throw Error(help);
    }
}
function options() {
    return parseArgs({
        allowPositionals: true,
        options: {
            json: { type: 'boolean' },
            full: { type: 'boolean' },
            cwd: { type: 'string' },
            framework: { type: 'string' },
            agents: { type: 'boolean' },
            'dry-run': { type: 'boolean' },
            version: { type: 'boolean', short: 'v' },
            help: { type: 'boolean', short: 'h' },
        },
    });
}
export function main(maintain) {
    try {
        const { positionals: [action, ...args], values: flags, } = options();
        if (flags.version)
            return console.log(version);
        if (!action || flags.help)
            return console.log(help +
                (maintain
                    ? '\n  setup --framework react|svelte [--agents] | agents install|remove | update [--dry-run]'
                    : ''));
        const cwd = fs.realpathSync(flags.cwd ?? (maintain ? process.cwd() : path.dirname(import.meta.dirname)));
        let result;
        if (maintain && ['setup', 'agents', 'update'].includes(action))
            result = maintain(cwd, action, args, flags);
        else {
            const arity = {
                init: 0,
                info: 0,
                doctor: 0,
                list: 0,
                component: 1,
                props: 1,
                usage: 1,
                parts: 1,
                css: 1,
                examples: 1,
                example: 2,
                guides: 0,
                guide: 1,
            };
            if (action === 'search'
                ? !args.join(' ').trim()
                : args.length !== arity[action] || args.some((a) => !/^[-\w]+$/.test(a)))
                throw Error(help);
            const dir = maintain || flags.cwd ? local(findRoot(cwd), folder) : import.meta.dirname;
            result = query(dir, action, args, !!flags.full);
        }
        if (result.failed)
            process.exitCode = 1;
        const sources = result.sources?.map((f) => folder + '/' + f);
        const next = result.next?.map((s) => command + ' ' + s);
        if (flags.json)
            console.log(JSON.stringify({ ...result, sources, next }));
        else {
            console.log(result.content.trimEnd());
            if (sources?.length && !result.items)
                console.log('\nSource: ' + sources.join(', '));
            if (next?.length)
                console.log('\n' + next.join('\n'));
        }
    }
    catch (error) {
        console.error(error instanceof Error ? error.message : String(error));
        process.exitCode = 1;
    }
}
if (import.meta.main)
    main();
