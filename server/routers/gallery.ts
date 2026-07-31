import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import {
  createGalleryMember,
  deleteGalleryMember,
  getAllGalleryMembers,
  createGalleryCategory,
  getAllGalleryCategories,
  getGalleryMembersByCategory,
} from "../db";
import { TRPCError } from "@trpc/server";

const galleryMemberSchema = z.object({
  imageUrl: z.string().url(),
  memberName: z.string().optional(),
  description: z.string().optional(),
  categoryId: z.number().optional(),
});

const galleryCategorySchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  icon: z.string().optional(),
});

export const galleryRouter = router({
  list: publicProcedure.query(async () => {
    return getAllGalleryMembers();
  }),

  listByCategory: publicProcedure
    .input(z.object({ categoryId: z.number() }))
    .query(async ({ input }) => {
      return getGalleryMembersByCategory(input.categoryId);
    }),

  listCategories: publicProcedure.query(async () => {
    return getAllGalleryCategories();
  }),

  create: protectedProcedure
    .input(galleryMemberSchema)
    .mutation(async ({ ctx, input }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return createGalleryMember({
        ...input,
        uploadedBy: ctx.user.id,
      });
    }),

  createCategory: protectedProcedure
    .input(galleryCategorySchema)
    .mutation(async ({ ctx, input }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return createGalleryCategory(input);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return deleteGalleryMember(input.id);
    }),
});
