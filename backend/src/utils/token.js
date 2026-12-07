import { createHmac, timingSafeEqual } from "node:crypto";

const TOKEN_LIFETIME_SECONDS = 60 * 60 * 8;

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 characters.");
  }
  return secret;
}

function encode(value) {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}

function sign(value) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export function createToken(user) {
  const now = Math.floor(Date.now() / 1000);
  const payload = encode({
    sub: user.id,
    role: user.role,
    iat: now,
    exp: now + TOKEN_LIFETIME_SECONDS,
  });
  const content = `aura.${payload}`;
  return `${content}.${sign(content)}`;
}

export function verifyToken(token) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3 || parts[0] !== "aura") return null;

  const content = `${parts[0]}.${parts[1]}`;
  const expected = Buffer.from(sign(content));
  const actual = Buffer.from(parts[2]);

  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (!payload.sub || !payload.exp || payload.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
