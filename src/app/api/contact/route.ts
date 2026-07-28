import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const trackingId = formData.get("trackingId");
    const email = formData.get("email");
    const total = formData.get("total");
    const reason = formData.get("reason");
    const service = formData.get("service");


    const message = `
🚚 *Shipment Payment Request*

👤 Receiver:
${name}

📦 Tracking ID:
${trackingId}

📧 Email:
${email}

💰 Amount:
${total}

⚠️ Issue:
${reason}

💳 Payment Option:
${service}
    `;


    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      }
    );


    if (!telegramResponse.ok) {
      throw new Error("Telegram message failed");
    }


    return NextResponse.json({
      success: true,
      message: "Message sent successfully",
    });


  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send message",
      },
      {
        status: 500,
      }
    );
  }
}