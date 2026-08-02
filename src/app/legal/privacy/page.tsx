import { PageContainer, PageHeader } from '@/components/layout/page-container';
import { Card } from '@/components/ui/card';

export const metadata = {
  title: 'Privacy Policy',
  description: 'ZenFlow privacy policy',
};

export default function PrivacyPage() {
  return (
    <PageContainer maxWidth="2xl">
      <PageHeader
        title="Privacy Policy"
        description="Last updated: January 2025"
      />

      <Card className="p-4 bg-amber-500/10 border-amber-500/20 mb-6">
        <p className="text-sm text-amber-600 dark:text-amber-400">
          <strong>Draft Document:</strong> This privacy policy is a template and requires 
          professional legal review before publication.
        </p>
      </Card>

      <div className="prose prose-slate dark:prose-invert max-w-none">
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Overview
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            ZenFlow (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, and safeguard your information 
            when you use our Tai Chi meditation and learning application.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Information We Collect
          </h2>
          <h3 className="text-lg font-medium text-text-primary dark:text-text-primary-dark mb-2">
            Information You Provide
          </h3>
          <p className="text-text-secondary dark:text-text-secondary-dark mb-4">
            ZenFlow does not require account registration. We do not collect your name, 
            email address, or other personal information.
          </p>
          
          <h3 className="text-lg font-medium text-text-primary dark:text-text-primary-dark mb-2">
            Automatically Collected Information
          </h3>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            When you use ZenFlow, we may collect anonymous usage data including:
          </p>
          <ul className="list-disc pl-6 text-text-secondary dark:text-text-secondary-dark mb-4">
            <li>Which moves and sequences you view</li>
            <li>Session duration</li>
            <li>Audio preferences</li>
            <li>Device type and browser</li>
          </ul>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            This information is fully anonymous and cannot be used to identify you personally.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Local Data Storage
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            Your practice progress, favorites, and preferences are stored locally on your 
            device. This data never leaves your device unless you choose to clear it.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Analytics
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            We use PostHog for anonymous analytics to understand how the app is used and 
            improve the experience. You can opt out of analytics in Settings at any time. 
            No personal information is collected through analytics.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Third-Party Services
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            ZenFlow uses third-party services to deliver content:
          </p>
          <ul className="list-disc pl-6 text-text-secondary dark:text-text-secondary-dark">
            <li>Video hosting (for Tai Chi instruction videos)</li>
            <li>Audio hosting (for ambient soundscapes)</li>
          </ul>
          <p className="text-text-secondary dark:text-text-secondary-dark mt-2">
            These services may collect technical information as described in their 
            respective privacy policies.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Your Rights
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            Since we don&apos;t collect personal information, there is no personal data to access, 
            correct, or delete. You can clear all local data from your device through 
            your browser settings or the app&apos;s Settings page.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary dark:text-text-primary-dark mb-3">
            Contact Us
          </h2>
          <p className="text-text-secondary dark:text-text-secondary-dark">
            If you have questions about this Privacy Policy, please contact us at 
            privacy@zenflow.app.
          </p>
        </section>
      </div>
    </PageContainer>
  );
}
