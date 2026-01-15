const axios = require("axios");

(async () => {
  try {
    const res = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama3-8b-8192",
        messages: [{ role: "user", content: "Say hello in JSON" }],
      },
      {
        headers: {
          Authorization: `Bearer YOUR_GROQ_KEY_HERE`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("SUCCESS:", res.data.choices[0].message.content);
  } catch (err) {
    console.error("FAILED:", err.response?.data || err.message);
  }
})();
