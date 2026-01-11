import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

//read the token from reequest
//check if token is valid
export const authMiddleware = async (req, res, next) => {
  console.log("Auth middleware placeholder");
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1]; //[Bearer, token]
  } else if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return res.status(401).json({ error: "Not authorized, no token" });
  }

  try {
    //verify the token is correct and extract trhe user id
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      return res.status(401).json({ error: "Not authorized, user not found" });
    }
    req.user = user; //attach user to request object
    next();
  } catch (error) {
    return res.status(401).json({ error: "Not authorized, token failed" });
  }
};
