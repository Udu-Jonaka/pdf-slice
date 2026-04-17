import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import PDFParser from "pdf2json";

// Initialize the Groq client
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const formData = await req.formData();
    let textToAnalyze = "";

    // --- STEP 1: EXTRACT THE TEXT ---
    if (formData.has("text")) {
      textToAnalyze = formData.get("text");
      if (!textToAnalyze.trim()) {
        return NextResponse.json(
          { error: "Provided text is empty" },
          { status: 400 },
        );
      }
    } else if (formData.has("file")) {
      const file = formData.get("file");
      if (!file) {
        return NextResponse.json({ error: "No file found" }, { status: 400 });
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // The pdf2json Implementation (Wrapped in a Promise)
      textToAnalyze = await new Promise((resolve, reject) => {
        // The '1' flag tells it to extract raw text only
        const pdfParser = new PDFParser(null, 1);

        pdfParser.on("pdfParser_dataError", (errData) =>
          reject(errData.parserError),
        );
        pdfParser.on("pdfParser_dataReady", () => {
          // pdf2json encodes the text, so we decode it back to standard English
          resolve(decodeURIComponent(pdfParser.getRawTextContent()));
        });

        pdfParser.parseBuffer(buffer);
      });

      if (!textToAnalyze || textToAnalyze.trim() === "") {
        return NextResponse.json(
          {
            error:
              "Could not extract text. Make sure it is not a scanned image.",
          },
          { status: 400 },
        );
      }
    } else {
      return NextResponse.json({ error: "No input provided" }, { status: 400 });
    }

    // --- STEP 2: SEND TO GROQ ---
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are an expert document analyzer. Read the provided text and return a strict JSON object with exactly four keys:
          - "summary": An accurate, high-level summary that keeps only the main ideas.
          - "keyPoints": An array of strings representing bullet points that extract important info and highlight crucial sentences.
          - "catch": The hidden "catch" or potential red flags the user should be aware of. (If none, say "No major red flags detected.")
          - "actionItems": An array of strings detailing what the user needs to do next. (Keep empty if none).
          Do not include any markdown formatting or introductory text. Only return the JSON object.`,
        },
        {
          role: "user",
          content: textToAnalyze,
        },
      ],
      model: "llama-3.1-8b-instant",
      response_format: { type: "json_object" },
      temperature: 0.2,
    });

    // --- STEP 3: RETURN THE DATA ---
    const result = JSON.parse(completion.choices[0].message.content);
    return NextResponse.json(result);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: `SERVER ERROR` }, { status: 500 });
  }
}
