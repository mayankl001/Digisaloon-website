import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import * as nodemailer from "nodemailer";
import * as cors from "cors";

admin.initializeApp();

const corsHandler = cors({ origin: true });

// Email configuration - using Gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER || "digisaloon05@gmail.com",
    pass: process.env.GMAIL_PASSWORD, // Set this in Firebase Console
  },
});

export const sendWaitlistEmail = functions.https.onRequest(
  (request, response) => {
    corsHandler(request, response, async () => {
      // Only allow POST requests
      if (request.method !== "POST") {
        response.status(405).send("Method Not Allowed");
        return;
      }

      try {
        const { email, type } = request.body;

        if (!email) {
          response.status(400).send({ error: "Email is required" });
          return;
        }

        // Save to Firestore
        await admin.firestore().collection("waitlist").add({
          email,
          type: type || "customer",
          timestamp: admin.firestore.FieldValue.serverTimestamp(),
        });

        // Send email to admin
        const mailOptions = {
          from: process.env.GMAIL_USER || "digisaloon05@gmail.com",
          to: "digisaloon05@gmail.com",
          subject: `New ${type === "salon" ? "Partner" : "Waitlist"} Signup - DigiSaloon`,
          html: `
            <h2>New Signup!</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Type:</strong> ${type === "salon" ? "Salon Partner" : "Customer"}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
            <hr/>
            <p>Someone just signed up for DigiSaloon!</p>
          `,
        };

        await transporter.sendMail(mailOptions);

        response.status(200).json({
          success: true,
          message: "Email sent successfully",
        });
      } catch (error) {
        console.error("Error:", error);
        response.status(500).json({
          error: "Failed to process request",
          details: error instanceof Error ? error.message : "Unknown error",
        });
      }
    });
  }
);

export const sendContactEmail = functions.https.onRequest(
  (request, response) => {
    corsHandler(request, response, async () => {
      if (request.method !== "POST") {
        response.status(405).send("Method Not Allowed");
        return;
      }

      try {
        const { email, name, message, phone } = request.body;

        if (!email || !message) {
          response.status(400).send({ error: "Email and message are required" });
          return;
        }

        // Send email
        const mailOptions = {
          from: process.env.GMAIL_USER || "digisaloon05@gmail.com",
          to: "digisaloon05@gmail.com",
          subject: `New Contact Form Submission - DigiSaloon`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name || "N/A"}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || "N/A"}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, "<br>")}</p>
            <hr/>
            <p><em>Reply to this email to respond to the user</em></p>
          `,
        };

        await transporter.sendMail(mailOptions);

        response.status(200).json({
          success: true,
          message: "Message sent successfully",
        });
      } catch (error) {
        console.error("Error:", error);
        response.status(500).json({
          error: "Failed to send message",
          details: error instanceof Error ? error.message : "Unknown error",
        });
      }
    });
  }
);
