import e from "express";
import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
import auth from "./middleware/auth";
const app: Application = express();
// const port = 5000;

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use(logger)

//createUser
app.use("/api/v1/users", userRoute);
app.use("/api/v1/profiles", profileRoute);
app.use("/api/v1/auth", authRoute);

app.get("/", (req: Request, res: Response) => {
  //   console.log(req);
  //   res.send("This is root route");
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "PH",
  });
});

// put a single users

// delete user
// app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;

//     const result = await pool.query(
//       `
//       DELETE FROM users WHERE id=$1
//       `,
//       [id],
//     );
//     // console.log(result);

//     if (result.rowCount === 0) {
//       res.status(404).json({
//         success: true,
//         message: "User not found",
//         // data: result.rows[0],
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "User deleted successfully",
//       // data: result.rows[0],
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: error?.message,
//       error: error,
//     });
//   }
// });

export default app;

// # Postgres — your database connection
// DATABASE_URL="postgresql://neondb_owner:npg_nfgh4sY6mFcM@ep-flat-lake-bez65i4q.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
// DATABASE_URL_POOLED="postgresql://neondb_owner:npg_nfgh4sY6mFcM@ep-flat-lake-bez65i4q-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
