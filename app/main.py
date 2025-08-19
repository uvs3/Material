from pathlib import Path
from typing import List, Dict

from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent.parent
TEMPLATES_DIR = BASE_DIR / "templates"
STATIC_DIR = BASE_DIR / "static"

app = FastAPI(title="Первичная консультация по банкротству физлиц")

# Static and templates
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")
templates = Jinja2Templates(directory=str(TEMPLATES_DIR))


class ConsultRequest(BaseModel):
	message: str


def generate_primary_response(message: str) -> Dict[str, str | List[str]]:
	text = (message or "").strip()
	lower = text.lower()

	answers: List[str] = []

	# Общая вводная
	answers.append(
		"Спасибо за обращение. Ниже — общая информация о банкротстве граждан по 127‑ФЗ. Это не является юридической консультацией; точный вывод возможен только после изучения документов."
	)

	# Ключевые блоки-правила (без жёстких цифр/дат)
	if any(k in lower for k in ["мфц", "внесудеб", "внесудебное"]):
		answers.append(
			"Внесудебная процедура через МФЦ возможна при соблюдении установленных законом условий: определённый диапазон суммы долга, отсутствие имущества для реализации, завершённые и безрезультатные исполнительные производства. Итог — публикация в ЕФРСБ и автоматические последствия как при судебной процедуре."
		)

	if any(k in lower for k in ["суд", "арбитраж", "заявление о банкротстве"]):
		answers.append(
			"Судебная процедура проходит в арбитражном суде: подаётся заявление, вводится реструктуризация долгов либо сразу реализация имущества. Назначается финансовый управляющий, действуют моратории и ограничения, формируется реестр требований кредиторов."
		)

	if any(k in lower for k in ["ипотек", "единственн", "жиль", "квартира", "дом"]):
		answers.append(
			"Единственное жильё обычно не подлежит реализации, за исключением предмета ипотеки. Ипотечное жильё рассматривается отдельно в зависимости от условий залога и позиции кредитора."
		)

	if any(k in lower for k in ["алим", "вред", "деликт", "штраф", "неусто", "налог", "пеня"]):
		answers.append(
			"Есть категории обязательств, которые, как правило, не списываются: алименты, возмещение вреда жизни/здоровью, некоторые штрафы и публичные платежи. По иным долгам возможна полная либо частичная реструктуризация/списание."
		)

	if any(k in lower for k in ["кредит", "микрозайм", "займ", "карта", "долг"]):
		answers.append(
			"Задолженности по кредитам и займам — типичный предмет процедуры. По итогам процедуры такие долги могут быть списаны при отсутствии оснований для отказа (недобросовестность, скрытие имущества и т.п.)."
		)

	if any(k in lower for k in ["пристав", "исполнительн", "фссп", "арест", "взыскан"]):
		answers.append(
			"При введении процедуры исполнительные производства обычно приостанавливаются, а новые взыскания ограничиваются. Вопросы с арестами и запретами решаются в рамках дела о банкротстве."
		)

	# Уточняющие вопросы для первичной оценки
	screener_questions = [
		"Примерная сумма совокупной задолженности и число кредиторов?",
		"Есть ли действующие или завершённые исполнительные производства у ФССП?",
		"Имеется ли недвижимость/авто, доли в имуществе, дорогостоящее движимое имущество?",
		"Есть ли ипотека, залоговое имущество?",
		"Какой официальный доход и наличие иждивенцев?",
		"Были ли крупные сделки/подарки/вывод активов за последние 3 года?",
	]

	# Сводный ответ
	answer = "\n\n".join(answers) if answers else (
		"Банкротство граждан регулируется 127‑ФЗ. Возможны судебная и внесудебная процедуры, последствия различаются. Для оценки перспектив требуется анализ долгов, имущества, доходов и исполнительных производств."
	)

	# Финальное сообщение и дисклеймер
	closing = (
		"\n\nВажно: итоговые выводы и подготовка документов делаются после проверки материалов. Предлагаем бесплатную первичную оценку: пришлите сумму долга, список кредиторов, статус ИП (ФССП), сведения об имуществе и доходах."
	)

	return {
		"answer": answer + closing,
		"questions": screener_questions,
	}


@app.get("/", response_class=HTMLResponse)
async def index(request: Request) -> HTMLResponse:
	return templates.TemplateResponse("index.html", {"request": request})


@app.post("/api/consult")
async def consult(req: ConsultRequest) -> JSONResponse:
	resp = generate_primary_response(req.message)
	return JSONResponse(resp)


@app.post("/contact")
async def contact(
	name: str = Form(...),
	phone: str = Form(""),
	email: str = Form(""),
	comment: str = Form("")
) -> RedirectResponse:
	# В проде здесь — сохранение в БД/CRM, отправка уведомления
	print("[LEAD]", {"name": name, "phone": phone, "email": email, "comment": comment})
	return RedirectResponse(url="/", status_code=303)


if __name__ == "__main__":
	import uvicorn
	uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
