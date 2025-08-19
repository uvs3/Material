from flask import Flask, render_template, request, jsonify
import os

try:
    import openai
except ImportError:
    openai = None  # If library not available, we will handle later

app = Flask(__name__, template_folder="templates", static_folder="static")

# Load OpenAI API key from env variable if available
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if openai and OPENAI_API_KEY:
    openai.api_key = OPENAI_API_KEY

# Disclaimer message appended to every answer
DISCLAIMER = (
    "\n\nВажно: данная консультация носит лишь ознакомительный характер и не является "
    "официальным юридическим заключением. Для получения полноценной юридической помощи "
    "рекомендуем обратиться к специалисту юридического агентства."
)

@app.route("/")
def index():
    """Render the main page"""
    return render_template("index.html")

@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json()
    question = data.get("question", "").strip()

    if not question:
        return jsonify({"error": "Пожалуйста, введите вопрос."}), 400

    # If OpenAI configured, use it to generate answer
    if openai and OPENAI_API_KEY:
        try:
            completion = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[
                    {
                        "role": "system",
                        "content": (
                            "Вы — опытный юрист, специалист по банкротству физических лиц по "
                            "законодательству Российской Федерации. Отвечайте на вопросы кратко, "
                            "по существу, понятным языком."
                        ),
                    },
                    {"role": "user", "content": question},
                ],
                temperature=0.6,
                max_tokens=1024,
            )
            answer = completion.choices[0].message["content"].strip()
        except Exception as e:
            answer = (
                "Извините, произошла ошибка при обращении к сервису. Попробуйте позже или "
                "свяжитесь с нашим специалистом."
            )
    else:
        # Fallback stub response
        answer = (
            "Спасибо за ваш вопрос. Наш специалист рассмотрит его и свяжется с вами. Для "
            "оперативной консультации позвоните по телефону, указанному на сайте."
        )

    return jsonify({"answer": answer + DISCLAIMER})


if __name__ == "__main__":
    # Run with debug mode for development
    port = int(os.getenv("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)