import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const markdownGlobLoader = glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" });

const blogCollection = defineCollection({
  loader: {
    name: "blog-content-loader",
    load: async (context) => {
      let sawEmpty = false;
      const quietLogger = Object.assign(
        Object.create(Object.getPrototypeOf(context.logger)),
        context.logger,
        {
          warn(message: string) {
            if (message.startsWith("No files found matching ")) {
              sawEmpty = true;
              return;
            }
            context.logger.warn(message);
          }
        }
      );

      await markdownGlobLoader.load({ ...context, logger: quietLogger });
      if (sawEmpty) {
        context.store.clear();
      }
    }
  },
  schema: z.object({
    title: z.string().trim().min(1),
    date: z.coerce.date(),
    tags: z.array(z.string().trim().min(1)).default([]),
    readingTime: z.string().trim().min(1).optional()
  })
});

export const collections = {
  blog: blogCollection
};
