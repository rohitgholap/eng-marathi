import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { text } = await request.json();

  if (!text || typeof text !== "string") {
    return NextResponse.json({ error: "Text is required" }, { status: 400 });
  }

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|mr`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.responseStatus !== 200) {
    return NextResponse.json(
      { error: "Translation failed" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    translatedText: data.responseData.translatedText,
  });
}
