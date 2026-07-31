import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { ranksRouter } from "./routers/ranks";
import { galleryRouter } from "./routers/gallery";
import { topupRouter } from "./routers/topup";
import { configRouter } from "./routers/config";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  ranks: ranksRouter,
  gallery: galleryRouter,
  topup: topupRouter,
  config: configRouter,
});

export type AppRouter = typeof appRouter;
