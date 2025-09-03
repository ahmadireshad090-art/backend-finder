import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import userRoutes from "./module/auth/auth-route";
import eventRoutes from "./module/event/event-route";
import contactRoutes from "./module/contact/contacts/contact-Routes";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/users", userRoutes);
app.use("/events", eventRoutes);
app.use("/contact", contactRoutes);

export default app;
