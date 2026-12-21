# Field service work order automation: primary-source evidence

Date checked: 2026-12-21. Every quote below was copied from a page that opened on that date, through WebFetch or curl. Search snippets were not used as evidence.

---

## 1. Dynamics 365 Field Service: work order lifecycle, statuses and incident types

### 1a. Work order lifecycle and system statuses
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/work-order-status-booking-status (updated_at 2026-08-19)
- Opened: YES
- Quotes:
  - "Work orders use system statuses, work order substatuses, and booking statuses to track the status of a work order in the lifecycle. Updating one of the statuses can automatically update the others."
  - "Work order system statuses are: Unscheduled, Scheduled, In Progress, Completed, Posted, Canceled" (shown on the page as a bulleted list)
  - "When a work order is created, it has a status of *Unscheduled* by default."
  - "Once the work order is scheduled, the system creates a booking with a booking status of *Scheduled*. The creation of a booking automatically changes the work order system status to *Scheduled*."
  - "Changing the booking status to *Traveling* automatically changes the work order system status to *In Progress*."
  - "Work orders and bookings have independent lifecycles. A booking's state influences the work order's status."
  - "The related work order system status changes to *Completed* when all related bookings are completed or canceled."
  - "Finally, a back-office worker reviews the completed work order and starts the billing process. They change the work order system status to *Posted*. If products and services were used, this status triggers **Invoice** generation, depending on the system's configuration in Field Service Settings."
  - Posted: "Generates *Invoices* for used work order products and services for the billing account of the work order." / "Updates **Closed By** and **Closed On** fields. The system also sets these fields when a work order is canceled."
  - Completed (work order): "Converts work order products to new customer assets if **Convert to Customer Asset** is *Yes* in the product record."
  - Lifecycle: "**Work order creation**: A work order is created, sometimes from a case, agreement, or opportunity. However, they're often initiated as a result of other, custom processes." / "**Review/Approval**: A supervisor reviews and approves the work order." / "**Invoice and inventory adjustment**: Inventory adjustments are made and an invoice is generated for the corresponding account."
  - Review stage: "Supervisor verifies that all the work was done properly, and that all information regarding the work order is correct."
  - "Field Service uses standard work order system statuses and booking statuses that map to a default work order lifecycle without any customizations. Many processes are triggered based on those statuses. A status change can automatically fill in data on the work order and trigger the next step in the work order process."
  - Booking statuses available out of the box: "Scheduled, Traveling, In Progress, On Break, Completed, Canceled" (shown on the page as a list)
  - "By default, the system sets work orders to completed when the associated booking gets completed." (A custom booking status can return the work order to an unscheduled state for follow-up.)
- Notes: The page answers the Posted question directly. Posted is the billing step: invoice generation depends on configuration. Note the wording "depending on the system's configuration".

### 1b. Incident types
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/configure-incident-types (updated_at 2026-08-08)
- Opened: YES
- Quotes:
  - "Create incident types to use as templates for common work orders. The more detail you define on an incident type—such as products, services, service tasks, and characteristics—the more of the work order is filled in automatically when you apply the incident type."
  - "**Estimated Duration**: The duration of work for this incident type. If related service tasks have a duration, the incident type duration is the sum of the service task durations. A work order duration is the sum of all incident durations."
  - "Characteristics are skills or attributes related to resources that help schedulers find the right technician for the job."
  - "Related work order products, services, service tasks, and characteristics are added in the background."
  - "The duration and characteristics are passed to the related **Resource Requirement** for scheduling. So when you book the work order, filters are already set for these attributes."
  - "Service tasks guide field technicians through a checklist of tasks."
  - "Resolutions let technicians document whether the incident was completed."

### 1c. Creating work orders from cases or IoT alerts
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/overview (updated_at 2026-11-23). Opened: YES
  - "Work orders generate from service cases, sales orders, emails, phone calls, service agreements, web portals, or Internet of Things (IoT) data and then display in Field Service."
  - "**Predictive (IoT-driven)**: Connected devices detect anomalies and automatically create alerts or work orders through Connected Field Service."
  - "**Customer service agents** triage incoming requests and determine when to create work orders for onsite visits."
  - "Finally, a dispatcher receives incoming work orders that are marked as ready for assignment for scheduling."
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/cfs-iot-alerts (updated_at 2026-07-16). Opened: YES
  - "To help with proactive service delivery, you can convert that incoming IoT alert to a work order, which can then be scheduled and assigned to a service technician."
  - "If the potential issue can't be identified or resolved remotely, advance to the next step in the business process flow to create a work order."
  - "Multiple IoT alerts might be created for the same IoT device for the same issue. The system recognizes similar IoT alerts and groups them together."
  - "With autoparenting, you can avoid overrunning the alert list with many alerts for the same issue."

## 2. Dynamics 365 Field Service mobile: offline work and sync
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/mobile/best-practices-limitations-offline-profile (updated_at 2026-09-17)
- Opened: YES
- Quotes:
  - "When an admin sets up the Field Service mobile offline profile, technicians can continue using the mobile app when there's no Internet connection. Important data syncs to the device for viewing in the field. Changes on the device are stored locally, and then uploaded automatically when an Internet connection becomes available."
  - "Power Automate flows only run when the device has a network connection or on the next sync."
  - "Inventory validation doesn't run without network connectivity."
  - "Records that users create on the device in offline mode and don't meet filter conditions aren't synced until they meet the conditions."
  - "...some, such as Purchase Order, Agreements, return to vendor (RTV), and return merchandise authorization (RMA), can't be used offline."
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/mobile/offline-data-sync (updated_at 2026-10-22)
- Opened: YES
- Quotes:
  - "The app starts a sync only when it's active and the device is connected to the Internet."
  - "Sync intervals define how often data automatically syncs on users' devices. They can be as short as five minutes or as long as one day."
  - "Sync conflicts happen if there's a mismatch between data on the device and data on the server. For example, a conflict occurs when a field technician and a dispatcher edit the same work order without syncing their changes."
  - "Conflicts happen at the table level, not the field level."
  - "**No**: The app doesn't check for conflicts when an offline device comes back online. The changes the field technician made offline \"win,\" overwriting the changes the dispatcher made. This setting is the default."
  - "**Yes**: The app checks for conflicts when an offline device comes back online. The changes the dispatcher made \"win,\" overwriting the changes the field technician made offline."
- Also from create-product-or-service (item 9): "Cost calculations populate after syncing or in online mode. Calculations don't update in offline mode."
- Note: The first URL tried, https://learn.microsoft.com/en-us/dynamics365/field-service/mobile/offline-overview, returned 404.

## 3. ServiceNow Field Service Management
- Failed: https://www.servicenow.com/docs/bundle/zurich-field-service-management/page/product/field-service-management/concept/c_FieldServiceManagement.html opened only as a navigation shell with no content. docs.servicenow.com/bundle/... URLs redirect (302) to the docs home. The guessed URL /docs/r/xanadu/field-service-management/field-service-management.html returned 404.
- URL: https://www.servicenow.com/docs/r/x1i_kSm8n8WIoB0Vo0nN5Q/rZhj~B89CU2Xip_zS_MZKg (page title "Manage work orders", Zurich release)
- Opened: YES
- Quotes:
  - "Work orders in ServiceNow represent requests for off-site work."
  - The page says that other users "qualify those work orders and create the tasks necessary to complete the work order." (This is a fragment.)
  - "Work orders can be created from these other record types: case, incident, change, problem, or project task."
  - "For each record, you can create only one work order."
  - Paraphrase, not a quote: a work order created from a case copies the account, contact, affected CI, location and asset.
- URL: https://www.servicenow.com/docs/r/x1i_kSm8n8WIoB0Vo0nN5Q/nCVyhl1JzMVGD5R3gEhq7Q (page title "Qualify a work order", Zurich)
- Opened: YES
- Quotes:
  - "Qualifying work order tasks is required only when Field Service Management is configured for manual qualification."
  - Purpose (fragment): "to ensure that they contain enough information for the groups that are dispatched to work on"
  - "Role required: wm_qualifier"
  - "you must also select a dispatch group for each work order task"
- URL: https://www.servicenow.com/docs/r/xanadu/field-service-management/workforce-optimization-for-field-service/setting-up-field-service-user-groups.html (Xanadu)
- Opened: YES
- Quotes:
  - "you can create user groups for qualifiers to implement an additional qualification step to review and approve work orders."
  - "Create a qualifier user group to review and qualify work orders to ensure that the work order tasks are created."
- Notes: No standalone sentence defining a "work order task" was found. The closest is the "create the tasks necessary to complete the work order" fragment. The WebFetch extractor returned some of these quotes as fragments.

## 4. Zoho FSM
- URL: https://help.zoho.com/portal/en/kb/fsm/faqs/requests/articles/how-is-a-request-different-from-a-work-order-in-zoho-fsm
- Opened: YES
- Quote (one passage, which the extractor returned in segments): "In Zoho FSM, a Request is the initial record that captures a customer's inquiry, issue, or service need. It represents what the customer is asking for and serves as the starting point of the service process, while a Work Order is a formal service record that contains the actual work to be carried out, with details like services, parts, tasks, field agent assignments, and scheduling. A Request can be converted into an Estimate or directly into a Work Order. Creating a request is an optional step, but they help track incoming service demands."
- URL: https://help.zoho.com/portal/en/kb/fsm/faqs/requests/articles/can-a-request-be-directly-linked-to-multiple-service-appointments-in-zoho-fsm
- Opened: YES
- Quotes:
  - "No. Requests cannot be directly linked to Service Appointments."
  - "To create Service Appointments, a Work Order is mandatory, as Service Appointments are generated from Work Orders."
  - "Request (Optional) → Estimate (Optional) → Work Order (Mandatory) → Service Appointment (Mandatory)"
- URL: https://help.zoho.com/portal/en/kb/fsm/work-order-management/articles/requests
- Opened: YES
- Quotes:
  - "Requests are initiated to render services to customers."
  - "Once the request is approved, either an estimate or work order can be created with the information in the request."
- Notes: The exact "Convert to Work Order" button wording and the request-to-work-order field mapping text appeared only in a search snippet. They are NOT VERIFIED verbatim.

## 5. Salesforce Field Service: WorkOrder and ServiceAppointment
- https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorder.htm returned 403 (WebFetch).
- https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-core.html returned 403 (WebFetch).
- developer.salesforce.com .../object-serviceappointment.html and .../object-workorder.html returned 403 (curl).
- https://help.salesforce.com/s/articleView?id=service.fs_work_orders.htm returned a JavaScript shell ("Sorry to interrupt" / CSS Error) with no content.
- One Trailhead module URL returned 404.
- Status: NOT VERIFIED. A search snippet showed "WorkOrder Represents field service work to be performed for a customer." and "While work orders describe the work to be performed, service appointments represent the visits your team makes to the field to perform the work." These come from snippets only and must not be quoted as verified.

## 6. First-time fix rate definition
- No FSM vendor product documentation that defines or calculates FTFR was found. Microsoft Learn mentions it only as a goal:
  - URL: https://learn.microsoft.com/en-us/dynamics365/field-service/overview. Opened: YES. "The Field Service application enables you to: Improve first-time fix rate." (shown on the page as a list item)
- Best vendor-published definition, from an explainer article rather than product docs:
  - URL: https://www.ibm.com/think/topics/first-time-fix-rate. Opened: YES (curl 200, plus WebFetch)
  - "First-time fix rate (FTFR) is a field service management metric that measures the percentage of jobs completed during the first visit without requiring follow-up visits, additional parts or external support."
  - Formula: "(Total jobs completed on the first visit/Total jobs completed) x 100 = FTFR"
- Notes: The search also returned definitions from PTC, NetSuite and Salesforce, but those are blog or explainer pages and were not opened. No primary product-documentation definition exists, so a primary-docs FTFR definition is NOT VERIFIED.

## 7. OSHA 29 CFR 1910.147 (lockout/tagout)
- https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147 returned 403.
- https://www.ecfr.gov/... redirected to unblock.federalregister.gov (bot check). Not opened.
- URL: https://www.law.cornell.edu/cfr/text/29/1910.147 (Cornell LII, which reproduces the CFR)
- Opened: YES
- Quotes:
  - (a)(1)(i): "This standard covers the servicing and maintenance of machines and equipment in which the unexpected energization or start up of the machines or equipment, or release of stored energy could cause injury to employees. This standard establishes minimum performance requirements for the control of such hazardous energy."
  - (a)(2)(i): "This standard applies to the control of energy during servicing and/or maintenance of machines and equipment."

## 8. Idempotency and duplicate prevention
- URL: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record (updated_at 2026-10-27)
- Opened: YES
- Quotes:
  - "When you load data into Microsoft Dataverse from an external system, such as in a bulk data integration scenario, you might not know if a record already exists in Dataverse. In these cases, you can't decide whether to use the `Update` or `Create` message. You must first retrieve the record to check if it exists before performing the appropriate operation. You can reduce this complexity and load data into Dataverse more efficiently by using the `Upsert` message."
  - "While you can use primary key values with `Upsert`, it's generally expected that you'll use alternate keys because the common use case is data integration scenarios."
  - "The request creates a new record if it doesn't find any records matching the keys in the URL."
- URL: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity
- Opened: YES
- Quotes:
  - "Alternate keys in Microsoft Dataverse let you uniquely identify table rows by using business columns instead of only a GUID primary key."
  - "By using alternate keys, you can define a column in a Dataverse table to correspond to a unique identifier (or unique combination of columns) used by the external data store."
  - "Alternate keys use database indexes to enforce uniqueness and optimize lookup performance."
- URL: https://docs.stripe.com/api/idempotent_requests
- Opened: YES
- Quotes:
  - "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. When creating or updating an object, use an idempotency key. Then, if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice."
  - "A client generates an idempotency key, which is a unique key that the server uses to recognize subsequent retries of the same request."
- Related (Microsoft): see item 1c. IoT alert autoparenting groups duplicate alerts.

## 9. Dynamics 365 Field Service: products, inventory and billing on a work order
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/create-product-or-service (updated_at 2026-07-31)
- Opened: YES
- Quotes:
  - "**Line Status**: When you add a product or service to a work order, the system creates a new *Work Order Product* or *Work Order Service* record. By default, the status of that record is *Estimated*. When a field technician actually uses the product or performs the service, they change the status to *Used*. You can now bill the client for the used product or service."
  - "Customers can be invoiced for used products and performed services based on the applicable price list or entitlement. You can deduct used products from inventory levels either in the Field Service inventory module, Dynamics 365 Finance & Operations, or an external Enterprise resource planning (ERP) system."
  - Inventory impact, from the comparison table: "Reduces warehouse or truck stock for inventory-type products"
  - "For inventory items, enter the warehouse it comes from to update the inventory."
  - "**Allocated**: Set to **Yes** if you want to set aside units of this product from a warehouse before actually using and removing them from inventory."
  - "**Restrict** to prevent using a work order product when inventory in the specified warehouse is 0."
  - "**Confirm** to display a warning message when there's an attempt to use a work order product and inventory is 0. This setting is helpful for situations where inventory levels are inaccurate or managed in an outside system."
  - "When the work order is complete and the **System Status** is *Closed - Posted*, the system generates an invoice that includes used work order products and services."
  - "Typically, you add work order products and services to work orders through work order incident types."
- Also from offline limitations (item 2): "Inventory validation doesn't run without network connectivity."

## 10. Dynamics 365 Field Service: customer assets and service history
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/assets (updated_at 2026-11-13)
- Opened: YES
- Quotes:
  - "When you add your customers' assets in Field Service, you can track equipment that requires inspections, maintenance, and repairs. Field Service asset management includes which equipment is located at a functional location and the service history of all past and present work orders for each asset."
  - "As a simple rule, if you create a work order to repair the customer asset, the service account of the work order and the service account of the customer asset should be the same."
  - "IoT alerts from a specific sensor also tag the related customer asset. If a work order is created from the alert, it contains both the alert and the asset."
  - "If the imported file contains assets that already exist in Field Service, the duplicate records are skipped by default."
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/service-history (updated_at 2026-07-22)
- Opened: YES
- Quotes:
  - "If your field service organization records customer assets, you can track repairs, inspections, tests, remote sensor data, and issues to build a service history for them. Understanding an asset's service history helps you make repair decisions, show compliance with service agreements, and keep your customers happy."
  - "When you add a customer asset to a work order incident, the asset is also noted on all work order products, services, and service tasks that result from the incident."
  - "Managers can easily view all work orders that involve the customer asset."
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/configure-incident-types
  - "Relate customer assets to incidents to inform field technicians which asset needs attention and to build a service history."
- URL: https://learn.microsoft.com/en-us/dynamics365/field-service/overview
  - "For each work order, the field technician can view important information such as location, step-by-step instructions, customer assets, and service history."

## 11. Oracle Work Order Agent (verified by me with curl, 21 Dec 2026)
- URL: https://docs.oracle.com/en/cloud/saas/readiness/service/25d/bsvc-25d/25D-b2b-service-wn-f40125.htm. Opened: YES
  - "The draft Work Order is presented to the Customer Support Representative, who can seamlessly view, validate, or modify the AI-generated suggestions."
  - "This ensures that while the AI Agent accelerates and enhances the process, final control and oversight remain with the human service rep for quality assurance and compliance."

## Deliberately not used
- Salesforce WorkOrder / ServiceAppointment definitions: developer.salesforce.com 403, help.salesforce.com empty shell.
- ServiceNow work order state names (Draft, Awaiting Qualification, Closed Incomplete…): states page is script-rendered; curl got no text.
- First-time fix rate benchmarks (IBM 89–98% etc.). The IBM definition IS used, quoted and attributed (item 6; re-verified verbatim with curl 21 Dec).
- Salesforce retry 21 Dec: help.salesforce.com fs_work_orders and fs_service_appointments = JS shell; developer field service guide = 403; marketing guide readable but defines no objects.
- All vendor statistics: ServicePower "35% of dispatches", Salesforce 74/66/88%, IBM FTFR 89–98%, MaintainX 80%, ECI 67–73%.
- osha.gov (403) and eCFR (bot check): 29 CFR 1910.147 quoted from Cornell LII.
