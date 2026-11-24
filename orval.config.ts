import "dotenv/config";
import { defineConfig } from "orval";

export default defineConfig({
  front: {
    input: `${process.env.NEXT_PUBLIC_API_URL}/swagger.json`,
    output: {
      target: "./src/app/_lib/api/fetch-generated/index.ts",
      client: "fetch",
      prettier: true,
      override: {
        mutator: {
          path: "./src/app/_lib/api/fetch.ts",
          name: "customFetch",
        },
      },
    },
  },
});
