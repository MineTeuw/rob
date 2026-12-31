import type { Metadata } from "next";
import Link from "next/link";
import s from "./terms.module.css";

export const metadata: Metadata = {
  title: { absolute: "Terms of Service & Refund Policy | RobRunCheats - robruncheats.top" },
  description:
    "Read the RobRunCheats Terms of Service, including our refund policy, product usage, software licensing, purchases, downtime compensation and support policies.",
};

const toc = [
  { id: "general", label: "General conditions" },
  { id: "usage", label: "Product usage" },
  { id: "payments", label: "Purchases & payments" },
  { id: "refunds", label: "Refund policy" },
  { id: "downtime", label: "Downtime & compensation" },
  { id: "lifetime", label: "Lifetime products" },
  { id: "eula", label: "Software license" },
  { id: "warranty", label: "Disclaimer of warranties" },
  { id: "liability", label: "Limitation of liability" },
  { id: "privacy", label: "Privacy" },
  { id: "changes", label: "Changes to these terms" },
  { id: "termination", label: "Suspension & termination" },
  { id: "contact", label: "Contact" },
];

export default function TermsOfServicePage() {
  return (
    <main id="main">
      <div id="ipsLayout_mainArea">
        {/* Keeps the theme's main-area wrapper from constraining this full-bleed page. */}
        <div className="wrap" hidden aria-hidden="true" />
        <div className={s.terms} id="dc-terms">
          <div className={s.wrap}>
            <nav className={s.crumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Terms of Service</span>
            </nav>

            <header className={s.hero}>
              <h1>
                Terms of <span>Service.</span>
              </h1>
              <p>
                These terms govern your purchases and use of RobRunCheats products and
                services. Please read them carefully before purchasing.
              </p>
              <p className={s.date}>Last updated December 15, 2026</p>
            </header>

            <div className={s.layout}>
              <aside className={s.toc}>
                <nav aria-label="Terms of Service contents">
                  <h2>On this page</h2>
                  <ul>
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`}>{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>

              <article className={s.card} aria-label="Terms of Service">
                <section className={s.section} id="general">
                  <h2>General conditions</h2>
                  <p>
                    These terms apply to all purchases and use of RobRunCheats products and
                    services.
                  </p>
                  <p>
                    By purchasing our products or using our services, you agree to these terms. You
                    must be legally capable of entering into this agreement or have any legally
                    required consent from a parent or guardian. You agree to provide accurate
                    information and keep your account credentials and license keys secure.
                  </p>
                </section>

                <section className={s.section} id="usage">
                  <h2>Product usage</h2>
                  <p>
                    Licenses are provided for individual use, unless you have been explicitly
                    authorized under a separate reseller agreement. You may not:
                  </p>
                  <ul>
                    <li>Share, sell or transfer your account or license without authorization.</li>
                    <li>
                      Distribute or leak proprietary files, license keys or confidential materials.
                    </li>
                    <li>Tamper with our software, authentication or licensing systems.</li>
                    <li>Use our services for unlawful activity, fraud, or to harm others.</li>
                    <li>Use threats, harassment or abuse against staff or other customers.</li>
                  </ul>
                  <p>
                    You are responsible for checking the product description, compatibility
                    requirements and <Link href="/status">product status</Link> before purchasing.
                    If you are unsure about compatibility, contact our support team first.
                  </p>
                </section>

                <section className={s.section} id="payments">
                  <h2>Purchases &amp; payments</h2>
                  <p>
                    Prices, license durations and applicable charges are displayed before payment.
                    You must use a payment method you are authorized to use. Digital products are
                    generally delivered automatically once payment has been confirmed.
                  </p>
                  <p>
                    We may decline or cancel orders for suspected fraud, payment failure, pricing
                    errors or other legitimate reasons. If a paid order is canceled by us and cannot
                    be fulfilled, we will provide the appropriate remedy in accordance with
                    applicable law.
                  </p>
                  <p>
                    If you believe a payment or order is incorrect, we encourage you to contact
                    support so we can investigate. Nothing in these terms prevents you from
                    exercising legitimate payment dispute or consumer protection rights.
                  </p>
                </section>

                <section className={s.section} id="refunds">
                  <h2>Refund policy</h2>
                  <div className={s.notice}>
                    <p>
                      <strong>
                        All sales are final. We do not offer refunds as a standard policy, except
                        where required by applicable law.
                      </strong>
                    </p>
                  </div>
                  <p>Our products are digitally delivered. We generally do not issue refunds for:</p>
                  <ul>
                    <li>Changes of mind or accidental purchases.</li>
                    <li>Unused license time or a decision to stop using the product.</li>
                    <li>Purchasing the wrong product or license duration.</li>
                    <li>
                      Incompatibility with a system that does not meet the stated requirements.
                    </li>
                  </ul>
                  <p>
                    <strong>Technical issues:</strong> If a product is not functioning as advertised,
                    please open a support ticket and provide your order details and an explanation of
                    the issue. Our team will work with you to diagnose and resolve the problem.
                  </p>
                  <p>
                    If we determine that an issue with our product cannot be resolved, we may approve
                    a full or partial refund on a case-by-case basis at our discretion, or offer
                    another appropriate resolution. Discretionary refunds are not guaranteed.
                  </p>
                  <p>
                    This policy does not exclude any remedies, cancellation rights or refunds you
                    are entitled to under applicable consumer protection laws.
                  </p>
                </section>

                <section className={s.section} id="downtime">
                  <h2>Downtime &amp; compensation</h2>
                  <p>
                    Our products may experience temporary interruptions arising from software
                    updates, game updates, maintenance, security issues, infrastructure outages or
                    development work. Continuous availability is not guaranteed.
                  </p>
                  <p>
                    License extensions, pauses, replacement access and other discretionary
                    compensation may be provided where appropriate. The type and amount of
                    discretionary compensation are determined by RobRunCheats. Any mandatory consumer
                    remedies remain unaffected.
                  </p>
                  <p>
                    Current availability and recent updates can be found on our{" "}
                    <Link href="/status">status page</Link>. Status labels describe our current
                    assessment and are not guarantees of future performance.
                  </p>
                </section>

                <section className={s.section} id="lifetime">
                  <h2>Lifetime products</h2>
                  <p>
                    Where a product is explicitly offered as a Lifetime license, &ldquo;Lifetime&rdquo;
                    refers to the commercial operating life of that specific product, not the
                    lifetime of the customer or the game.
                  </p>
                  <p>
                    Lifetime licenses do not guarantee perpetual operation, updates, compatibility
                    or replacement products. If a product is permanently discontinued, access may
                    end, subject to the purchase terms and any remedies required by applicable law.
                  </p>
                </section>

                <section className={s.section} id="eula">
                  <h2>Software license</h2>
                  <p>
                    Purchasing a product grants a limited, non-exclusive license to use the
                    applicable software for the purchased duration in accordance with these terms.
                    You are purchasing access to the software, not ownership of it.
                  </p>
                  <p>
                    All software, branding, designs, and intellectual property remain the property of
                    RobRunCheats or its respective licensors. Except where expressly permitted by law
                    or written agreement, you may not reproduce, redistribute, commercially exploit,
                    reverse engineer, decompile, modify, sublicense or create derivative works of our
                    proprietary software.
                  </p>
                </section>

                <section className={s.section} id="warranty">
                  <h2>Disclaimer of warranties</h2>
                  <p>
                    To the extent permitted by applicable law, our software and services are supplied
                    &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; We do not guarantee continuous
                    operation, universal compatibility, or future availability.
                  </p>
                  <p>
                    We are not affiliated with or endorsed by any game developer or publisher.
                    Nothing in this section excludes any warranty or product-conformity rights that
                    cannot lawfully be excluded.
                  </p>
                </section>

                <section className={s.section} id="liability">
                  <h2>Limitation of liability</h2>
                  <p>
                    To the extent permitted by applicable law, RobRunCheats is not responsible for
                    indirect or consequential losses arising from the use of our products or
                    services.
                  </p>
                  <p>
                    Nothing in these terms limits liability for fraud, intentional misconduct, or any
                    other liability that cannot be limited or excluded by law. Your statutory rights
                    remain unaffected.
                  </p>
                </section>

                <section className={s.section} id="privacy">
                  <h2>Privacy</h2>
                  <p>
                    We use information necessary to administer accounts, process orders, provide
                    support, manage licenses, protect our services and comply with legal obligations.
                    Third-party payment providers may process payment information according to their
                    own policies.
                  </p>
                  <p>
                    If you have questions about your personal information or wish to exercise
                    applicable privacy rights, contact us through the support center. Requests are
                    handled subject to applicable legal requirements.
                  </p>
                </section>

                <section className={s.section} id="changes">
                  <h2>Changes to these terms</h2>
                  <p>
                    We may update these terms to reflect changes in our products, business practices
                    or legal requirements. The revised version will be published on this page with
                    an updated date.
                  </p>
                  <p>
                    Material changes will be communicated where required by law and will not
                    retroactively remove rights associated with an existing purchase. Continued use
                    after the changes take effect is subject to the revised terms to the extent
                    permitted by law.
                  </p>
                </section>

                <section className={s.section} id="termination">
                  <h2>Suspension &amp; termination</h2>
                  <p>
                    We may suspend or revoke access for material violations of these terms, license
                    abuse, unauthorized distribution, fraud, or legitimate security concerns.
                    Immediate suspension may be necessary to protect our services or other customers.
                  </p>
                  <p>
                    If you believe that your access has been restricted in error, contact support for
                    review. Any suspension or termination is subject to applicable law, including your
                    rights relating to paid access and refunds.
                  </p>
                  <p>
                    Nothing in these terms prevents customers from sharing honest reviews or
                    feedback.
                  </p>
                </section>

                <section className={s.section} id="contact">
                  <h2>Contact</h2>
                  <p>
                    For questions about purchases, billing, product issues or these terms, please
                    include your order reference when requesting assistance with a purchase.
                  </p>
                </section>
              </article>
            </div>

            <footer className={s.bottom}>
              <span>© 2026 RobRunCheats</span>
              <a href="#dc-terms">Back to top ↑</a>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
