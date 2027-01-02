// content/blog/index.ts
// Code-owned articles. Newest first. A slug not listed here falls through to Nexus CMS.
import type { BlogArticle } from './types';
import { n8nVsZapierVsMake } from './n8n-vs-zapier-vs-make';
import { aiAgentsVsWorkflowAutomation } from './ai-agents-vs-workflow-automation';
import { aiAgentsVsAiAssistants } from './ai-agents-vs-ai-assistants';
import { salesAutomationVsMarketingAutomation } from './sales-automation-vs-marketing-automation';
import { crmErpIntegration } from './crm-erp-integration';
import { workflowAutomationRoi } from './workflow-automation-roi';
import { howToAutomateABusinessProcess } from './how-to-automate-a-business-process';
import { bpaVsRpaVsWorkflowAutomation } from './bpa-vs-rpa-vs-workflow-automation';
import { processesSuitableForRpa } from './processes-suitable-for-rpa';
import { howToAutomateBusinessReporting } from './how-to-automate-business-reporting';
import { aiAgentEvaluationChecklist } from './ai-agent-evaluation-checklist';
import { aiChatbotTesting } from './ai-chatbot-testing';
import { aiVoiceAgentTesting } from './ai-voice-agent-testing';
import { inboundLeadFunnelAudit } from './inbound-lead-funnel-audit';
import { ragEvaluation } from './rag-evaluation';
import { prepareDocumentsForAiKnowledgeBase } from './prepare-documents-for-ai-knowledge-base';
import { aiVoiceAgentCost } from './ai-voice-agent-cost';
import { leadQualificationQuestions } from './lead-qualification-questions';
import { howToScopeAnAiProject } from './how-to-scope-an-ai-project';
import { aiReadinessAssessmentChecklist } from './ai-readiness-assessment-checklist';
import { aiImplementationRoadmap } from './ai-implementation-roadmap';
import { documentExtractionAccuracy } from './document-extraction-accuracy';
import { aiGovernanceFramework } from './ai-governance-framework-growing-businesses';
import { customerOnboardingAutomation } from './customer-onboarding-automation';
import { aiAutomationMonitoring } from './ai-automation-monitoring';
import { aiDemandForecasting } from './ai-demand-forecasting';
import { employeeLifecycleAutomation } from './employee-lifecycle-automation';
import { purchaseRequisitionApprovalWorkflow } from './purchase-requisition-approval-workflow';
import { healthcareAppointmentNoShowReduction } from './healthcare-appointment-no-show-reduction';
import { saasCustomerHealthScore } from './saas-customer-health-score';
import { contractObligationTracking } from './contract-obligation-tracking';
import { supportTicketTriageAutomation } from './support-ticket-triage-automation';
import { aiMeetingActionItemTracking } from './ai-meeting-action-item-tracking';
import { vendorOnboardingAutomation } from './vendor-onboarding-automation';
import { aiThreeWayInvoiceMatching } from './ai-three-way-invoice-matching';
import { ecommerceReturnsAutomation } from './ecommerce-returns-automation';
import { aiSalesCallQualityAssurance } from './ai-sales-call-quality-assurance';
import { crmDataQualityAutomation } from './crm-data-quality-automation';
import { b2bLeadRouting } from './b2b-lead-routing';
import { duplicateInvoiceDetectionAutomation } from './duplicate-invoice-detection-automation';
import { accountsReceivableAutomation } from './accounts-receivable-automation';
import { aiAgentMemoryPersistentContext } from './ai-agent-memory-persistent-context';
import { dataReconciliationBetweenSystems } from './data-reconciliation-between-systems';
import { whatIsAnAiAutomationAgency } from './what-is-an-ai-automation-agency';
import { sharedInboxAutomation } from './shared-inbox-automation';
import { failedPaymentRecoveryAutomation } from './failed-payment-recovery-automation';
import { aiSecurityQuestionnaireAutomation } from './ai-security-questionnaire-automation';
import { corporateCardReconciliationAutomation } from './corporate-card-reconciliation-automation';
import { aiSupplierQuoteComparisonAutomation } from './ai-supplier-quote-comparison-automation';
import { supplierStatementReconciliationAutomation } from './supplier-statement-reconciliation-automation';
import { chargebackDisputeAutomation } from './chargeback-dispute-automation';
import { shipmentExceptionManagementAutomation } from './shipment-exception-management-automation';
import { warrantyClaimAutomation } from './warranty-claim-automation';
import { fieldServiceWorkOrderAutomation } from './field-service-work-order-automation';
import { quoteApprovalWorkflow } from './quote-approval-workflow';
import { aiAssistantConnectedToCompanyData } from './ai-assistant-connected-to-company-data';
import { monthEndCloseProcessAutomation } from './month-end-close-process-automation';
import { automatedLeadQualificationChatPhone } from './automated-lead-qualification-chat-phone';
import { customerServiceQaAutomation } from './customer-service-qa-automation';
import { returnedInventoryManagement } from './returned-inventory-management';
import { realEstateMaintenanceRequestAutomation } from './real-estate-maintenance-request-automation';
import { featureRequestManagementAutomation } from './feature-request-management-automation';
import { salesProposalAutomation } from './sales-proposal-automation';
import { automatedDataQualityMonitoring } from './automated-data-quality-monitoring';
import { customerRefundAutomation } from './customer-refund-automation';
import { proofOfDeliveryAutomation } from './proof-of-delivery-automation';
import { employeeExpenseReimbursementAutomation } from './employee-expense-reimbursement-automation';
import { userAccessReviewAutomation } from './user-access-review-automation';
import { insuranceClaimsIntakeAutomation } from './insurance-claims-intake-automation';
import { manufacturingNonconformanceCapaAutomation } from './manufacturing-nonconformance-capa-automation';
import { constructionChangeOrderAutomation } from './construction-change-order-automation';
import { lawFirmClientIntakeMatterOpeningAutomation } from './law-firm-client-intake-matter-opening-automation';
import { patientReferralManagementAutomation } from './patient-referral-management-automation';
import { vendorBankAccountChangeVerificationAutomation } from './vendor-bank-account-change-verification-automation';
import { franchiseComplianceAuditAutomation } from './franchise-compliance-audit-automation';
import { equipmentCalibrationManagementAutomation } from './equipment-calibration-management-automation';
import { salesCommissionAutomation } from './sales-commission-automation';
import { customerCreditLimitReviewAutomation } from './customer-credit-limit-review-automation';
import { retailPriceChangeApprovalAutomation } from './retail-price-change-approval-automation';
import { supplierQualityIncidentScarAutomation } from './supplier-quality-incident-scar-automation';
import { salesOrderChangeManagementAutomation } from './sales-order-change-management-automation';
import { customerMasterDataChangeAutomation } from './customer-master-data-change-automation';
import { b2bBackorderManagementAutomation } from './b2b-backorder-management-automation';
import { freightInvoiceAuditAutomation } from './freight-invoice-audit-automation';
import { tradePromotionDeductionAutomation } from './trade-promotion-deduction-automation';
import { unappliedCashManagementAutomation } from './unapplied-cash-management-automation';
import { b2bCreditHoldManagementAutomation } from './b2b-credit-hold-management-automation';
import { supplierPurchaseOrderAcknowledgementAutomation } from './supplier-purchase-order-acknowledgement-automation';
import { manufacturingProductionReschedulingAutomation } from './manufacturing-production-rescheduling-automation';
import { constructionRfiManagementAutomation } from './construction-rfi-management-automation';
import { constructionSubmittalManagementAutomation } from './construction-submittal-management-automation';
import { constructionProjectCloseoutAutomation } from './construction-project-closeout-automation';
import { freightClaimsManagementAutomation } from './freight-claims-management-automation';
import { loadTenderManagementAutomation } from './load-tender-management-automation';
import { supplierPerformanceScorecardAutomation } from './supplier-performance-scorecard-automation';
import { customerRemittanceAdviceAutomation } from './customer-remittance-advice-automation';
import { inventoryDiscrepancyResolutionAutomation } from './inventory-discrepancy-resolution-automation';
import { nonPoInvoiceProcessingAutomation } from './non-po-invoice-processing-automation';
import { automation1099 } from './1099-automation';
import { contractRenewalManagement } from './contract-renewal-management';
import { vendorRiskMonitoringAutomation } from './vendor-risk-monitoring-automation';
import { fixedAssetManagementAutomation } from './fixed-asset-management-automation';
import { customerComplaintManagementAutomation } from './customer-complaint-management-automation';
import { saasSubscriptionCancellationAutomation } from './saas-subscription-cancellation-automation';
import { customerPurchaseOrderProcessingAutomation } from './customer-purchase-order-processing-automation';
import { certificateOfInsuranceManagementAutomation } from './certificate-of-insurance-management-automation';
import { engineeringChangeOrderManagementAutomation } from './engineering-change-order-management-automation';
import { employeeTrainingComplianceAutomation } from './employee-training-compliance-automation';
import { constructionDailyReportAutomation } from './construction-daily-report-automation';
import { retailStoreOpeningClosingAutomation } from './retail-store-opening-closing-automation';
import { productContentSyndicationAutomation } from './product-content-syndication-automation';
import { itServiceRequestFulfillmentAutomation } from './it-service-request-fulfillment-automation';
import { vendorBankAccountValidationAutomation } from './vendor-bank-account-validation-automation';
import { warehouseSlottingOptimizationAutomation } from './warehouse-slotting-optimization-automation';
import { warehouseDockAppointmentExceptionAutomation } from './warehouse-dock-appointment-exception-automation';
import { fleetDefectResolutionAutomation } from './fleet-defect-resolution-automation';
import { productionDeploymentReadinessAutomation } from './production-deployment-readiness-automation';
import { cloudSecurityMisconfigurationRemediationAutomation } from './cloud-security-misconfiguration-remediation-automation';
import { automatedBackupFailureManagement } from './automated-backup-failure-management';
import { retailPlanogramComplianceAutomation } from './retail-planogram-compliance-automation';
import { phishingReportInvestigationResponseAutomation } from './phishing-report-investigation-response-automation';
import { cloudCostAnomalyInvestigationRemediationAutomation } from './cloud-cost-anomaly-investigation-remediation-automation';
import { disasterRecoveryExerciseCoordinationAutomation } from './disaster-recovery-exercise-coordination-automation';
import { firstArticleInspectionApprovalWorkflowAutomation } from './first-article-inspection-approval-workflow-automation';
import { allergenChangeoverVerificationAutomation } from './allergen-changeover-verification-automation';
import { tradeShowLeadFollowUpAutomation } from './trade-show-lead-follow-up-automation';
import { aiAgentApprovalWorkflows } from './ai-agent-approval-workflows';
import { omnichannelCustomerSupport } from './omnichannel-customer-support';

export const blogArticles: BlogArticle[] = [n8nVsZapierVsMake, aiAgentsVsWorkflowAutomation, aiAgentsVsAiAssistants, salesAutomationVsMarketingAutomation, crmErpIntegration, workflowAutomationRoi, howToAutomateABusinessProcess, bpaVsRpaVsWorkflowAutomation, processesSuitableForRpa, howToAutomateBusinessReporting, aiAgentEvaluationChecklist, aiChatbotTesting, aiVoiceAgentTesting, inboundLeadFunnelAudit, ragEvaluation, prepareDocumentsForAiKnowledgeBase, aiVoiceAgentCost, leadQualificationQuestions, howToScopeAnAiProject, aiReadinessAssessmentChecklist, aiImplementationRoadmap, documentExtractionAccuracy, aiGovernanceFramework, customerOnboardingAutomation, aiAutomationMonitoring, aiDemandForecasting, employeeLifecycleAutomation, purchaseRequisitionApprovalWorkflow, healthcareAppointmentNoShowReduction, saasCustomerHealthScore, contractObligationTracking, supportTicketTriageAutomation, aiMeetingActionItemTracking, vendorOnboardingAutomation, aiThreeWayInvoiceMatching, ecommerceReturnsAutomation, aiSalesCallQualityAssurance, crmDataQualityAutomation, b2bLeadRouting, duplicateInvoiceDetectionAutomation, accountsReceivableAutomation, aiAgentMemoryPersistentContext, dataReconciliationBetweenSystems, whatIsAnAiAutomationAgency, sharedInboxAutomation, failedPaymentRecoveryAutomation, aiSecurityQuestionnaireAutomation, corporateCardReconciliationAutomation, aiSupplierQuoteComparisonAutomation, supplierStatementReconciliationAutomation, chargebackDisputeAutomation, shipmentExceptionManagementAutomation, warrantyClaimAutomation, fieldServiceWorkOrderAutomation, quoteApprovalWorkflow, aiAssistantConnectedToCompanyData, monthEndCloseProcessAutomation, automatedLeadQualificationChatPhone, customerServiceQaAutomation, returnedInventoryManagement, realEstateMaintenanceRequestAutomation, featureRequestManagementAutomation, salesProposalAutomation, automatedDataQualityMonitoring, customerRefundAutomation, proofOfDeliveryAutomation, employeeExpenseReimbursementAutomation, userAccessReviewAutomation, insuranceClaimsIntakeAutomation, manufacturingNonconformanceCapaAutomation, constructionChangeOrderAutomation, lawFirmClientIntakeMatterOpeningAutomation, patientReferralManagementAutomation, vendorBankAccountChangeVerificationAutomation, franchiseComplianceAuditAutomation, equipmentCalibrationManagementAutomation, salesCommissionAutomation, customerCreditLimitReviewAutomation, retailPriceChangeApprovalAutomation, supplierQualityIncidentScarAutomation, salesOrderChangeManagementAutomation, customerMasterDataChangeAutomation, b2bBackorderManagementAutomation, freightInvoiceAuditAutomation, tradePromotionDeductionAutomation, unappliedCashManagementAutomation, b2bCreditHoldManagementAutomation, supplierPurchaseOrderAcknowledgementAutomation, manufacturingProductionReschedulingAutomation, constructionRfiManagementAutomation, constructionSubmittalManagementAutomation, constructionProjectCloseoutAutomation, freightClaimsManagementAutomation, loadTenderManagementAutomation, supplierPerformanceScorecardAutomation, customerRemittanceAdviceAutomation, inventoryDiscrepancyResolutionAutomation, nonPoInvoiceProcessingAutomation, automation1099, contractRenewalManagement, vendorRiskMonitoringAutomation, fixedAssetManagementAutomation, customerComplaintManagementAutomation, saasSubscriptionCancellationAutomation, customerPurchaseOrderProcessingAutomation, certificateOfInsuranceManagementAutomation, engineeringChangeOrderManagementAutomation, employeeTrainingComplianceAutomation, constructionDailyReportAutomation, retailStoreOpeningClosingAutomation, productContentSyndicationAutomation, itServiceRequestFulfillmentAutomation, vendorBankAccountValidationAutomation, warehouseSlottingOptimizationAutomation, warehouseDockAppointmentExceptionAutomation, fleetDefectResolutionAutomation, productionDeploymentReadinessAutomation, cloudSecurityMisconfigurationRemediationAutomation, automatedBackupFailureManagement, retailPlanogramComplianceAutomation, phishingReportInvestigationResponseAutomation, cloudCostAnomalyInvestigationRemediationAutomation, disasterRecoveryExerciseCoordinationAutomation, firstArticleInspectionApprovalWorkflowAutomation, allergenChangeoverVerificationAutomation, tradeShowLeadFollowUpAutomation, aiAgentApprovalWorkflows, omnichannelCustomerSupport].sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished),
);

export const blogArticleBySlug: Record<string, BlogArticle> = Object.fromEntries(
  blogArticles.map((a) => [a.slug, a]),
);

/** URL-safe id for an H2, used by the table of contents. */
export const headingId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
