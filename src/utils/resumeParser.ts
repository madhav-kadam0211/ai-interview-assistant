import mammoth from "mammoth";
import * as pdfjsLib from "pdfjs-dist";

// ✅ Set up local ESM worker (pdfjs v5)
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/legacy/build/pdf.worker.mjs",
  import.meta.url
).toString();

/**
 * Extract text from PDF or DOCX file
 */
export const extractTextFromFile = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;

        if (file.type === "application/pdf") {
          const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
          let fullText = "";

          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const strings = content.items.map((item: any) => item.str);
            fullText += strings.join(" ") + "\n";
          }

          resolve(fullText);
        } else if (
          file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ) {
          const result = await mammoth.extractRawText({ arrayBuffer });
          resolve(result.value);
        } else {
          reject(new Error("Unsupported file type. Please upload PDF or DOCX."));
        }
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Extract candidate information from text
 * Supports Indian phone numbers
 */
export const extractCandidateInfo = (text: string): {
  name: string;
  email: string;
  phone: string;
} => {
  const emailMatch = text.match(
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/
  );

  // Indian phone number (10 digits, optional +91, spaces, or dashes)
  const phoneMatch = text.match(/(?:\+91[-\s]?)?[6-9]\d{9}\b/);

  // Basic name regex (Firstname Lastname) – can be improved later
  const nameMatch = text.match(/(?:^|\n)[A-Z][a-z]+ [A-Z][a-z]+/);

  return {
    name: nameMatch ? nameMatch[0].trim() : "",
    email: emailMatch ? emailMatch[0] : "",
    phone: phoneMatch ? phoneMatch[0] : "",
  };
};
