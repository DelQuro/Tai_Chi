import { PageContainer, PageHeader } from '@/components/layout/page-container';
import { Card } from '@/components/ui/card';

export const metadata = {
  title: 'Terms of Service',
  description: 'ZenFlow terms of service',
};

export default function TermsPage() {
  return (
    <PageContainer maxWidth="2xl">
      <PageHeader
        title="Terms of Service"
        description="Last updated: January 2025"
      />

      <Card className="p-4 bg-amber-500/10 border-amber-500/20 mb-6">
        <p className="text-sm text-amber-600 dark:text-amber-400">
          <strong>Draft Document:</strong> These terms of service are a template and require 
          professional legal review before publication.
        </p>
      </Card>

      <div className="prose prose-slate dark:prose-invert max-w-none">
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Acceptance of Terms
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            By accessing and using ZenFlow, you accept and agree to be bound by these 
            Terms of Service. If you do not agree to these terms, please do not use 
            the application.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Use of the Service
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark mb-4">
            ZenFlow provides Tai Chi instruction and meditation content for educational 
            and wellness purposes. You agree to use the service only for lawful purposes 
            and in accordance with these terms.
          </p>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            You may not:
          </p>
          <ul className="list-disc pl-6 text-text-secondary dark:text-text-secondary-dark">
            <li>Copy, distribute, or modify content without permission</li>
            <li>Use the service for commercial purposes without authorization</li>
            <li>Attempt to circumvent any technical measures</li>
            <li>Interfere with the service&apos;s operation</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Health Disclaimer
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            <strong className="text-text-primary dark:text-text-primary-dark">Important:</strong> The 
            content provided in ZenFlow is for educational purposes only and should not 
            be considered medical advice. Tai Chi and any physical exercise carries inherent 
            risks. Before beginning any exercise program, consult with a qualified healthcare 
            provider, especially if you have any medical conditions, injuries, or concerns.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Intellectual Property
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            All content, including videos, audio, text, graphics, and software, is owned 
            by ZenFlow or its licensors and is protected by copyright and other intellectual 
            property laws. You may not reproduce, distribute, or create derivative works 
            without explicit permission.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Limitation of Liability
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            ZenFlow is provided &quot;as is&quot; without warranties of any kind. We are not liable 
            for any injuries, damages, or losses resulting from your use of the service, 
            including physical injuries from exercise, data loss, or service interruptions.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Modifications
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            We reserve the right to modify these terms at any time. Changes will be posted 
            on this page with an updated date. Continued use of the service after changes 
            constitutes acceptance of the modified terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Contact
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            For questions about these Terms of Service, contact us at legal@zenflow.app.
          </p>
        </section>
      </div>
    </PageContainer>
  );
}
