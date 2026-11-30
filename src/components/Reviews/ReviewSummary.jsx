import { gemini, googleAI } from "@genkit-ai/googleai";
import { genkit } from "genkit";
import { getReviewsByVenueId } from "@/src/lib/firebase/firestore.js";
import { getAuthenticatedAppForUser } from "@/src/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";

export async function GeminiSummary({ venueId }) {
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const reviews = await getReviewsByVenueId(
    getFirestore(firebaseServerApp),
    venueId
  );

  if (!reviews?.length) {
    return null;
  }

  const reviewSeparator = "@";
  const prompt = `
    Based on the following music venue reviews, 
    where each review is separated by a '${reviewSeparator}' character, 
    create a one-sentence summary of what people think of the venue. 

    Here are the reviews: ${reviews.map((review) => review.text).join(reviewSeparator)}
  `;

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error(
        'GEMINI_API_KEY not set. Set it with "firebase apphosting:secrets:set GEMINI_API_KEY"'
      );
    }

    const ai = genkit({
      plugins: [googleAI({ models: ["gemini-3.6-flash"] })],
      model: gemini("gemini-3.6-flash"),
    });
    const { text } = await ai.generate(prompt);
    const countLabel =
      reviews.length === 1
        ? "1 review"
        : `${reviews.length} reviews`;

    return (
      <section
        className="ai-summary"
        aria-labelledby="ai-summary-heading"
      >
        <h2 id="ai-summary-heading">
          <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
          What people are saying
        </h2>
        <p className="ai-summary__text">{text}</p>
        <p className="ai-summary__attribution">
          AI-generated summary of {countLabel} · Gemini
        </p>
      </section>
    );
  } catch (e) {
    console.error(e);
    return (
      <p className="ai-summary__error" role="status">
        Review summary unavailable right now.
      </p>
    );
  }
}

export function GeminiSummarySkeleton() {
  return (
    <section className="ai-summary" aria-busy="true">
      <h2>
        <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
        What people are saying
      </h2>
      <p className="ai-summary__attribution">Summarizing reviews with Gemini…</p>
    </section>
  );
}
