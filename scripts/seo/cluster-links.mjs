// Topic-cluster link check. For each cluster: pillar(s) and supporting pages.
// Reports missing body links member->pillar and pillar->member (both directions).
import fs from 'fs';
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const P = d.pages;
const body = (p) => new Set((P[p]?.links || []).filter((l) => l.kind === 'int' && l.inMain).map((l) => l.path));
const ctx = (p) => new Set((P[p]?.links || []).filter((l) => l.kind === 'int' && l.ctx).map((l) => l.path));
const pr = '/products/', so = '/solutions/', se = '/services/';
export const CLUSTERS = {
  'AI Automation': { pillar: se + 'ai-automation', members: [pr + 'general-ai-automation', ...['ai-automation-solutions', 'ai-automation-tools-for-businesses', 'custom-ai-automation-software', 'enterprise-ai-automation-solutions', 'ai-powered-business-software', 'intelligent-business-automation', 'ai-integration-services', 'end-to-end-ai-automation', 'ai-process-optimization'].map((s) => pr + 'general-ai-automation/' + s), se + 'ai-strategy-advisory', se + 'custom-ai-development'] },
  'Business Process Automation': { pillar: se + 'business-process-automation', members: [so + 'business-process-automation', pr + 'ai-workflow-business-process-automation', pr + 'ai-workflow-business-process-automation/business-process-automation-software', pr + 'ai-workflow-business-process-automation/intelligent-process-automation', pr + 'general-ai-automation/ai-process-optimization', se + 'robotic-process-automation'] },
  'AI Agents': { pillar: se + 'ai-agent-development', members: [so + 'ai-agents', pr + 'ai-agents-platforms', ...['ai-agent-platform', 'ai-agent-development', 'autonomous-ai-agents', 'multi-agent-systems', 'enterprise-ai-agents'].map((s) => pr + 'ai-agents-platforms/' + s), se + 'ai-agents-and-assistants', '/blog/ai-agents-vs-workflow-automation'] },
  'AI Chatbots': { pillar: se + 'ai-chatbots', members: [so + 'ai-chatbots', so + 'ai-chatbots/with-salesforce', so + 'ai-chatbots/with-zapier', pr + 'ai-customer-support/ai-chatbot-software', pr + 'ai-customer-support/ai-virtual-assistant', pr + 'ai-ecommerce-automation/ai-shopping-assistant'] },
  'AI Voice Agents': { pillar: se + 'ai-voice-agents', members: [so + 'ai-voice-agents', pr + 'ai-customer-support/ai-voice-agent', so + 'appointment-booking-automation', '/case-studies/ai-receptionist-lead-response-automation'] },
  'Workflow Automation': { pillar: se + 'ai-workflow-automation', members: [so + 'ai-workflow-automation', ...['with-hubspot', 'with-n8n', 'with-salesforce', 'with-zapier'].map((s) => so + 'ai-workflow-automation/' + s), pr + 'ai-workflow-business-process-automation', ...['ai-workflow-automation-software', 'ai-task-automation', 'enterprise-workflow-automation'].map((s) => pr + 'ai-workflow-business-process-automation/' + s), '/blog/n8n-vs-zapier-vs-make', '/platforms/zapier-automation-services', '/platforms/make-automation-services', '/platforms/n8n-automation-services'] },
  'Customer Support Automation': { pillar: so + 'customer-support-automation', members: [so + 'customer-support-automation/with-zapier', pr + 'ai-customer-support', ...['ai-customer-support-software', 'ai-customer-service-automation'].map((s) => pr + 'ai-customer-support/' + s), se + 'ai-knowledge-assistants', se + 'ai-chatbots'] },
  'Sales Automation': { pillar: so + 'sales-automation', members: [so + 'sales-automation/with-hubspot', so + 'sales-automation/with-salesforce', pr + 'ai-sales-crm', pr + 'ai-sales-crm/ai-sales-automation-software', pr + 'ai-sales-crm/ai-sales-assistant', se + 'business-growth-automation'] },
  'Marketing Automation': { pillar: so + 'marketing-automation', members: [so + 'marketing-automation/with-hubspot', so + 'marketing-automation/with-salesforce', pr + 'ai-marketing-automation', ...['ai-marketing-automation-software', 'ai-email-automation', 'ai-social-media-automation', 'ai-seo-automation-tools', 'ai-campaign-management-software'].map((s) => pr + 'ai-marketing-automation/' + s), '/industries/ai-automation-for-marketing-agencies'] },
  'Lead Generation Automation': { pillar: se + 'ai-lead-generation', members: [so + 'lead-generation-automation', so + 'lead-generation-automation/with-hubspot', so + 'lead-generation-automation/with-salesforce', pr + 'ai-sales-crm/ai-lead-generation-tools', pr + 'ai-sales-crm/ai-lead-management-software'] },
  'Finance Automation': { pillar: pr + 'ai-finance-accounting', members: [...['ai-accounting-automation', 'ai-invoice-processing-software', 'ai-expense-management-software', 'ai-bookkeeping-software', 'ai-financial-automation'].map((s) => pr + 'ai-finance-accounting/' + s), so + 'invoice-automation', so + 'reporting-automation', se + 'ai-reporting-automation', '/industries/ai-automation-for-finance-accounting'] },
  'HR Automation': { pillar: pr + 'ai-hr-recruitment', members: ['ai-recruitment-software', 'ai-resume-screening-software', 'ai-hr-automation', 'ai-interview-scheduling-software', 'ai-employee-management-software'].map((s) => pr + 'ai-hr-recruitment/' + s) },
  'Document Automation': { pillar: so + 'document-automation', members: [so + 'document-automation/with-airtable', so + 'document-automation/with-n8n', so + 'document-automation/with-salesforce', pr + 'ai-document-data-intelligence', ...['ai-document-processing-software', 'ai-data-extraction-software', 'ai-ocr-software', 'intelligent-document-processing', 'ai-contract-analysis'].map((s) => pr + 'ai-document-data-intelligence/' + s)] },
  'ERP and CRM Automation': { pillar: so + 'crm-automation', members: [so + 'crm-automation/with-airtable', so + 'crm-automation/with-hubspot', so + 'crm-automation/with-salesforce', pr + 'ai-sales-crm/ai-crm-software', se + 'data-and-integration', '/platforms/hubspot-automation-services', '/platforms/gohighlevel-automation-services', '/platforms/airtable-automation-services'] },
  'E-commerce Automation': { pillar: pr + 'ai-ecommerce-automation', members: [...['ai-ecommerce-automation-software', 'ai-inventory-management-software', 'ai-order-processing-automation', 'ai-product-recommendation-software', 'ai-shopping-assistant'].map((s) => pr + 'ai-ecommerce-automation/' + s), '/industries/ai-automation-for-ecommerce'] },
};
const out = {};
let missUp = 0, missDown = 0, total = 0;
for (const [name, c] of Object.entries(CLUSTERS)) {
  const pb = body(c.pillar);
  const up = c.members.filter((m) => P[m] && !body(m).has(c.pillar));
  const down = c.members.filter((m) => P[m] && !pb.has(m));
  const missing = c.members.filter((m) => !P[m]);
  total += c.members.length * 2; missUp += up.length; missDown += down.length;
  out[name] = { pillar: c.pillar, members: c.members.length, memberToPillarMissing: up, pillarToMemberMissing: down, notFound: missing };
}
fs.writeFileSync(process.argv[3] || 'clusters-out.json', JSON.stringify(out, null, 1));
for (const [n, o] of Object.entries(out)) console.log(`${n}: ${o.members} members | up-missing ${o.memberToPillarMissing.length} | down-missing ${o.pillarToMemberMissing.length}${o.notFound.length ? ' | NOT FOUND ' + o.notFound : ''}`);
console.log('TOTAL edges', total, 'missing up', missUp, 'missing down', missDown);
