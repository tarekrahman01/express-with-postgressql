import { pool } from "../../db";

const createUserIntoDB = async (payload: any) => {
  const { name, email, password, age } = payload;
  //   console.log(password);

  const result = await pool.query(
    `
  INSERT INTO users (name,email,password,age) VALUES
  ($1,$2,$3,$4) RETURNING *
    `,
    [name, email, password, age],
  );
  // console.log(result);
  return result
};
export const userService = {
  createUserIntoDB,
};
