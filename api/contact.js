
"use strict";

module.exports = async (req, res) => {
    // Allow POST requests only
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed."
        });
    }

    try {
        const { name, phone, message, consent } = req.body || {};

        // Validate required fields
        if (
            !name?.trim() ||
            !phone?.trim() ||
            !message?.trim() ||
            consent !== true
        ) {
            return res.status(400).json({
                success: false,
                message: "Please complete all required fields."
            });
        }

        // Limit input lengths
        if (
            name.length > 100 ||
            phone.length > 30 ||
            message.length > 3000
        ) {
            return res.status(400).json({
                success: false,
                message: "Your submitted information is too long."
            });
        }

        // Read environment variables
        const apiKey = process.env.RESEND_API_KEY;
        const recipient = process.env.CONTACT_TO_EMAIL;

        if (!apiKey || !recipient) {
            console.error("Contact form environment variables are missing.");

            return res.status(500).json({
                success: false,
                message: "The service is temporarily unavailable."
            });
        }

        // Escape HTML to prevent injection
        const escapeHTML = (value) =>
            String(value).replace(/[&<>"']/g, character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[character]);

        const safeName = escapeHTML(name.trim());
        const safePhone = escapeHTML(phone.trim());
        const safeMessage = escapeHTML(message.trim());

        // Send email through Resend
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: "Anvarcoder Website <contact@anvarcoder.uz>",
                to: [recipient],
                subject: `New portfolio message from ${name.trim()}`,
                html: `
                    <h2>New Contact Form Submission</h2>

                    <p><strong>Name:</strong> ${safeName}</p>

                    <p><strong>Phone:</strong> ${safePhone}</p>

                    <p><strong>Message:</strong></p>

                    <p>${safeMessage.replace(/\n/g, "<br>")}</p>
                `,
                text: `
New Contact Form Submission

Name: ${name.trim()}
Phone: ${phone.trim()}

Message:
${message.trim()}
                `
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error("Resend API error:", error);

            return res.status(502).json({
                success: false,
                message: "Unable to send your message. Please try again."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Your message has been sent successfully."
        });

    } catch (error) {
        console.error("Contact form error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again later."
        });
    }
};
