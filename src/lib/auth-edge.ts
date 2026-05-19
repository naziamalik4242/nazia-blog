/** Edge-safe session verification for middleware (Web Crypto). */

function getSecret(): string {
  return process.env.ADMIN_SECRET ?? "nazia-style-secret-change-me";
}

function decodeBase64Url(str: string): string {
  const pad = "=".repeat((4 - (str.length % 4)) % 4);
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/") + pad;
  return atob(base64);
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

export async function verifyAdminSessionTokenEdge(
  token: string | undefined
): Promise<boolean> {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(getSecret()),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      hexToBytes(sig),
      encoder.encode(payload)
    );
    if (!valid) return false;

    const data = JSON.parse(decodeBase64Url(payload)) as {
      role?: string;
      exp?: number;
    };
    return data.role === "admin" && !!data.exp && Date.now() <= data.exp;
  } catch {
    return false;
  }
}
