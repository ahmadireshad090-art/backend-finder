import { Request, Response } from "express";
import * as contactService from "./contact-Service";

export const sendContactMessage = async (req: Request, res: Response) => {
  try {
    await contactService.sendemail(req, res);
  } catch (err) {
    res.status(500).json({ error: "Error sending message" });
  }
};
