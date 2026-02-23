import { NextRequest, NextResponse } from "next/server";

// This endpoint receives notifications from MercadoPago about payment status changes
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Log the webhook for debugging
    console.log("MercadoPago Webhook received:", body);

    // Handle different topic types
    const { type, data } = body;

    switch (type) {
      case "payment":
        const paymentId = data?.id;
        console.log(`Payment ${paymentId} notification received`);
        // Here you would typically:
        // 1. Fetch the payment details from MercadoPago API
        // 2. Update the order status in your database
        // 3. Send confirmation email to customer
        break;
        
      case "merchant_order":
        const orderId = data?.id;
        console.log(`Merchant Order ${orderId} notification received`);
        // Handle order status changes
        break;
        
      default:
        console.log(`Unknown webhook type: ${type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// MercadoPago needs to verify this endpoint exists
export async function GET() {
  return NextResponse.json({ status: "ok" });
}
