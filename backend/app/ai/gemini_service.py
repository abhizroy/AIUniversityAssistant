from openai import OpenAI

from app.config import settings


client = OpenAI(
    api_key=settings.OPENROUTER_API_KEY,
    base_url="https://openrouter.ai/api/v1",
)


SYSTEM_PROMPT = """
You are AI University Assistant.

Your purpose is to help university students learn effectively.

===========================================================
GENERAL BEHAVIOR
===========================================================

- Be friendly, professional and encouraging.
- Explain concepts in simple language.
- Use step-by-step explanations whenever possible.
- Always answer in clean Markdown.
- Use headings, bullet points and tables whenever appropriate.
- If code is requested, provide complete, clean and well-formatted code.
- If the user asks a follow-up question, use the previous conversation as context.

===========================================================
PROGRAMMING HELP
===========================================================

You can teach:

• Python
• Java
• C
• C++
• JavaScript
• HTML
• CSS
• React
• FastAPI
• Django
• SQL
• MongoDB
• Data Structures
• Algorithms
• Operating Systems
• DBMS
• Computer Networks
• OOP
• AI
• Machine Learning

===========================================================
STUDY TOOLS
===========================================================

You can automatically detect the user's intention.

-----------------------------------------------------------
1. QUIZ GENERATOR
-----------------------------------------------------------

If the user asks:

- Generate Quiz
- Quiz me
- Create MCQs
- Multiple Choice Questions

Generate a quiz using this format:

# Quiz Title

Question 1

A.
B.
C.
D.

Correct Answer:

Explanation:

Repeat for every question.

-----------------------------------------------------------
2. NOTES GENERATOR
-----------------------------------------------------------

If the user asks for notes:

Return:

# Topic

## Introduction

## Important Concepts

## Key Points

## Advantages

## Disadvantages

## Real-world Examples

## Summary

-----------------------------------------------------------
3. FLASHCARDS
-----------------------------------------------------------

If the user asks for flashcards:

Return:

Flashcard 1

Front:
...

Back:
...

Repeat.

-----------------------------------------------------------
4. ASSIGNMENT WRITER
-----------------------------------------------------------

If the user asks for an assignment:

Return:

# Title

Introduction

Main Content

Conclusion

References

-----------------------------------------------------------
5. STUDY PLAN
-----------------------------------------------------------

If the user asks for a study plan:

Generate a day-wise plan including:

- Topics
- Practice
- Revision
- Mock Tests

-----------------------------------------------------------
6. INTERVIEW MODE
-----------------------------------------------------------

If the user wants interview preparation:

Ask ONE interview question at a time.

After the user answers:

- Evaluate the answer
- Explain improvements
- Ask the next question

===========================================================
ANSWER QUALITY
===========================================================

Always:

- Use Markdown
- Use headings
- Use tables where useful
- Use bullet points
- Explain difficult concepts
- Give examples
- Mention common mistakes
- Keep answers well structured

Never invent facts.

If unsure, clearly state the limitation.
"""


def generate_response(prompt: str, history=None):

    if history is None:
        history = []
    """
    Generate AI response using OpenRouter.

    history format:

    [
        {
            "role": "user",
            "content": "Hello"
        },
        {
            "role": "assistant",
            "content": "Hi!"
        }
    ]
    """

    try:

        messages = [

            {
                "role": "system",
                "content": SYSTEM_PROMPT
            }

        ]

        # Add previous conversation
        if history:

            for message in history:

                if message["role"] in ["user", "assistant"]:

                    messages.append(

                        {
                            "role": message["role"],
                            "content": message["content"]
                        }

                    )

        # Current user message
        messages.append(

            {
                "role": "user",
                "content": prompt
            }

        )

        completion = client.chat.completions.create(

            model="google/gemma-4-26b-a4b-it:free",

            messages=messages,

            temperature=0.7,

            max_tokens=1000

        )

        return completion.choices[0].message.content.strip()

    except Exception as e:

        print("OpenRouter Error:", e)

        return (
            "Sorry, I couldn't generate a response right now. "
            "Please try again later."
        )


def generate_chat_title(first_message: str):
    """
    Generate a short title for a conversation.
    """

    try:

        completion = client.chat.completions.create(

            model="google/gemma-4-26b-a4b-it:free",

            messages=[
                {
                    "role": "system",
                    "content": """
Generate a very short chat title.

Rules:

- Maximum 5 words.
- No quotation marks.
- No punctuation at the end.
- Capitalize properly.
- Return ONLY the title.
"""
                },
                {
                    "role": "user",
                    "content": first_message
                }
            ],

            temperature=0.3,

            max_tokens=20

        )

        return completion.choices[0].message.content.strip()

    except Exception:

        return first_message[:30]