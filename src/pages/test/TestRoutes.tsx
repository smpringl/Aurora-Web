// Routes for the /test copy-preview (copy deck v02). Mounted at /test/* in App.tsx.
// Remove this folder and the /test route once the copy is approved and moved to the live pages.
import { Routes, Route, Navigate } from 'react-router-dom';
import TestHome from './TestHome';
import { TestAbout, TestResearch, TestReport } from './TestAboutResearch';
import { TestUseCases, TestMarketing, TestMarketIntelligence, TestProduct } from './TestUseCasesProduct';
import { TestIntegrations, TestIntegrationDetail } from './TestIntegrations';
import { TestEnterprise, TestContact } from './TestEnterpriseContact';
import TestPricing from './TestPricing';

export default function TestRoutes() {
  return (
    <Routes>
      <Route index element={<TestHome />} />
      <Route path="about" element={<TestAbout />} />
      <Route path="research" element={<TestResearch />} />
      <Route path="research/fortune-500-emissions" element={<TestReport />} />
      <Route path="use-cases" element={<TestUseCases />} />
      <Route path="use-cases/marketing" element={<TestMarketing />} />
      <Route path="use-cases/market-intelligence" element={<TestMarketIntelligence />} />
      <Route path="product" element={<TestProduct />} />
      <Route path="integrations" element={<TestIntegrations />} />
      <Route path="integrations/:slug" element={<TestIntegrationDetail />} />
      <Route path="enterprise" element={<TestEnterprise />} />
      <Route path="contact" element={<TestContact />} />
      <Route path="pricing" element={<TestPricing />} />
      <Route path="*" element={<Navigate to="/test" replace />} />
    </Routes>
  );
}
