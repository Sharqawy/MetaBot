import { createRouter } from "./middleware";
import { productRouter } from "./routers/product";
import { paymentRouter } from "./routers/payment";

export const appRouter = createRouter({
  product: productRouter,
  payment: paymentRouter,
});

export type AppRouter = typeof appRouter;
