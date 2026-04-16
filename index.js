const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require("@whiskeysockets/baileys")
const pino = require("pino")

async function startWizzySovereign() {
    const { state, saveCreds } = await useMultiFileAuthState('wizzy_session')
    const { version } = await fetchLatestBaileysVersion()

    const sock = makeWASocket({
        version,
        auth: state,
        printQRInTerminal: false,
        logger: pino({ level: "silent" }),
        browser: ["Ubuntu", "Chrome", "20.0.04"]
    })

    // 1. طلب كود الربط إذا لم تكن مسجلاً
    if (!sock.authState.creds.registered) {
        // ⚠️ حط رقمك هنا بمفتاح الدولة (مثلاً 249000000000)
        const phoneNumber = "249XXXXXXXXX" 
        
        setTimeout(async () => {
            try {
                let code = await sock.requestPairingCode(phoneNumber)
                code = code?.match(/.{1,4}/g)?.join("-") || code
                console.log(`\n\n🔱 يا إمبراطور.. كود الربط الخاص بك هو: 【 ${code} 】\n\n`)
            } catch (err) {
                console.error("خطأ في جلب الكود، تأكد من الرقم!")
            }
        }, 5000)
    }

    sock.ev.on('creds.update', saveCreds)

    // 2. استقبال الرسائل والردود (هنا المكان الصحيح لكلمة text)
    sock.ev.on('messages.upsert', async ({ messages }) => {
        const msg = messages[0]
        if (!msg.message || msg.key.fromMe) return

        const sender = msg.key.remoteJid
        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || ""

        // --- ردود ذكية محترمة ---
        
        if (text === 'سلام') {
            await sock.sendMessage(sender, { text: 'وعليكم السلام يا ملك! 👑 كيف يمكن لـ Wizzy Sovereign خدمتك؟' })
        }

        if (text === 'الخدمات') {
            const sections = [
                {
                    title: "🔱 خدمات الإمبراطورية",
                    rows: [
                        {title: "تحميل تيك توك", rowId: "1", description: "جودة HD بدون علامة مائية"},
                        {title: "تحميل MP3", rowId: "2", description: "استخراج الصوت فقط"},
                        {title: "الدعم الفني", rowId: "3", description: "تواصل مع المطور"}
                    ]
                }
            ]
            const listMessage = {
                text: "أهلاً بك في Wizzy Sovereign. يرجى اختيار الخدمة المطلوبة من القائمة أدناه:",
                footer: "Wizzy Sovereign System © 2026",
                title: "🔱 القائمة الرئيسية",
                buttonText: "اختر من هنا",
                sections
            }
            await sock.sendMessage(sender, listMessage)
        }
    })

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update
        if (connection === 'close') {
            console.log("إعادة الاتصال...")
            startWizzySovereign()
        } else if (connection === 'open') {
            console.log("✅ البوت متصل الآن بنجاح يا إمبراطور!")
        }
    })
}

startWizzySovereign()
