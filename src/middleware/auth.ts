import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
const auth = (...roles: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    //   console.log("This is protected route!");
    // console.log(req.headers.authorization);
    console.log(roles)

    // 1 -> Check if the token exists
    // 2 -> Verify Token
    // 3 -> Check if the user exists
    // 4 -> IS the user status active

    const token = req.headers.authorization;
    // console.log(result);
    if (!token) {
      res.status(401).json({
        success: false,
        message: "Unauthorize access!!",
      });
    }
    const decode = jwt.verify(token as string, config.jwt_secret) as JwtPayload;
    // console.log(decode);
    const user = await pool.query(
      `
    SELECT * FROM users WHERE email=$1
    `,
      [decode.email],
    );

    if (user.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    if (!user.rows[0].is_active) {
      res.status(403).json({
        success: false,
        message: "Forbidden!!",
      });
    }
    // console.log(user.rows[0]);
    req.user = decode;
    console.log(req);
    next();
  };
};
export default auth;

// 9-6: RBAC System Implementation Part-1
