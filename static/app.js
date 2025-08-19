const messagesEl = document.getElementById("messages");
const formEl = document.getElementById("chat-form");
const inputEl = document.getElementById("user-input");

function addBubble(text, who = "bot") {
	const div = document.createElement("div");
	div.className = `bubble ${who}`;
	div.innerHTML = text
		.replace(/\n\n/g, "<br/><br/>")
		.replace(/\n/g, "<br/>");
	messagesEl.appendChild(div);
	messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addBotAnswer(answer, questions) {
	addBubble(answer, "bot");
	if (Array.isArray(questions) && questions.length) {
		const q = `<div class="small">Для первичной оценки ответьте, пожалуйста:<br/>- ${questions.join("<br/>- ")}</div>`;
		addBubble(q, "bot");
	}
}

formEl.addEventListener("submit", async (e) => {
	e.preventDefault();
	const text = inputEl.value.trim();
	if (!text) return;
	addBubble(text, "user");
	inputEl.value = "";
	try {
		const resp = await fetch("/api/consult", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ message: text }),
		});
		const data = await resp.json();
		addBotAnswer(data.answer, data.questions);
	} catch (err) {
		addBubble(
			"Извините, сервис временно недоступен. Попробуйте позже или оставьте заявку через форму справа.",
			"bot"
		);
	}
});

// Приветственное сообщение
addBotAnswer(
	"Здравствуйте! Я помогу с первичной информацией по банкротству граждан. Опишите вашу ситуацию: суммы долгов, кредиты/МФО, есть ли ИП у приставов, имущество, ипотека.",
	[
		"Сумма долгов и число кредиторов",
		"Есть ли ИП у ФССП и аресты",
		"Есть ли ипотека/залог",
		"Недвижимость/авто/иные активы",
		"Официальный доход, иждивенцы",
	]
);
