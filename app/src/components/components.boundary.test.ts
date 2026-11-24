import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// The rule from prd-work/design-system-plan.md, step 2: parts never touch business data, and
// their colours only come from tokens, so a theme reaches all of them.
const root = join(__dirname)
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    return statSync(full).isDirectory() ? files(full) : /\.(m?[jt]sx?|css)$/.test(name) && !/\.test\.[jt]sx?$/.test(name) ? [full] : []
  })

// drop // comments, but not the // inside a string such as https://
const withoutComments = (line: string) => line.replace(/(^|\s)\/\/.*$/, '$1')

// import ... from 'x', export ... from 'x', import 'x', import('x') and require('x').
// Comments go first, so a quote inside one cannot hide the import around it.
const imports = (text: string) => {
  const code = text.replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map(withoutComments).join('\n')
  return [
    ...code.matchAll(/^\s*(?:import|export)\b[^'";]*?from\s*['"]([^'"]+)['"]/gm),
    ...code.matchAll(/^\s*import\s*['"]([^'"]+)['"]/gm),
    ...code.matchAll(/\b(?:import|require)\(\s*['"`]([^'"`]+)['"`]\s*\)/g),
  ].map((m) => m[1])
}

// What a part may import. Anything else, business code above all, fails. Shared: plain
// libraries, the parts themselves, and the few @/lib helpers that hold no business data.
const SHARED = [
  /^react$/,
  /^@\/components\/ui\/[a-z0-9-]+$/,
  /^@\/lib\/(utils|testId|useMediaQuery|ime|menuOutside)$/,
  /^lucide-react$/,
  /^class-variance-authority$/,
  /^date-fns(\/|$)/,
]
const ALLOWED = {
  ui: [...SHARED, /^radix-ui$/, /^cmdk$/, /^sonner$/, /^next-themes$/],
  blocks: [...SHARED, /^@\/components\/blocks\/[a-z0-9-]+$/],
  stories: [/^@storybook\/react$/],
}

// a relative import may only reach a file in the same folder
const leavesFolder = (from: string, spec: string) => dirname(resolve(dirname(from), spec)) !== dirname(from)

const CSS_COLOUR_NAMES =
  'aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|green|greenyellow|grey|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen'
const TAILWIND_PALETTE =
  'black|white|slate|gray|zinc|neutral|stone|taupe|mauve|olive|mist|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
const COLOUR_UTILITY = 'bg|text|border(?:-[trblxyse])?|ring-offset|ring|outline|fill|stroke|from|via|to|divide|shadow|decoration|caret|accent|placeholder'
const RAW_COLOUR = [
  /#[0-9a-fA-F]{3,8}\b/, // hex
  /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/, // a colour function
  new RegExp(`\\b(?:${COLOUR_UTILITY})-(?:${TAILWIND_PALETTE})(?:-\\d{2,3})?(?![-\\w])`), // bg-black, ring-blue-500
  new RegExp(`\\b(?:${COLOUR_UTILITY})-\\[(?:color:)?(?:${CSS_COLOUR_NAMES})\\]`), // bg-[white], bg-[color:tomato]
  // a CSS colour name given to a colour property, in CSS, in style={{}} or as an SVG attribute
  new RegExp(`\\b(?:color|background(?:Color|-color)?|fill|stroke|border(?:Color|-color)?|outline(?:Color|-color)?)\\s*[:=]\\s*\\{?\\s*['"]?(?:${CSS_COLOUR_NAMES})\\b`, 'i'),
]
const hasRawColour = (line: string) => RAW_COLOUR.some((rule) => rule.test(withoutComments(line)))

describe('components/ follows the design system rules', () => {
  // ui/ and blocks/ are the parts. The files at the top of components/ (copilot, artifacts,
  // FileViewer) wrap the platform SDK for screens: they are not parts, so the rules skip them.
  const all = ['ui', 'blocks']
    .flatMap((dir) => (existsSync(join(root, dir)) ? files(join(root, dir)) : []))
    .map((full) => ({ full, path: relative(root, full), text: readFileSync(full, 'utf8') }))

  it('catches imports and colours written in the harder ways', () => {
    expect(imports("import {\n  thing, // it's the one\n} from '@/data/contracts'")).toEqual(['@/data/contracts'])
    expect(imports('const m = import(`@/data/contracts`)')).toEqual(['@/data/contracts'])
    expect(hasRawColour('className="ring-offset-white"')).toBe(true)
  })

  it('finds the parts', () => {
    expect(all.filter((f) => f.path.startsWith('ui/') && !f.path.includes('.stories.')).length).toBeGreaterThan(30)
  })

  it.each(all.map((f) => [f.path, f] as const))('%s imports only what a part may use', (_path, f) => {
    const folder = f.path.startsWith('blocks/') ? 'blocks' : 'ui'
    const allowed = [...ALLOWED[folder], ...(f.path.includes('.stories.') ? ALLOWED.stories : [])]
    const bad = imports(f.text).filter((spec) => (spec.startsWith('.') ? leavesFolder(f.full, spec) : !allowed.some((rule) => rule.test(spec))))
    expect(bad).toEqual([])
  })

  it.each(all.map((f) => [f.path, f.text]))('%s has no raw colour', (_path, text) => {
    const lines = text.split('\n').filter(hasRawColour)
    expect(lines).toEqual([])
  })
})
