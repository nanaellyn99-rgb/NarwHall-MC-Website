import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { createTopupPackage, deleteTopupPackage, getAllTopupPackages, getTopupPackageById, updateTopupPackage } from "../db";
import { TRPCError } from "@trpc/server";

const topupPackageSchema = z.object({
  name: z.string().min(1),
  points: z.number().int().positive(),
  price: z.number().int().positive(),
  description: z.string().optional(),
  displayOrder: z.number().int().optional(),
});

export const topupRouter = router({
  list: publicProcedure.query(async () => {
    return getAllTopupPackages();
  }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getTopupPackageById(input.id);
    }),

  create: protectedProcedure
    .input(topupPackageSchema)
    .mutation(async ({ ctx, input }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return createTopupPackage(input);
    }),

  update: protectedProcedure
    .input(z.object({ id: z.number(), data: topupPackageSchema.partial() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return updateTopupPackage(input.id, input.data);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return deleteTopupPackage(input.id);
    }),
});
