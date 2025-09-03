import { Request, Response } from "express";
import * as contactService from "./contact-Service";

export const sendContactMessage = async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;

  try {
    await contactService.sendEmail(name, email, subject, message);
    res.status(200).json({ message: "Message sent successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Error sending message" });
  }
};
