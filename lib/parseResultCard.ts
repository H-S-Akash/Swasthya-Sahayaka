export interface ResultCardData {
  eligible: string;
  statusType: "eligible" | "maybe" | "ineligible";
  why: string;
  mustBring: string[];
  mayBeAsked: string[];
  steps: string[];
  whatToDoNext?: string;
  source: string;
  rawText?: string;
}

/**
 * Robust parser for ResultCard format from LLM output or local rule fallback.
 * Returns null if "**Eligible?**" is not present or structure cannot be parsed.
 */
export function parseResultCard(text: string): ResultCardData | null {
  if (!text || !text.includes("**Eligible?**")) {
    return null;
  }

  try {
    // 1. Extract Eligible value
    const eligibleMatch = text.match(/\*\*Eligible\?\*\*\s*([^\n\r*]+)/i);
    const eligibleRaw = eligibleMatch ? eligibleMatch[1].trim() : "";
    if (!eligibleRaw) return null;

    const lower = eligibleRaw.toLowerCase();
    let statusType: "eligible" | "maybe" | "ineligible" = "eligible";
    if (
      lower.includes("not eligible") ||
      lower.includes("ineligible") ||
      /\bno\b/i.test(lower) ||
      lower.includes("नहीं") ||
      lower.includes("अपात्र") ||
      lower.includes("ಅರ್ಹರಲ್ಲ") ||
      lower.includes("ಇಲ್ಲ") ||
      lower.includes("தகுதியற்ற") ||
      lower.includes("అర్హులు కారు") ||
      lower.includes("যোগ্য নন") ||
      lower.includes("അർഹതയില്ല")
    ) {
      statusType = "ineligible";
    } else if (
      lower.includes("needs verification") ||
      lower.includes("maybe") ||
      lower.includes("जांच") ||
      lower.includes("शायद") ||
      lower.includes("संभवतः") ||
      lower.includes("ಪರಿಶೀಲನೆ") ||
      lower.includes("ಇರಬಹುದು") ||
      lower.includes("ಬಹುಶಃ") ||
      lower.includes("வாய்ப்புள்ளது") ||
      lower.includes("అవకాశం ఉంది") ||
      lower.includes("कदाचित") ||
      lower.includes("সম্ভবত") ||
      lower.includes("സാധ്യതയുണ്ട്") ||
      lower.includes("pending") ||
      lower.includes("requires verification")
    ) {
      statusType = "maybe";
    } else {
      // Yes, Likely, Eligible, हाँ, ಹೌದು, ಅರ್ಹರು
      statusType = "eligible";
    }

    // 2. Extract Why
    let why = "";
    const whyMatch = text.match(
      /\*\*Why:\*\*\s*([\s\S]*?)(?=\*\*Documents(?:\s+to\s+bring)?:|\*\*What to do next:|$)/i
    );
    if (whyMatch) {
      why = whyMatch[1].trim();
    }

    // 3. Extract Documents (**Documents:** or **Documents to bring:**)
    const mustBring: string[] = [];
    const mayBeAsked: string[] = [];

    const docsBlockMatch = text.match(
      /\*\*Documents(?:\s+to\s+bring)?:\*\*([\s\S]*?)(?=\*\*What to do next:|\*\*Source:|$)/i
    );
    if (docsBlockMatch) {
      const docsText = docsBlockMatch[1];

      // Must bring
      const mustMatch = docsText.match(
        /(?:\*|•|-)?\s*Must bring:\s*([\s\S]*?)(?=(?:\*|•|-)?\s*May be asked for:|$)/i
      );
      if (mustMatch) {
        const rawMust = mustMatch[1].trim();
        rawMust.split(/\n+/).forEach((line) => {
          const cleaned = line.replace(/^[\s*•\-]+/, "").trim();
          if (cleaned) {
            if (cleaned.includes(",") && !cleaned.includes("(") && cleaned.length > 50) {
              cleaned.split(",").forEach((sub) => {
                if (sub.trim()) mustBring.push(sub.trim());
              });
            } else {
              mustBring.push(cleaned);
            }
          }
        });
      }

      // May be asked for
      const mayMatch = docsText.match(/(?:\*|•|-)?\s*May be asked for:\s*([\s\S]*?)$/i);
      if (mayMatch) {
        const rawMay = mayMatch[1].trim();
        rawMay.split(/\n+/).forEach((line) => {
          const cleaned = line.replace(/^[\s*•\-]+/, "").trim();
          if (cleaned) {
            mayBeAsked.push(cleaned);
          }
        });
      }
    }

    // 4. Extract What to do next (parse into numbered steps)
    let whatToDoNext = "";
    const steps: string[] = [];
    const nextMatch = text.match(/\*\*What to do next:\*\*\s*([\s\S]*?)(?=\*\*Source:|$)/i);
    if (nextMatch) {
      whatToDoNext = nextMatch[1].trim();
      whatToDoNext.split(/\n+/).forEach((line) => {
        const cleaned = line.replace(/^(\d+[\.\)]|\*|•|-)\s*/, "").trim();
        if (cleaned) {
          steps.push(cleaned);
        }
      });
    }

    // 5. Extract Source
    let source = "";
    const sourceMatch = text.match(/\*\*Source:\*\*\s*([\s\S]*?)$/i);
    if (sourceMatch) {
      source = sourceMatch[1].trim();
    }

    return {
      eligible: eligibleRaw,
      statusType,
      why,
      mustBring: mustBring.length > 0 ? mustBring : ["Aadhaar Card", "Ration Card or Family ID"],
      mayBeAsked,
      steps:
        steps.length > 0
          ? steps
          : [
              "Visit your nearest Village Service Centre (CSC) or Arogya Mitra desk.",
              "Complete biometric e-KYC.",
              "Collect your Ayushman golden card.",
            ],
      whatToDoNext,
      source: source || "National Health Authority (NHA) / PM-JAY",
      rawText: text,
    };
  } catch (err) {
    console.warn("Failed parsing ResultCard, falling back to plain bubble:", err);
    return null;
  }
}
