const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const getHint = async (req, res) => {
  try {
    const { question } = req.body;

    const prompt = `
You are a SQL tutor helping a student.

Give a helpful hint for solving this SQL question.
DO NOT give the full SQL query.
Only guide conceptually.

Question:
${question}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const hint = completion.choices[0].message.content;

    res.send({
      success: true,
      hint: hint,
    });
  } catch (error) {
    console.log(error);

    res.send({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getHint };
