import { NextRequest, NextResponse } from "next/server";
import MercadoPagoConfig, { Preference } from "mercadopago";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, customer } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "No items provided" },
        { status: 400 }
      );
    }

    const accessToken = process.env.MERCADO_PAGO_ACCESS_TOKEN;

    if (!accessToken) {
      return NextResponse.json(
        { error: "MercadoPago access token not configured" },
        { status: 500 }
      );
    }

    const client = new MercadoPagoConfig({ accessToken });
    const preference = new Preference(client);

    const preferenceData = {
      body: {
        items: items.map((item: any) => ({
          id: item.id,
          title: item.name,
          quantity: item.quantity,
          unit_price: item.price,
          currency_id: "ARS",
          picture_url: item.image,
          description: item.description || "",
        })),
        payer: {
          name: customer?.name || "",
          email: customer?.email || "",
          phone: {
            number: customer?.phone || "",
          },
          address: {
            street_name: customer?.address || "",
            city_name: customer?.city || "",
            state_name: customer?.state || "",
            zip_code: customer?.postalCode || "",
          },
        },
        back_urls: {
          success: `${request.nextUrl.origin}/checkout/success`,
          failure: `${request.nextUrl.origin}/checkout/failure`,
          pending: `${request.nextUrl.origin}/checkout/pending`,
        },
        auto_return: "approved",
        external_reference: `ORDER_${Date.now()}`,
        notification_url: `${request.nextUrl.origin}/api/mercadopago-webhook`,
      },
    };

    const result = await preference.create(preferenceData);

    return NextResponse.json({
      id: result.id,
      init_point: result.init_point,
    });
  } catch (error: any) {
    console.error("Error creating preference:", error);
    return NextResponse.json(
      { error: error.message || "Error creating payment preference" },
      { status: 500 }
    );
  }
}
