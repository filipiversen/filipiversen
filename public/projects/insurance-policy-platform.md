<!-- Generated from public portfolio content. -->

# Insurance Policy Platform

By Filip Iversen

[Canonical page](https://www.filipiversen.com/projects/insurance-policy-platform)

Keeping coverage choices, payment, and policy records consistent across customer and staff workflows.

Work period: 2026 · Product Design · Frontend · live

Last reviewed: 2026-11-11

**Focus:** Keeping quotes and policy records consistent across customer and staff workflows.

**My contribution:** I owned product design and frontend engineering, working with a backend partner.

**What shipped:** A live replacement for quoting, policy submission, and CRM. Claims stayed outside the scope.

**Evidence:** Anonymized product interfaces show the public quote flow, checkout, admin workspace, and template editor. Records and prices are illustrative; the recovery diagram is labeled separately.

![An anonymized operations dashboard alongside the customer coverage-selection screen, showing work queues, quote volume, and coverage choices.](https://www.filipiversen.com/work/insurance-policy-platform/insurance-overview-3200.webp)

_The customer experience and staff workspace from the working product, arranged for this case study. Branding, button colors, and identifying details have been adapted; records and prices are illustrative. Select any image to inspect it at full size._

A customer can change their coverage at checkout. That choice needs to
follow through to payment, the saved quote, and the record staff use to
submit the policy. If those views disagree, someone has to work out which
one is right.

I owned the product design and frontend for an insurance platform built
with a backend partner through Northway. It replaced third-party quoting,
policy submission, and CRM software. Claims remained outside the replacement.
The platform is in production; the initial release took a few weeks, and
we continue to improve it weekly.

The work connected customer, broker, and internal workflows. We started
with an existing stack and component library, so much of the effort went
into the insurance behavior and making each state understandable to the
person who needed to act on it.

## Following a quote through the product

The customer-facing work included landing pages, account creation, quote forms
that branch by product and jurisdiction, and online payment collection. The
platform generates policy documents, declarations, and notices, with policy
management available to the people administering the business.

I kept the quote experience focused on one decision at a time. A compact progress
indicator shows where the customer is, while clear labels and generous controls
make the forms usable on a phone. Coverage options expose the price of each tier
before the customer moves to payment.

![Anonymized customer contact form beside coverage selection, with step progress, labeled inputs, five coverage tiers, and clear continuation actions.](https://www.filipiversen.com/work/insurance-policy-platform/insurance-quote-flow-3200.webp)

_Contact and coverage screens from the product’s built-in preview. The original components and responsive layouts are preserved, with fictional contact details and example prices._

The way someone finishes depends on the program they enter through. Some
customers pay online; other quotes go to a broker for submission.

Those pieces share the same backend. Product and jurisdiction affect the
quote flow; policy state and document templates govern the documents. The
interface has to present those differences while keeping the underlying
records connected.

Customers can change their coverage at checkout, and that choice updates the
saved quote. The payment must use the same selection that staff see in the
admin record.

![Anonymized checkout with editable coverage tiers, monthly and annual billing, sample payment fields, and a persistent order summary.](https://www.filipiversen.com/work/insurance-policy-platform/insurance-checkout-3200.webp)

_The checkout keeps coverage and billing choices beside a reviewable summary. Product preview shown with illustrative rates and sample payment details._

## Making the next action clear

Staff need a different level of detail. The overview brings unfinished quotes,
pending activations, and failed submissions into a work queue, with customer
and quote summaries below. That puts the records needing attention close to
the context needed to review them.

Inside a quote, I separated recorded milestones from current requirements.
A policy being bound is an event; contact and property details being complete
are conditions of the current record. Showing both explicitly helps staff
understand what happened and what still needs attention.

![Anonymized admin quote record with contact and property information, recorded policy milestones, satisfied requirements, submission status, and a linked customer.](https://www.filipiversen.com/work/insurance-policy-platform/insurance-operations-3200.webp)

_A policy record in the admin workspace. Milestones, requirements, provider status, and the linked customer remain visible as distinct pieces of information. Names, contact details, and identifiers are fictional._

I also designed pinnable table previews so staff can keep one record open while
comparing it with another. [Try the interactive example in Keep the First Record
in View](https://www.filipiversen.com/writing/keep-the-first-record-in-view#try-it-yourself).

## Configuring agencies and brokers

The scope included both an agency configuration and an MGA-style organization
working with multiple brokers. They needed different branding, forms,
products, commissions, and document templates, with access controlled by role.

We handled those differences through the data model, permission boundaries,
and configurable components. The application could share its forms, tables,
and navigation while applying the configuration for a particular tenant.

Reusable quote templates have separate partner assignments. The same template
can serve multiple partners while each keeps its own branding, links, and
default flow. Agent links inherit their partner's configuration.

The template editor makes that configuration tangible. A step outline sits
beside the selected step’s copy, renderer, and questions. Basics, eligibility,
and completion settings have their own sections. A built-in preview lets staff
walk through the draft with sample details without saving a quote, taking a
payment, or submitting a policy.

![Anonymized quote-template editor with a six-step customer journey, editable step settings, required questions, and a preview action.](https://www.filipiversen.com/work/insurance-policy-platform/insurance-template-builder-3200.webp)

_A reusable quote template, with the step outline, customer-facing copy, and required questions together. Partner assignments remain separate from the flow itself._

That was a substantial part of the work. The number of screens alone doesn't
describe the combinations of products, jurisdictions, and broker access the
platform needs to represent.

## Recovering an accepted policy submission

The external provider can accept a policy even if updating the customer record
in our system fails. Retrying the whole process could create a second submission.
The application keeps the accepted result and lets staff retry the local customer
activation, linking the recovered record to the existing policy. If the result
of a payment operation is uncertain, it requires review before another attempt.

![An accepted external policy is retained while a failed local customer activation is retried. The recovered customer record links to the existing policy. Illustrative record shown.](https://www.filipiversen.com/work/insurance-policy-platform/05-submission-recovery.svg)

_Illustrative workflow diagram with fictional records: recover the unfinished local update without repeating an accepted policy submission._

## Shared foundations

The build started with Next.js and TypeScript, a typed API client, PostgreSQL,
deployment, and observability. The component library already covered forms,
tables, navigation, and dashboards, including focus states and dark-mode
styles.

The interface and API share one Next.js runtime. Business rules and access
checks run on the server. TypeORM handles database access, while external
services handle payments, address validation, and policy submission.

Reusing those foundations let us spend the initial release on quote rules,
policy behavior, payment hooks, and tenant configuration. My work covered
the interface and product experience, with a backend partner on the platform.
