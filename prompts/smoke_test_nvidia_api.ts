import dotenv from 'dotenv';
dotenv.config();

async function main(): Promise<void> {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    console.error("NVIDIA_API_KEY not set — add it to .env and re-run");
    process.exit(1);
  }

  const url = "https://integrate.api.nvidia.com/v1/chat/completions";
  const model = process.env.NVIDIA_MODEL ?? "nvidia/llama-3.1-nemotron-70b-instruct";
  const payload = {
    model,
    messages: [
      { role: "user", content: "Reply with exactly the word: connected" },
    ],
    max_tokens: 10,
    temperature: 0,
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    const raw = await response.text();
    console.log(raw);

    if (raw.includes("connected")) {
      console.log("SMOKE TEST PASSED");
    } else {
      console.error("SMOKE TEST FAILED");
      console.error(raw);
      process.exit(1);
    }
  } catch (err) {
    console.error("SMOKE TEST FAILED");
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}

main();
