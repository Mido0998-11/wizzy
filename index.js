// داخل جزء استقبال الرسائل (messages.upsert)
if (text === 'الخدمات') {
    const sections = [
        {
            title: "🔱 خدمات الإمبراطورية",
            rows: [
                {title: "تحميل تيك توك", rowId: "1", description: "تحميل بدون علامة مائية"},
                {title: "تحميل MP3", rowId: "2", description: "استخراج الصوت فقط"},
                {title: "الدعم الفني", rowId: "3", description: "تواصل مع المطور مباشرة"}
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
