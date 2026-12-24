import React from "react";
import Layout from "@/components/Layout";
import PageHeader from "@/layouts/components/PageHeader";

const TermsPage: React.FC = () => {
  return (
    <Layout title="Terms and Conditions - Avenza Innovation Solutions">
      <PageHeader
        title="Terms and Conditions"
        subtitle="Terms and Conditions for Avenza Innovation Solutions (avenzainnovationsolutions.com)."
      />
      <section className="section-sm">
        <div className="container">
          <div className="row justify-center">
            <div className="lg:col-10">
              <div className="content">
                <h4>Acceptance of Terms</h4>
                <p>
                  By accessing or using{" "}
                  <a href="https://avenzainnovationsolutions.com">
                    avenzainnovationsolutions.com
                  </a>{" "}
                  and any related IT consulting, software engineering, cloud, or
                  managed services provided by Avenza Innovation Solutions, you
                  agree to be bound by these Terms and Conditions.
                </p>

                <h4>Services & Intellectual Property</h4>
                <p>
                  All custom software development, cloud architecture,
                  cybersecurity assessments, and managed IT engagements are
                  governed by a separate Master Services Agreement (MSA) or
                  Statement of Work (SOW). Unless otherwise specified in a
                  signed SOW, all website content, branding, trademarks, and
                  proprietary frameworks remain the intellectual property of
                  Avenza Innovation Solutions.
                </p>

                <h4>Confidentiality & Security</h4>
                <p>
                  Both parties agree to protect confidential technical,
                  architectural, and business information exchanged during
                  discovery calls, proposals, and active engagements in
                  accordance with industry-standard non-disclosure obligations.
                </p>

                <h4>Contact</h4>
                <p>
                  For questions regarding these Terms and Conditions, please
                  contact us at{" "}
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

export default TermsPage;
