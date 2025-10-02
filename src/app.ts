import express, { Application, Request, Response } from "express";
import { userRouter } from "./modules/orders/user.routes";
import cors from "cors";

const app: Application = express();
app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("User Service is running");
});

app.use("/api/users", userRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`User Service is running on port ${PORT}`);
});