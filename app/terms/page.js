
import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Operation Reconnect",
  description:
    "Terms and conditions for using the Operation Reconnect website and purchasing our resources and programs.",
};

export default function TermsPage() {
  return (
    <main
      style={{
        maxWidth: "850px",
        margin: "0 auto",
        padding: "70px 24px 100px",
        color: "#202020",
        lineHeight: 1.75,
      }}
    >
      <Link
        href="/"
        style={{
          color: "#555",
          textDecoration: "none",
          fontSize: "14px",
        }}
      >
        ← Back to home
      </Link>

      <h1 style={{ fontSize: "42px", marginTop: "35px", marginBottom: "10px" }}>
        Terms & Conditions
      </h1>

      <p style={{ color: "#777", fontSize: "14px" }}>
        Last updated: 10 December 2026
      </p>

      <p>
        Welcome to Operation Reconnect. These Terms & Conditions apply to
        your use of our website, resources, products, programs and services.
        By accessing our website or placing an order, you agree to these terms.
      </p>

      <h2>1. About Operation Reconnect</h2>
      <p>
        Operation Reconnect is an Australian youth-led initiative focused on
        helping people build stronger connections, friendships, communication
        skills and communities.
      </p>
      <p>
        References to "we", "us" or "our" mean Operation Reconnect.
        References to "you" mean anyone using our website or purchasing our
        products or services.
      </p>

      <h2>2. Using our website</h2>
      <p>
        You agree to use this website lawfully and respectfully. You must not:
      </p>
      <ul>
        <li>Use the website for unlawful or fraudulent purposes.</li>
        <li>Attempt to interfere with the website's security or operation.</li>
        <li>Copy, misuse or redistribute our content without permission.</li>
        <li>Use our website in a way that could harm other users.</li>
      </ul>

      <h2>3. Intellectual property</h2>
      <p>
        Unless otherwise stated, the Operation Reconnect name, branding,
        written content, videos, designs, activities, CONNECTED. cards,
        resources and other materials belong to Operation Reconnect or are
        used with permission.
      </p>
      <p>
        Purchasing a resource gives you permission to use it for the purpose
        described in its product listing. It does not transfer ownership
        of the intellectual property.
      </p>
      <p>
        Unless we provide written permission, you must not resell, publicly
        distribute, reproduce, upload or commercially exploit our resources.
      </p>
      <p>
        Schools purchasing resources may use them within their organisation
        for the intended educational purposes. They must not redistribute
        or resell the materials outside the agreed use.
      </p>

      <h2>4. Products, orders and pricing</h2>
      <p>
        Product descriptions, inclusions and prices are displayed on our
        website and may change from time to time.
      </p>
      <p>
        Submitting an enquiry or invoice request does not automatically
        guarantee an order. Orders are subject to confirmation by
        Operation Reconnect.
      </p>
      <p>
        Where payment is arranged by invoice, the applicable payment
        instructions and due date will be provided on the invoice.
      </p>
      <p>
        Any delivery costs, additional charges or conditions will be
        communicated before an order is finalised.
      </p>

      <h2>5. Cancellations, refunds and Australian Consumer Law</h2>
      <p>
        If you need to cancel or change an order, please contact us as soon
        as possible. We will discuss reasonable options based on the
        circumstances and the stage of the order.
      </p>
      <p>
        Nothing in these terms excludes, restricts or modifies any rights
        or remedies you may have under the Australian Consumer Law or other
        applicable laws.
      </p>
      <p>
        Where a product or service has a problem, you may be entitled to
        a repair, replacement, refund or another remedy under Australian
        Consumer Law, depending on the circumstances.
      </p>

      <h2>6. Workshops and school programs</h2>
      <p>
        Operation Reconnect may provide workshops, webinars, presentations,
        school programs and other educational experiences.
      </p>
      <p>
        Schools and organisations are responsible for arranging appropriate
        supervision, permissions, facilities and student support during
        in-person activities.
      </p>
      <p>
        Schools should communicate any relevant accessibility, participation
        or safety requirements before an activity takes place.
      </p>
      <p>
        Program dates, delivery arrangements and inclusions will be agreed
        with the relevant school or organisation.
      </p>

      <h2>7. Educational information</h2>
      <p>
        Our resources and programs are designed for educational and
        community-building purposes. They are not a substitute for
        professional medical, psychological, counselling or other
        specialist services.
      </p>

      <h2>8. Third-party websites and services</h2>
      <p>
        Our website may contain links to third-party websites or services.
        We do not control those websites and are not responsible for their
        content, availability or privacy practices.
      </p>
      <p>
        Your use of third-party services may be subject to their own
        terms and policies.
      </p>

      <h2>9. Website availability and liability</h2>
      <p>
        We aim to keep our website accurate and available, but we cannot
        guarantee uninterrupted access or that all information will always
        be error-free.
      </p>
      <p>
        To the extent permitted by law, we are not responsible for losses
        arising from circumstances outside our reasonable control or from
        inappropriate use of our website or resources.
      </p>
      <p>
        Nothing in these terms excludes liability that cannot legally be
        excluded, including rights and guarantees under Australian
        Consumer Law.
      </p>

      <h2>10. Changes to these terms</h2>
      <p>
        We may update these Terms & Conditions from time to time. The
        latest version will be published on this page with an updated
        revision date.
      </p>

      <h2>11. Governing law</h2>
      <p>
        These terms are governed by the laws of Victoria, Australia,
        and applicable Commonwealth laws.
      </p>

      <h2>12. Contact us</h2>
      <p>
        If you have questions about these Terms & Conditions, please contact:
      </p>
      <p>
        <strong>Operation Reconnect</strong>
        <br />
        Email:{" "}
        <a href="mailto:operationreconnecthp@gmail.com">
          operationreconnecthp@gmail.com
        </a>
        <br />
        Website:{" "}
        <a href="https://operation-reconnect.com">
          operation-reconnect.com
        </a>
      </p>

      <hr style={{ margin: "45px 0 20px", borderColor: "#e5e5e5" }} />

      <p style={{ fontSize: "13px", color: "#777" }}>
        © {new Date().getFullYear()} Operation Reconnect. All rights reserved.
      </p>
    </main>
  );
}
