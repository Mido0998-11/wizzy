const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, delay } = require("@whiskeysockets/baileys")
const pino = require("pino")

async function startWizzySovereign() {
    const { state, saveCreds } = await useMultiFileAuthState('wizzy_session')
    const { version, isLatest } = await fetchLatestBaileysVersion()
    console.log(`🔱 استخدام نسخة واتساب: ${version}, هل هي الأحدث؟ ${isLatest}`)

    const sock = makeWASocket({
        version,
        auth: state,
        printQRInTerminal: false,
        logger: pino({ level: "fatal" }), // قللنا الـ Logs عشان نركز على الكود
        browser: ["Wizzy Sovereign", "Safari", "1.0.0"], // تغيير المتصفح بيساعد في الربط
        syncFullHistory: false
    })

    if (!sock.authState.creds.registered) {
        const phoneNumber = "249XXXXXXXXX" // رقمك
        
        // تأخير 6 ثواني عشان نضمن استقرار السوكيت
        await delay(6000)
        try {
            let code = await sock.requestPairingCode(phoneNumber)
            code = code?.match(/.{1,4}/g)?.join("-") || code
            console.log(`\n\n🔱 يا إمبراطور.. كودك الجديد والنظيف هو: 【 ${code} 】\n\n`)
        } catch (err) {
            console.log("❌ المكتبة واجهت مشكلة في طلب الكود، جاري المحاولة...")
        }
    }

    sock.ev.on('creds.update', saveCreds)
    
    // ... باقي كود استقبال الرسائل ...
}

startWizzySovereign()
