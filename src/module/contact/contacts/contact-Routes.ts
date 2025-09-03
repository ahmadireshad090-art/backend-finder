import { Router } from "express";
import { sendContactMessage } from "./contact-Controller";
import { validateContact } from "./contact-Validator";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Contact
 *   description: Contact form submission
 */

/**
 * @swagger
 * /contact:
 *   post:
 *     summary: Send a message via contact form
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - message
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: johndoe@example.com
 *               subject:
 *                 type: string
 *                 example: Inquiry about events
 *               message:
 *                 type: string
 *                 example: Hello, I want to know more about your events.
 *     responses:
 *       200:
 *         description: Message sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Message sent successfully!
 *       500:
 *         description: Error sending message
 */
router.post("/", validateContact, sendContactMessage);

export default router;
