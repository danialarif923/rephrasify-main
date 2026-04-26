import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  const sig = req.headers["stripe-signature"]; // Signature from headers

  let event;

  try {
    // Use req.text() to capture the raw body for signature verification
    const rawBody = await req.text();

    event = stripe.webhooks.constructEvent(
      rawBody, // The raw request body
      sig, // Signature from headers
      process.env.STRIPE_WEBHOOK_SECRET // Your webhook secret
    );
  } catch (err) {
    console.error("⚠️ Webhook signature verification failed:", err.message);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // Handle the event (you can add more event types as needed)
  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object;
    console.log("PaymentIntent was successful!", paymentIntent);
  } else {
    console.log(`Unhandled event type ${event.type}`);
  }

  return new Response("Webhook received successfully", { status: 200 });
}
