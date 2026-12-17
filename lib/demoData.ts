export interface DemoConversation {
  id: string;
  title: string;
  badge: string;
  messages: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

export const DEMO_CONVERSATIONS: DemoConversation[] = [
  {
    id: "senior-citizen",
    title: "72-Year-Old Senior Citizen",
    badge: "Age 70+ Coverage",
    messages: [
      {
        role: "user",
        content: "I am 72 years old, can I get Ayushman card?",
      },
      {
        role: "assistant",
        content: `**Eligible?** Yes

**Why:** Under the expanded Ayushman Bharat PM-JAY scheme approved by the Government of India, ALL senior citizens aged 70 years and above are eligible for free health coverage up to ₹5 lakh per year, irrespective of their income, caste, or economic status. You will receive an exclusive 'Ayushman Vay Vandana Card'.

**Documents:**
* Must bring: Aadhaar Card (mandatory for identity and age verification)
* May be asked for: Ration Card (for family linking), active mobile number linked to Aadhaar for OTP verification

**What to do next:** Visit your nearest Village Common Service Centre (CSC) or Gram Panchayat office with your original Aadhaar card to complete e-KYC.

**Source:** National Health Authority (NHA) / PM-JAY Senior Citizen Expansion Guidelines`,
      },
    ],
  },
  {
    id: "rickshaw-puller",
    title: "Urban Rickshaw Puller",
    badge: "Urban Worker Category",
    messages: [
      {
        role: "user",
        content: "I am a rickshaw puller in a city, am I eligible for Ayushman Bharat?",
      },
      {
        role: "assistant",
        content: `**Eligible?** Yes

**Why:** Transport workers, rickshaw pullers, auto drivers, cart pullers, and conductors are explicitly classified as eligible occupational beneficiaries under the Socio-Economic and Caste Census (SECC 2011) urban occupational categories for PM-JAY.

**Documents:**
* Must bring: Aadhaar Card (original), Ration Card or Family ID
* May be asked for: Transport worker ID / Driving license (if available), Aadhaar-linked mobile phone

**What to do next:** Visit a nearby CSC or government hospital Arogya Mitra desk to check your name in the beneficiary list and print your golden card.

**Source:** Socio-Economic and Caste Census (SECC) / PM-JAY Guidelines`,
      },
    ],
  },
  {
    id: "documents-needed",
    title: "Required Documents",
    badge: "Document Checklist",
    messages: [
      {
        role: "user",
        content: "Which documents do I need for Ayushman card?",
      },
      {
        role: "assistant",
        content: `**Eligible?** Needs verification

**Why:** To determine your eligibility and issue your Ayushman card at the village service centre, standard government-issued identification and family proofs are required.

**Documents:**
* Must bring: Aadhaar Card (mandatory for every family member seeking a card), Ration Card or state Family ID (to verify family composition)
* May be asked for: Active mobile phone linked with Aadhaar (to receive 6-digit e-KYC OTP), PM-JAY family letter / slip if previously received, Disability certificate or Age proof if applying under special categories

**What to do next:** Carry the original documents to your nearest Gram Panchayat Common Service Centre (CSC) or Arogya Mitra counter at any empanelled hospital.

**Source:** Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (NHA)`,
      },
    ],
  },
];
