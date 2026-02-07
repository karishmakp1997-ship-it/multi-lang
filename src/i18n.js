import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          "hero.title": "Create <span>Premium</span> Resumes in Seconds",
          "hero.badge": "AI-Powered",
          "hero.desc": "Generate ATS-friendly resumes with intelligent templates and professional designs. Download as PDF instantly.",
          "hero.stats.fast": "⚡ 10x Faster",
          "hero.stats.ats": "✅ 95% ATS Pass",
          "hero.cta": "Generate My Resume",
          
          "navbar.form": "Form",
          "navbar.preview": "Preview", 
          "navbar.templates": "Templates",
          "navbar.export": "Export",
          
          "form.name": "👤 Full Name",
          "form.title": "💼 Job Title",
          "form.email": "📧 Email",
          "form.summary": "📝 Professional Summary",
          "form.experience": "💼 Work Experience",
          "form.company": "Company",
          "form.role": "Role",
          "form.duration": "Duration (2023-Present)",
          "form.desc": "Key achievements...",
          "form.addExp": "+ Add More Experience",
          "form.education": "🎓 Education",
          "form.degree": "Degree",
          "form.school": "School",
          "form.year": "Year",
          "form.skills": "🛠️ Skills (comma separated)",
          "form.generate": "✨ Generate Premium Resume",
          
          "preview.back": "← Back to Form",
          "templates.title": "🎨 Choose Premium Template",
          "templates.modern": "Modern",
          "templates.classic": "Classic", 
          "templates.creative": "Creative",
          "templates.modernDesc": "Clean ATS-friendly design",
          "templates.classicDesc": "Traditional professional look",
          "templates.creativeDesc": "Stand out with unique styling",
          "templates.select": "Select Template",
          
          "export.title": "📥 Export Your Resume",
          "export.pdf": "PDF",
          "export.word": "Word",
          "export.json": "JSON",
          "export.link": "Share Link",
          "export.pdfDesc": "Best for ATS + Printing",
          "export.wordDesc": "Editable .docx format",
          "export.jsonDesc": "Developer friendly data",
          "export.linkDesc": "Public sharing URL",
          
          "logo": "AI<span>Resume</span>"
        }
      },
      ta: {
        translation: {
          "hero.title": "வினாடிகளில் <span>பிரீமியம்</span> ரெஸ்யூம்கள் உருவாக்குங்கள்",
          "hero.badge": "AI-ஆல் இயக்கப்படுகிறது",
          "hero.desc": "உளவியல் டெம்ப்ளேட்டுகள் மற்றும் தொழில்முறை வடிவமைப்புகளுடன் ATS-அனुकூலமான ரெஸ்யூம்களை உருவாக்குங்கள். உடனடியாக PDF ஆக பதிவிறக்கம் செய்யுங்கள்.",
          "hero.stats.fast": "⚡ 10x வேகமாக",
          "hero.stats.ats": "✅ 95% ATS தேர்வு",
          "hero.cta": "எனது ரெஸ்யூமை உருவாக்கு",
          
          "navbar.form": "படிவம்",
          "navbar.preview": "முன்னோட்டம்",
          "navbar.templates": "டெம்ப்ளேட்டுகள்",
          "navbar.export": "ஏற்றுமதி",
          
          "form.name": "👤 முழு பெயர்",
          "form.title": "💼 பணி பதவி",
          "form.email": "📧 மின்னஞ்சல்",
          "form.summary": "📝 தொழில்முறை சுருக்கம்",
          "form.experience": "💼 வேலை அனுபவம்",
          "form.company": "நிறுவனம்",
          "form.role": "பணி",
          "form.duration": "கால அளவு (2023-இன்று வரை)",
          "form.desc": "முக்கிய சாதனைகள்...",
          "form.addExp": "+ மேலும் அனுபவம் சேர்க்கவும்",
          "form.education": "🎓 கல்வி",
          "form.degree": "பட்டம்",
          "form.school": "பள்ளி/கல்லூரி",
          "form.year": "வருடம்",
          "form.skills": "🛠️ திறன்கள் (காற்புள்ளி பிரித்து)",
          "form.generate": "✨ பிரீமியம் ரெஸ்யூம் உருவாக்கு",
          
          "preview.back": "← படிவத்திற்கு திரும்பு",
          "templates.title": "🎨 பிரீமியம் டெம்ப்ளேட் தேர்ந்தெடுக்கவும்",
          "templates.modern": "நவீன",
          "templates.classic": "கிளாசிக்",
          "templates.creative": "படைப்பாற்றல்",
          "templates.modernDesc": "சுத்தமான ATS-அனुकூலமான வடிவமைப்பு",
          "templates.classicDesc": "பாரம்பரிய தொழில்முறை தோற்றம்",
          "templates.creativeDesc": "தனித்துவமான வடிவமைப்புடன் சிறப்பாகத் தெரியுங்கள்",
          "templates.select": "டெம்ப்ளேட் தேர்ந்தெடுக்கவும்",
          
          "export.title": "📥 உங்கள் ரெஸ்யூமை ஏற்றுமதி செய்யுங்கள்",
          "export.pdf": "PDF",
          "export.word": "Word",
          "export.json": "JSON",
          "export.link": "பகிரவும் இணைப்பு",
          "export.pdfDesc": "ATS + அச்சிடுதலுக்கு சிறந்தது",
          "export.wordDesc": "திருத்தக்கூடிய .docx வடிவம்",
          "export.jsonDesc": "டெவலப்பருக்கு ஏற்ற தரவு",
          "export.linkDesc": "பொது பகிர்வுக்கு URL",
          
          "logo": "AI<span>ரெஸ்யூம்</span>"
        }
      },
      hi: {
        translation: {
          "hero.title": "<span>प्रीमियम</span> रेज्यूमे बनाएं कुछ ही सेकंड में",
          "hero.badge": "AI-संचालित",
          "hero.desc": "बुद्धिमान टेम्पलेट्स और प्रोफेशनल डिजाइनों के साथ ATS-अनुकूल रेज्यूमे बनाएं। तुरंत PDF डाउनलोड करें।",
          "hero.stats.fast": "⚡ 10x तेज",
          "hero.stats.ats": "✅ 95% ATS पास",
          "hero.cta": "मेरा रेज्यूमे बनाएं",
          
          "navbar.form": "फॉर्म",
          "navbar.preview": "पूर्वावलोकन",
          "navbar.templates": "टेम्पलेट्स",
          "navbar.export": "निर्यात",
          
          "form.name": "👤 पूरा नाम",
          "form.title": "💼 नौकरी का शीर्षक",
          "form.email": "📧 ईमेल",
          "form.summary": "📝 पेशेवर सारांश",
          "form.experience": "💼 कार्य अनुभव",
          "form.company": "कंपनी",
          "form.role": "भूमिका",
          "form.duration": "अवधि (2023-वर्तमान)",
          "form.desc": "मुख्य उपलब्धियां...",
          "form.addExp": "+ अधिक अनुभव जोड़ें",
          "form.education": "🎓 शिक्षा",
          "form.degree": "डिग्री",
          "form.school": "स्कूल",
          "form.year": "वर्ष",
          "form.skills": "🛠️ स्किल्स (कॉमा से अलग)",
          "form.generate": "✨ प्रीमियम रेज्यूमे बनाएं",
          
          "preview.back": "← फॉर्म पर वापस",
          "templates.title": "🎨 प्रीमियम टेम्पलेट चुनें",
          "templates.modern": "मॉडर्न",
          "templates.classic": "क्लासिक",
          "templates.creative": "क्रिएटिव",
          "templates.modernDesc": "स्वच्छ ATS-अनुकूल डिजाइन",
          "templates.classicDesc": "पारंपरिक प्रोफेशनल लुक",
          "templates.creativeDesc": "अद्वितीय स्टाइलिंग के साथ अलग दिखें",
          "templates.select": "टेम्पलेट चुनें",
          
          "export.title": "📥 अपना रेज्यूमे एक्सपोर्ट करें",
          "export.pdf": "PDF",
          "export.word": "Word",
          "export.json": "JSON",
          "export.link": "शेयर लिंक",
          "export.pdfDesc": "ATS + प्रिंटिंग के लिए सबसे अच्छा",
          "export.wordDesc": "संपादन योग्य .docx फॉर्मेट",
          "export.jsonDesc": "डेवलपर के लिए अनुकूल डेटा",
          "export.linkDesc": "सार्वजनिक शेयरिंग URL",
          
          "logo": "AI<span>रेज्यूमे</span>"
        }
      }
    },
    lng: "en", 
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
