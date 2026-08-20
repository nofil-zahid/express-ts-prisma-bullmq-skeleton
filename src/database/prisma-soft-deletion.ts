import { Prisma } from './generated/prisma/client.ts';

export const softDeleteExtension = Prisma.defineExtension({
  name: 'softDelete',
  query: {
    user: {
      async delete({ args }) {
        const context = Prisma.getExtensionContext(this) as unknown as Prisma.UserDelegate;
        return context.update({
          ...args,
          data: {
            deletedAt: new Date(),
          },
        });
      },

      async deleteMany({ args }) {
        const context = Prisma.getExtensionContext(this) as unknown as Prisma.UserDelegate;
        return context.updateMany({
          ...args,
          data: {
            deletedAt: new Date(),
          },
        });
      },

      async findFirst({ args, query }) {
        args.where = {
          ...args.where,
          deletedAt: null,
        };
        return query(args);
      },

      async findMany({ args, query }) {
        args.where = {
          ...args.where,
          deletedAt: null,
        };
        return query(args);
      },

      async count({ args, query }) {
        args.where = {
          ...args.where,
          deletedAt: null,
        };
        return query(args);
      },

      async findUnique({ args, query }) {
        const result = await query(args);
        if (result?.deletedAt) {
          return null;
        }
        return result;
      },
    },
  },
});
