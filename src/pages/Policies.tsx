import React from "react";
import { PageTransition } from "../components/PageTransition";

export const Policies: React.FC = () => (
  <PageTransition>
    <div className="max-w-4xl mx-auto px-6 py-16 text-left">
      <h1 className="font-heading text-4xl sm:text-5xl text-cacao font-medium mb-10">Ordering and policies</h1>
      <div className="space-y-10 text-sm text-cacao/70 leading-relaxed">
        <section>
          <h2 className="font-heading text-2xl font-bold text-cacao mb-3">Ordering and payment</h2>
          <p>The website prepares an email order request. An order is not accepted until Vibing Mantra confirms product availability, delivery details, the final amount, and payment instructions by email. The website does not collect card or bank details.</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-bold text-cacao mb-3">Shipping and returns</h2>
          <p>Displayed shipping is ₹99 below ₹1499 and free from ₹1499. Estimated dispatch and delivery times are confirmed before payment. If an item arrives damaged or incorrect, email care@vibingmantra.com promptly with the order details and photographs. Contact the team before returning any item so eligibility and instructions can be confirmed.</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-bold text-cacao mb-3">Privacy</h2>
          <p>The cart and saved-product list are stored only in this browser. Contact, newsletter, and order actions open an email draft; information is sent only when you choose to send that email and is then handled by your email provider and Vibing Mantra. This storefront does not provide accounts or store payment details.</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-bold text-cacao mb-3">Product information</h2>
          <p>Wellness and ritual descriptions are for ambience and personal practice, not medical diagnosis or treatment. Product availability, materials, pricing, and delivery estimates are subject to confirmation before an order is accepted.</p>
        </section>
      </div>
    </div>
  </PageTransition>
);
