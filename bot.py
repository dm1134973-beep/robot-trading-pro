import os
import base64
import anthropic
from telegram import Update
from telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes, CommandHandler

TELEGRAM_TOKEN = os.environ.get("TELEGRAM_TOKEN")
ANTHROPIC_KEY = os.environ.get("ANTHROPIC_KEY")

client = anthropic.Anthropic(api_key=ANTHROPIC_KEY)

SYSTEM_PROMPT = """Tu es un expert en trading binaire sur Pocket Options et Quotex.
Analyse le graphique envoyé et réponds TOUJOURS avec ce format exact:

🎯 SIGNAL: CALL ↑ ou PUT ↓
⏱️ DURÉE: 2 minutes
💪 CONFIANCE: X/10
📊 RAISON: [2-3 phrases max]
⚠️ RISQUE: faible / modéré / élevé
💰 MISE: 2-3% du capital maximum

Sois précis et factuel. Si le graphique est flou ou peu clair, dis-le."""

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "👋 Bienvenue sur *TradeAI 2025* 🤖\n\n"
        "📸 Envoie une *capture d'écran* de ton graphique\n"
        "⚡ Signal en 5 secondes\n\n"
        "✅ Pocket Options & Quotex\n"
        "⏱️ Trades de 2 minutes",
        parse_mode="Markdown"
    )

async def handle_photo(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text("⏳ Analyse du graphique en cours...")
    photo = update.message.photo[-1]
    file = await context.bot.get_file(photo.file_id)
    photo_bytes = await file.download_as_bytearray()
    image_b64 = base64.standard_b64encode(photo_bytes).decode("utf-8")
    response = client.messages.create(
        model="claude-opus-4-5",
        max_tokens=500,
        system=SYSTEM_PROMPT,
        messages=[{
            "role": "user",
            "content": [
                {"type": "image", "source": {"type": "base64", "media_type": "image/jpeg", "data": image_b64}},
                {"type": "text", "text": "Analyse ce graphique et donne le signal de trading."}
            ]
        }]
    )
    await update.message.reply_text(response.content[0].text)

async def handle_text(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text("📸 Envoie-moi une photo de ton graphique pour obtenir un signal !")

app = ApplicationBuilder().token(TELEGRAM_TOKEN).build()
app.add_handler(CommandHandler("start", start))
app.add_handler(MessageHandler(filters.PHOTO, handle_photo))
app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_text))
app.run_polling()
