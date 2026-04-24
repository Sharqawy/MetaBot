import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { products, orders } from "../../db/schema";
import { eq } from "drizzle-orm";
import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, { apiVersion: "2025-03-31.basil" })
  : null;

export const paymentRouter = createRouter({
  createCheckoutSession: publicQuery
    .input(
      z.object({
        productSlug: z.string(),
        customerName: z.string(),
        customerEmail: z.string().email(),
        customerPhone: z.string().optional(),
        company: z.string().optional(),
        successUrl: z.string().url(),
        cancelUrl: z.string().url(),
      })
    )
    .mutation(async ({ input }) => {
      if (!stripe) {
        return { success: false, error: "Stripe not configured" };
      }

      const db = getDb();

      // Find product
      const productResult = await db
        .select()
        .from(products)
        .where(eq(products.slug, input.productSlug))
        .limit(1);

      const product = productResult[0];
      if (!product) {
        return { success: false, error: "Product not found" };
      }

      // Create order record
      const orderResult = await db.insert(orders).values({
        productId: product.id,
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        customerPhone: input.customerPhone ?? null,
        company: input.company ?? null,
        amount: product.price,
        currency: product.currency,
        status: "pending",
      });

      const orderId = Number(orderResult[0].insertId);

      // Get product name for checkout (bilingual)
      const productName = product.nameEn;
      const productDesc = product.descriptionEn ?? "Premium robot from Meta Bot Factory";

      // Create Stripe Checkout Session
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: product.currency.toLowerCase(),
              product_data: {
                name: productName,
                description: productDesc,
                images: product.image
                  ? [`https://metabotfactory.com${product.image}`]
                  : undefined,
              },
              unit_amount: Math.round(Number(product.price) * 100),
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: input.successUrl,
        cancel_url: input.cancelUrl,
        customer_email: input.customerEmail,
        metadata: {
          orderId: String(orderId),
          productSlug: product.slug,
          customerName: input.customerName,
        },
      });

      // Update order with session ID
      await db
        .update(orders)
        .set({ stripeSessionId: session.id })
        .where(eq(orders.id, orderId));

      return {
        success: true,
        sessionUrl: session.url,
        sessionId: session.id,
        orderId,
      };
    }),

  checkOrderStatus: publicQuery
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      if (!stripe) {
        return { status: "unknown" };
      }

      const session = await stripe.checkout.sessions.retrieve(input.sessionId);

      // Update order status in DB
      if (session.payment_status === "paid" && session.metadata?.orderId) {
        const db = getDb();
        await db
          .update(orders)
          .set({ status: "paid" })
          .where(eq(orders.id, Number(session.metadata.orderId)));
      }

      return {
        status: session.payment_status,
        amount_total: session.amount_total,
        currency: session.currency,
      };
    }),

  // List orders (for admin)
  listOrders: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select({
        id: orders.id,
        customerName: orders.customerName,
        customerEmail: orders.customerEmail,
        company: orders.company,
        amount: orders.amount,
        currency: orders.currency,
        status: orders.status,
        createdAt: orders.createdAt,
        productName: products.nameEn,
      })
      .from(orders)
      .leftJoin(products, eq(orders.productId, products.id))
      .orderBy(orders.createdAt);
  }),
});
