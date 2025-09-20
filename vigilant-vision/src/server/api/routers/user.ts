import { z } from "zod";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";

export const userRouter = createTRPCRouter({
  getUser: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const user = await ctx.db.user.findUnique({
        where: { id: input.id },
      });

      if (!user) {
        throw new Error("User not found");
      }

      return user;
    }),

  updateUser: protectedProcedure
    .input(z.object({
      id: z.string(),
      address: z.string().nullable(),
      phone: z.string().nullable(),
    }))
    .mutation(async ({ input, ctx }) => {
      const updatedUser = await ctx.db.user.update({
        where: { id: input.id },
        data: {
          address: input.address,
          phone: input.phone,
        },
      });

      if (!updatedUser) {
        throw new Error("User not found or update failed");
      }

      return updatedUser;
    }),
});
