import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  quote: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.string().email("Valid email is required"),
          location: z.string().min(1, "Location is required"),
          lotSize: z.string().min(1, "Lot size is required"),
          domeMix: z.string(),
          brief: z.string().min(1, "Brief is required"),
        })
      )
      .mutation(async ({ input }) => {
        const apiKey = process.env.RESEND_API_KEY;
        const recipientEmail = process.env.RESEND_TO_EMAIL || "delivered@resend.dev";
        const senderEmail = process.env.RESEND_FROM_EMAIL || "Superadobe Dome Explorer <onboarding@resend.dev>";

        if (!apiKey) {
          console.log("[Quote] Received submission (RESEND_API_KEY not configured):", input);
          return {
            success: true,
            mode: "simulated",
            message: "Quote brief received successfully! (Note: RESEND_API_KEY is not configured in settings, so this was logged locally. Add RESEND_API_KEY and RESEND_TO_EMAIL in Project Settings -> Secrets to receive live emails via Resend.)",
          };
        }

        try {
          const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              from: senderEmail,
              to: [recipientEmail],
              reply_to: input.email,
              subject: `New Dome Quote Brief from ${input.name} (${input.location})`,
              html: `
                <h2>New Superadobe Dome Quote Inquiry</h2>
                <p><strong>Name:</strong> ${input.name}</p>
                <p><strong>Email:</strong> ${input.email}</p>
                <p><strong>Location:</strong> ${input.location}</p>
                <p><strong>Lot Size:</strong> ${input.lotSize}</p>
                <p><strong>Dome Mix:</strong> ${input.domeMix}</p>
                <h3>Project Brief:</h3>
                <p>${input.brief.replace(/\n/g, "<br>")}</p>
              `,
            }),
          });

          if (!res.ok) {
            const errText = await res.text();
            throw new Error(`Resend API error: ${errText}`);
          }

          const data = await res.json();
          return {
            success: true,
            mode: "resend",
            data,
            message: `Quote brief successfully sent via Resend to ${recipientEmail}!`,
          };
        } catch (error: any) {
          console.error("[Quote] Resend submission failed:", error);
          throw new Error(error.message || "Failed to send quote inquiry via email service.");
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
