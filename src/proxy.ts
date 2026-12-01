import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Exclut les ressources internes de Next.js et les fichiers statiques.
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
