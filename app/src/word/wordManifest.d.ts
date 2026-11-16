export declare const ADDIN_ID: string
export declare const VERSION: string
export declare const NOT_A_URL: 'not-a-url'
export declare const NOT_HTTPS: 'not-https'

export type WordManifest = { ok: true; xml: string } | { ok: false; reason: typeof NOT_A_URL | typeof NOT_HTTPS }

/** The add-in's Office manifest for the app served at `appUrl`; refuses anything but https. */
export declare function buildWordManifest(appUrl: string): WordManifest
