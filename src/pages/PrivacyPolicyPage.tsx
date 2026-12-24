import React from "react";
import Layout from "@/components/Layout";
import PageHeader from "@/layouts/components/PageHeader";

const PrivacyPolicyPage: React.FC = () => {
  return (
    <Layout title="Privacy Policy - Avenza Innovation Solutions">
      <PageHeader
        title="Privacy Policy"
        subtitle="Privacy Policy for Avenza Innovation Solutions (avenzainnovationsolutions.com)."
      />
      <section className="section-sm">
        <div className="container">
          <div className="row justify-center">
            <div className="lg:col-10">
              <div className="content">
                <h4>Overview</h4>
                <p>
                  Avenza Innovation Solutions ("we," "our," or "us") respects
                  your privacy and is committed to protecting the personal and
                  business information you share with us through{" "}
                  <a href="https://avenzainnovationsolutions.com">
                    avenzainnovationsolutions.com
                  </a>
                  .
                </p>

                <h4>Information We Collect</h4>
                <p>
                  When you request a consultation, submit a contact form, or
                  subscribe to our technical resources, we may collect your
                  name, business email address, phone number, company name, and
                  project details. We also collect standard technical telemetry
                  to maintain site reliability and security.
                </p>

                <h4>How We Use & Protect Your Data</h4>
                <p>
                  We use the information you provide solely to respond to
                  inquiries, deliver IT consulting and engineering services,
                  improve our platform, and communicate relevant updates. We
                  apply industry-standard encryption, access controls, and
                  Zero-Trust security practices to safeguard all client and
                  visitor data. We never sell your personal information to third
                  parties.
                </p>

                <h4>Policy Updates & Contact</h4>
                <p>
                  We may update this Privacy Policy periodically as our services
                  or applicable regulations evolve. For questions, please contact
                  us at{" "}
                  <a href="mailto:contact@avenzainnovationsolutions.com">
                    contact@avenzainnovationsolutions.com
                  </a>{" "}
                  or{" "}
                  <a href="mailto:info@avenzainnovationsolutions.com">
                    info@avenzainnovationsolutions.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicyPage;
