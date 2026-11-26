# Bump ("ArtistFirst") Product Backlog & Launch Checklist

This backlog tracks technical debt, regulatory compliance, and post-MVP enhancements for the Bump platform.

## 🚀 Pre-Launch Gate Items (Must Complete Before Marketing / Launch)

| ID | Category | Title | Priority | Details & Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUMP-01** | Legal & Compliance | **Register Designated DMCA Agent with U.S. Copyright Office** | **P0 (Blocker)** | 17 U.S.C. § 512(c)(2) safe harbor requires formal registration in the U.S. Copyright Office online directory ($6 fee). Filing designates agent name, address, phone, and `dmca@bump.fm` inbox. Webpage text alone does not provide statutory safe harbor without official directory entry. | ⏳ Pending Registration |
| **BUMP-02** | Payments & Transparency | **Stripe Processing Fee Disclosure (100% Net Guarantee Clarification)** | **P0 (Blocker)** | Clarify in UI, marketing, and terms that "100% of sales to the artist" represents 0% platform take-rate, while standard credit card processing fees (Stripe 2.9% + $0.30) are deducted at checkout to prevent misleading claims when an artist receives net funds. | ⏳ Ready |
| **BUMP-03** | Payout Automation | **Automated Retroactive Payout Engine for Held Sales** | **P1** | Build automated queue/webhook listener in Supabase to backfill and disburse held sales when an unonboarded artist subsequently completes Stripe Connect Express setup (replaces manual weekly bank transfers). | ⏳ Ready |
| **BUMP-04** | Security & Auth | **Dynamic OAuth Consent & Passkey Biometric Testing** | **P1** | Complete live testing of Supabase WebAuthn passkeys and third-party consent screens for partner integrations. | ⏳ Ready |
| **BUMP-05** | Legal Protection | **Executed Written Clearances Archive (Max B & Producer Paperwork)** | **P0 (Blocker)** | Establish secure digital repository to store executed copyright clearance letters, producer split sheets, and sample releases to defend against sudden dispute restrictions from Stripe. | ⏳ Ready |

