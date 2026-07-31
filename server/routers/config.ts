import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { getServerConfig, setServerConfig } from "../db";
import { TRPCError } from "@trpc/server";

export const configRouter = router({
  get: publicProcedure
    .input(z.object({ key: z.string() }))
    .query(async ({ input }) => {
      return getServerConfig(input.key);
    }),

  set: protectedProcedure
    .input(z.object({ key: z.string(), value: z.string() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return setServerConfig(input.key, input.value);
    }),
});
