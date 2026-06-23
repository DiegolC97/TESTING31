/**
 * Framework-required entry. Next.js mandates the App Router live at `src/app`.
 * These files are intentionally thin re-exports of the interfaces layer, so all
 * real adapter code stays inside `src/interfaces/web` per Clean Architecture.
 */
export { default, metadata } from "@/interfaces/web/app/layout";
