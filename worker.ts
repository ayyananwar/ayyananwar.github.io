interface Env {
  ASSETS?: { fetch: typeof fetch };
  BREVO_API_KEY?: string;
  CONTACT_RECEIVER_EMAIL?: string;
  BREVO_SENDER_EMAIL?: string;
  BREVO_SENDER_NAME?: string;
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

async function serveVideoWithRangeSupport(
  request: Request,
  env: Env,
  ctx?: ExecutionContext
): Promise<Response> {
  if (!env.ASSETS) {
    return new Response("Not found", { status: 404 });
  }

  const url = new URL(request.url);
  const rangeHeader = request.headers.get("Range");
  const cacheKey = new Request(url.origin + url.pathname, { method: "GET" });

  let assetBuffer: ArrayBuffer | null = null;
  let etag: string | null = null;

  // Try Cloudflare Edge Cache first (available on custom domains)
  try {
    const cache = (caches as unknown as { default?: Cache }).default;
    if (cache) {
      const cached = await cache.match(request);
      if (cached && (cached.status === 206 || !rangeHeader)) {
        return cached;
      }
      const cachedFull = await cache.match(cacheKey);
      if (cachedFull && cachedFull.ok) {
        etag = cachedFull.headers.get("ETag");
        assetBuffer = await cachedFull.arrayBuffer();
      }
    }
  } catch {
    // Ignore cache API unavailability in non-zone environments
  }

  if (!assetBuffer) {
    const assetResponse = await env.ASSETS.fetch(cacheKey);
    if (!assetResponse.ok) {
      return assetResponse;
    }
    etag = assetResponse.headers.get("ETag");
    assetBuffer = await assetResponse.arrayBuffer();

    try {
      const cache = (caches as unknown as { default?: Cache }).default;
      if (cache && ctx) {
        const cacheableHeaders = new Headers({
          "Content-Type": "video/mp4",
          "Content-Length": String(assetBuffer.byteLength),
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
        });
        if (etag) cacheableHeaders.set("ETag", etag);
        ctx.waitUntil(
          cache.put(
            cacheKey,
            new Response(assetBuffer.slice(0), {
              status: 200,
              headers: cacheableHeaders,
            })
          )
        );
      }
    } catch {
      // Ignore cache write errors
    }
  }

  const totalSize = assetBuffer.byteLength;
  const baseHeaders: Record<string, string> = {
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
  };
  if (etag) baseHeaders["ETag"] = etag;

  if (request.method === "HEAD") {
    return new Response(null, {
      status: 200,
      headers: {
        ...baseHeaders,
        "Content-Length": String(totalSize),
      },
    });
  }

  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
    if (!match) {
      return new Response(null, {
        status: 416,
        headers: {
          "Content-Range": `bytes */${totalSize}`,
          "Accept-Ranges": "bytes",
        },
      });
    }

    const [, startStr, endStr] = match;
    let start: number;
    let end: number;

    if (startStr === "" && endStr !== "") {
      const suffixLength = Number(endStr);
      start = Math.max(0, totalSize - suffixLength);
      end = totalSize - 1;
    } else if (startStr !== "") {
      start = Number(startStr);
      end = endStr !== "" ? Math.min(totalSize - 1, Number(endStr)) : totalSize - 1;
    } else {
      start = 0;
      end = totalSize - 1;
    }

    if (
      Number.isNaN(start) ||
      Number.isNaN(end) ||
      start < 0 ||
      start >= totalSize ||
      end < start
    ) {
      return new Response(null, {
        status: 416,
        headers: {
          "Content-Range": `bytes */${totalSize}`,
          "Accept-Ranges": "bytes",
        },
      });
    }

    const chunk = assetBuffer.slice(start, end + 1);
    return new Response(chunk, {
      status: 206,
      headers: {
        ...baseHeaders,
        "Content-Range": `bytes ${start}-${end}/${totalSize}`,
        "Content-Length": String(chunk.byteLength),
      },
    });
  }

  return new Response(assetBuffer, {
    status: 200,
    headers: {
      ...baseHeaders,
      "Content-Length": String(totalSize),
    },
  });
}

export default {
  async fetch(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/hero_animation.mp4" && (request.method === "GET" || request.method === "HEAD")) {
      return serveVideoWithRangeSupport(request, env, ctx);
    }

    if (url.pathname === "/api/contact" && request.method === "POST") {
      try {
        const body = (await request.json()) as Record<string, any>;
        const { firstName, lastName, email, phone, details, source, honeypot, category, floors } = body;

        // 1. Bot spam protection (honeypot trap)
        if (honeypot) {
          return new Response(JSON.stringify({ success: true, message: "Inquiry received." }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }

        // 2. Validate mandatory fields
        if (!firstName || typeof firstName !== "string" || !firstName.trim()) {
          return new Response(JSON.stringify({ success: false, error: "First name is required." }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        if (!email || typeof email !== "string" || !email.trim()) {
          return new Response(JSON.stringify({ success: false, error: "Email address is required." }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
          return new Response(JSON.stringify({ success: false, error: "Please provide a valid email address." }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        // 3. Environment configuration
        const brevoApiKey = env.BREVO_API_KEY;
        const receiverEmail = env.CONTACT_RECEIVER_EMAIL || "info@globuselevators.com";
        const senderEmail = env.BREVO_SENDER_EMAIL || receiverEmail;
        const senderName = env.BREVO_SENDER_NAME || "Globus Elevators Web";

        if (!brevoApiKey) {
          console.error("[Brevo Error] Missing BREVO_API_KEY environment variable.");
          return new Response(
            JSON.stringify({
              success: false,
              error: "Email delivery service is currently not configured. Please contact us directly at " + receiverEmail,
            }),
            {
              status: 500,
              headers: { "Content-Type": "application/json" },
            }
          );
        }

        const cleanFirstName = firstName.trim();
        const cleanLastName = (lastName || "").toString().trim();
        const fullName = cleanLastName ? `${cleanFirstName} ${cleanLastName}` : cleanFirstName;
        const cleanPhone = (phone || "").toString().trim();
        const cleanCategory = (category || "").toString().trim();
        const cleanFloors = (floors || "").toString().trim();
        const cleanDetails = (details || "").toString().trim();
        const inquirySource = (source || "Website Consultation Form").toString().trim();
        const submissionTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }) + " (IST)";

        // 4. Construct Transactional Email Payload for Brevo API (v3)
        const emailPayload = {
          sender: {
            name: senderName,
            email: senderEmail,
          },
          to: [
            {
              email: receiverEmail,
              name: "Globus Elevators Team",
            },
          ],
          replyTo: {
            email: email.trim(),
            name: fullName,
          },
          subject: `[Lead Notification] ${fullName} - ${inquirySource}`,
          htmlContent: `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>New Inquiry Notification</title>
            </head>
            <body style="margin: 0; padding: 24px; background-color: #000000; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #ffffff;">
              <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #0a0a0a; border: 1px solid #262626; padding: 32px;">
                <tr>
                  <td>
                    <div style="border-bottom: 1px solid #262626; padding-bottom: 20px; margin-bottom: 28px;">
                      <span style="font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #888888; display: block; margin-bottom: 6px;">
                        Globus Elevators — Engineering Inquiries
                      </span>
                      <h1 style="margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.02em; color: #ffffff;">
                        New Technical Inquiry
                      </h1>
                    </div>

                    <table width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 28px;">
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; width: 140px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #737373;">
                          Source
                        </td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 15px; color: #ffffff; font-weight: 500;">
                          ${inquirySource}
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #737373;">
                          Client Name
                        </td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 15px; color: #ffffff; font-weight: 600;">
                          ${fullName}
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #737373;">
                          Email Address
                        </td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 15px; color: #ffffff;">
                          <a href="mailto:${email.trim()}" style="color: #ffffff; text-decoration: underline;">
                            ${email.trim()}
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #737373;">
                          Phone Number
                        </td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 15px; color: #ffffff;">
                          ${cleanPhone || "<span style='color: #555555;'>Not provided</span>"}
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #737373;">
                          Category
                        </td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 15px; color: #ffffff; font-weight: 500;">
                          ${cleanCategory || "General Inquiry"}
                        </td>
                      </tr>
                      ${
                        cleanFloors
                          ? `
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #737373;">
                          Floors / Stops
                        </td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 15px; color: #ffffff; font-weight: 500;">
                          ${cleanFloors}
                        </td>
                      </tr>
                      `
                          : ""
                      }
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #737373;">
                          Timestamp
                        </td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 13px; color: #a3a3a3;">
                          ${submissionTime}
                        </td>
                      </tr>
                      <tr>
                        <td colspan="2" style="padding-top: 20px;">
                          <span style="font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.15em; color: #737373; display: block; margin-bottom: 8px;">
                            Project Specifications / Notes
                          </span>
                          <div style="background-color: #141414; border: 1px solid #262626; padding: 16px; font-size: 14px; line-height: 1.6; color: #d4d4d4; white-space: pre-wrap;">
                            ${cleanDetails || "No additional specifications provided."}
                          </div>
                        </td>
                      </tr>
                    </table>

                    <div style="border-top: 1px solid #262626; padding-top: 16px; font-size: 11px; color: #525252; line-height: 1.5;">
                      Hit &quot;Reply&quot; in your email client to respond directly to ${email.trim()}.<br />
                      Generated via Globus Elevators Platform.
                    </div>
                  </td>
                </tr>
              </table>
            </body>
            </html>
          `,
          textContent: `
GLOBUS ELEVATORS — NEW INQUIRY

Source: ${inquirySource}
Client Name: ${fullName}
Email: ${email.trim()}
Phone: ${cleanPhone || "Not provided"}
Category: ${cleanCategory || "General Inquiry"}
Floors / Stops: ${cleanFloors || "Not specified"}
Time: ${submissionTime}

Project Specifications:
${cleanDetails || "No additional specifications provided."}

---
Generated by Globus Elevators web platform. Reply directly to this email to contact the client.
          `.trim(),
        };

        // 5. Send HTTP Request to Brevo v3 API
        const brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            accept: "application/json",
            "api-key": brevoApiKey,
            "content-type": "application/json",
          },
          body: JSON.stringify(emailPayload),
        });

        if (!brevoResponse.ok) {
          const errorData = (await brevoResponse.json().catch(() => null)) as Record<string, any>;
          console.error("[Brevo Error]", brevoResponse.status, errorData);
          return new Response(
            JSON.stringify({
              success: false,
              error: errorData?.message || "Failed to dispatch notification through Brevo.",
            }),
            {
              status: brevoResponse.status,
              headers: { "Content-Type": "application/json" },
            }
          );
        }

        return new Response(
          JSON.stringify({
            success: true,
            message: "Inquiry received. Our engineering team will contact you shortly.",
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }
        );
      } catch (error: unknown) {
        console.error("[Contact Exception]", error);
        return new Response(
          JSON.stringify({
            success: false,
            error: "An unexpected error occurred while processing your inquiry.",
          }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not found", { status: 404 });
  },
};
