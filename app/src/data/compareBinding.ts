// The data source `useCompareDocuments` calls `Legal Document | Compare` through (LB-194).
//
// "Legal Document Compare" (e_6ae98fd4ae865d00f414d983) on this app's global page, made with
// Code Builder's `create_code_app_data_sources` on 2026-11-03 (the application builder refuses
// a code-builder app). Its block is LEGAL_DOCUMENT_COMPARE in ./callables.ts.
//
// The menu item that reaches it is still off (`COMPARE_IN_VERSION_MENU`) until a real compare
// passes on orbit and the book has Compare in.
import type { CallableBinding } from './callable'
import { LEGAL_DOCUMENT_COMPARE } from './callables'

export const COMPARE_BINDING: CallableBinding | null = LEGAL_DOCUMENT_COMPARE
