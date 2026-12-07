import { verifyToken } from "../utils/token.js";

export function requireAuth(req, res, next) {
  const authorization = req.headers.authorization || "";
  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Authentication is required." });
  }

  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ message: "Your session is invalid or has expired. Please log in again." });
  }

  req.auth = { userId: Number(payload.sub), role: payload.role };
  return next();
}

export function requireTeacher(req, res, next) {
  if (req.auth?.role !== "TEACHER") {
    return res.status(403).json({ message: "This action is available to teachers only." });
  }
  return next();
}
