import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import nodemailer from "nodemailer";
import sharp from "sharp";

const captchaCookieName = "leafio_contact_captcha";
const captchaLifetimeSeconds = 5 * 60;
const allowedCaptchaCharacters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const captchaGlyphs = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01111", "10000", "10000", "10111", "10001", "10001", "01111"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "10101", "01010"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  2: ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  3: ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  5: ["11111", "10000", "10000", "11110", "00001", "00001", "11110"],
  6: ["01110", "10000", "10000", "11110", "10001", "10001", "01110"],
  7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  9: ["01110", "10001", "10001", "01111", "00001", "00001", "01110"],
};

function getMailCredentials() {
  const email = process.env.SMTP_EMAIL?.trim();
  const appPassword = process.env.SMTP_APP_PASSWORD?.replace(/\s/g, "");

  if (!email || !appPassword) {
    return null;
  }

  return { email, appPassword };
}

function getEncryptionKey(email, appPassword) {
  return createHash("sha256")
    .update(`leafio-contact-captcha:${email}:${appPassword}`)
    .digest();
}

function encryptCaptcha(payload, key) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(payload), "utf8"),
    cipher.final(),
  ]);
  return Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString("base64url");
}

function decryptCaptcha(token, key) {
  const encrypted = Buffer.from(token, "base64url");
  if (encrypted.length <= 28) {
    throw new Error("Invalid CAPTCHA token");
  }

  const iv = encrypted.subarray(0, 12);
  const authTag = encrypted.subarray(12, 28);
  const ciphertext = encrypted.subarray(28);
  const decipher = createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(authTag);

  return JSON.parse(
    Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString(
      "utf8",
    ),
  );
}

async function renderCaptchaImage(captcha) {
  const characters = Array.from(captcha)
    .map((character, index) => {
      const x = 42 + index * 59;
      const rotation = index % 2 === 0 ? -5 : 5;
      const pixels = captchaGlyphs[character]
        .map((row, rowIndex) =>
          Array.from(row)
            .map((pixel, columnIndex) =>
              pixel === "1"
                ? `<rect x="${columnIndex * 5}" y="${rowIndex * 5}" width="5" height="5" rx="1"/>`
                : "",
            )
            .join(""),
        )
        .join("");

      return `<g transform="translate(${x - 12} 17) rotate(${rotation} 12 17)" fill="#355500">${pixels}</g>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="68" viewBox="0 0 320 68"><rect width="320" height="68" rx="8" fill="#ffffff"/><path d="M8 12L27 8M293 60L312 56M12 56L26 60M294 9L310 13" fill="none" stroke="#88BB00" stroke-opacity=".3" stroke-width="1.5"/>${characters}</svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function cleanHeaderText(value) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function invalidRequest(message) {
  return Response.json({ error: message }, { status: 400 });
}

export async function GET() {
  const credentials = getMailCredentials();
  if (!credentials) {
    return Response.json(
      { error: "Contact form email is not configured on the server." },
      { status: 503 },
    );
  }

  const captcha = Array.from({ length: 5 }, () =>
    allowedCaptchaCharacters.charAt(
      randomBytes(1)[0] % allowedCaptchaCharacters.length,
    ),
  ).join("");
  const token = encryptCaptcha(
    { answer: captcha, expiresAt: Date.now() + captchaLifetimeSeconds * 1000 },
    getEncryptionKey(credentials.email, credentials.appPassword),
  );

  const captchaImage = await renderCaptchaImage(captcha);
  const response = Response.json({ captchaImage });
  response.headers.set("Cache-Control", "no-store");
  response.headers.append(
    "Set-Cookie",
    `${captchaCookieName}=${token}; HttpOnly; SameSite=Strict; Path=/api/contact; Max-Age=${captchaLifetimeSeconds}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
  );
  return response;
}

export async function POST(request) {
  const credentials = getMailCredentials();
  if (!credentials) {
    return Response.json(
      { error: "Contact form email is not configured on the server." },
      { status: 503 },
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return invalidRequest("Please submit the form again.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return invalidRequest("Please submit the form again.");
  }

  const firstName = typeof body.firstName === "string" ? body.firstName.trim() : "";
  const lastName = typeof body.lastName === "string" ? body.lastName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const captchaAnswer =
    typeof body.captchaAnswer === "string"
      ? body.captchaAnswer.trim()
      : "";

  if (
    !firstName ||
    firstName.length > 80 ||
    !lastName ||
    lastName.length > 80 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !phone ||
    phone.length > 40 ||
    !subject ||
    subject.length > 120 ||
    !message ||
    message.length > 5000
  ) {
    return invalidRequest("Please check the form fields and try again.");
  }

  const token = request.cookies.get(captchaCookieName)?.value;
  if (!token) {
    return invalidRequest("Security check expired. Please try again.");
  }

  let captcha;
  try {
    captcha = decryptCaptcha(
      token,
      getEncryptionKey(credentials.email, credentials.appPassword),
    );
  } catch {
    return invalidRequest("Security check expired. Please try again.");
  }

  const expectedAnswer = Buffer.from((captcha.answer || "").toUpperCase());
  const submittedAnswer = Buffer.from(captchaAnswer.toUpperCase());
  if (
    captcha.expiresAt < Date.now() ||
    expectedAnswer.length !== submittedAnswer.length ||
    !expectedAnswer.length ||
    !timingSafeEqual(expectedAnswer, submittedAnswer)
  ) {
    return invalidRequest("Security check is incorrect or expired. Please try again.");
  }

  const senderName = cleanHeaderText(`${firstName} ${lastName}`);
  const escapedName = escapeHtml(senderName);
  const escapedSubject = escapeHtml(subject || "(no subject)");
  const escapedPhone = escapeHtml(phone || "(not provided)");
  const escapedEmail = escapeHtml(email);
  const escapedMessage = escapeHtml(message);
  const receivedAt = `${new Date().toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  })} UTC`;
  const escapedReceivedAt = escapeHtml(receivedAt);
  const plainText = [
    "LEAFIO WEBSITE CONTACT FORM",
    "A new message was received through the Leafio website.",
    "",
    `Name: ${senderName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
    "",
    `Received: ${receivedAt}`,
    "Source: Leafio website contact form",
    "Reply directly to this email to respond to the sender.",
  ].join("\n");
  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px 12px;background-color:#f1f5eb;font-family:Arial,Helvetica,sans-serif;color:#1f2933;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">New message received through the Leafio website contact form.</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;background-color:#4E6B01;color:#ffffff;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="font-size:20px;font-weight:700;letter-spacing:2px;">LEAFIO</td>
                    <td align="right"><span style="display:inline-block;padding:7px 10px;border-radius:20px;background-color:#DDEEC3;color:#4E6B01;font-size:11px;font-weight:700;letter-spacing:1px;">WEBSITE CONTACT</span></td>
                  </tr>
                </table>
                <h1 style="margin:24px 0 8px;font-size:25px;line-height:1.3;color:#ffffff;">New contact enquiry</h1>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#edf5df;">A visitor has sent a message through the Leafio website.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td width="50%" valign="top" style="padding:0 12px 20px 0;">
                      <p style="margin:0 0 6px;color:#667085;font-size:11px;font-weight:700;letter-spacing:1px;">NAME</p>
                      <p style="margin:0;color:#1f2933;font-size:15px;font-weight:600;">${escapedName}</p>
                    </td>
                    <td width="50%" valign="top" style="padding:0 0 20px 12px;">
                      <p style="margin:0 0 6px;color:#667085;font-size:11px;font-weight:700;letter-spacing:1px;">PHONE</p>
                      <p style="margin:0;color:#1f2933;font-size:15px;">${escapedPhone}</p>
                    </td>
                  </tr>
                  <tr>
                    <td width="50%" valign="top" style="padding:0 12px 20px 0;">
                      <p style="margin:0 0 6px;color:#667085;font-size:11px;font-weight:700;letter-spacing:1px;">EMAIL</p>
                      <p style="margin:0;font-size:15px;"><a href="mailto:${escapedEmail}" style="color:#4E6B01;text-decoration:underline;">${escapedEmail}</a></p>
                    </td>
                    <td width="50%" valign="top" style="padding:0 0 20px 12px;">
                      <p style="margin:0 0 6px;color:#667085;font-size:11px;font-weight:700;letter-spacing:1px;">SUBJECT</p>
                      <p style="margin:0;color:#1f2933;font-size:15px;">${escapedSubject}</p>
                    </td>
                  </tr>
                </table>
                <div style="margin-top:4px;padding:20px;border:1px solid #e6eddc;border-radius:12px;background-color:#F8FAF5;">
                  <p style="margin:0 0 10px;color:#4E6B01;font-size:12px;font-weight:700;letter-spacing:1px;">MESSAGE</p>
                  <p style="margin:0;color:#344054;font-size:15px;line-height:1.7;white-space:pre-wrap;">${escapedMessage.replace(/\n/g, "<br>")}</p>
                </div>
                <p style="margin:22px 0 0;color:#667085;font-size:12px;line-height:1.6;">Received ${escapedReceivedAt}<br>Source: Leafio website contact form</p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;border-top:1px solid #edf1e8;color:#667085;font-size:12px;line-height:1.6;">To respond, reply directly to this email. Your reply will go to ${escapedName}.</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: credentials.email,
      pass: credentials.appPassword,
    },
  });

  try {
    await transporter.sendMail({
      from: {
        name: "Leafio Website Contact Form",
        address: credentials.email,
      },
      to: credentials.email,
      replyTo: { name: senderName, address: email },
      subject: `New website enquiry | Leafio - ${senderName.slice(0, 100)}`,
      text: plainText,
      html,
    });
  } catch (error) {
    console.error("Contact form email could not be sent:", error);
    return Response.json(
      { error: "Your message could not be sent right now. Please try again later." },
      { status: 502 },
    );
  }

  const response = Response.json({ message: "Your message has been sent." });
  response.headers.append(
    "Set-Cookie",
    `${captchaCookieName}=; HttpOnly; SameSite=Strict; Path=/api/contact; Max-Age=0${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
  );
  return response;
}
