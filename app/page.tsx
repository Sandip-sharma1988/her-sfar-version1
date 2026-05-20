"use client";

import { useEffect, useState } from "react";

const dict = {
  hi: {
    nav: ["होम","मेनोपॉज़","लवी AI","ट्रैकर","प्लान","कंपनियों के लिए"],
    badge: "भारत की महिलाओं के लिए AI वेलनेस साथी",
    title: "वो सफ़र, जिसके बारे में कोई बात नहीं करता।",
    text: "HerSfar एक हिंदी-इंग्लिश menopause companion है — जहाँ महिलाएँ लवी AI से बात कर सकती हैं, symptoms track कर सकती हैं, सही जानकारी समझ सकती हैं और डॉक्टर से बात करने की तैयारी कर सकती हैं।",
    cta1: "फ्री में शुरू करें",
    cta2: "लवी से मिलें",
    stats: [["1B+","दुनिया भर में महिलाएँ menopause journey से गुजरती हैं"],["10 साल","कई महिलाओं के लिए यह journey सालों तक चल सकती है"],["India-first","हिंदी + इंग्लिश support शुरुआत से"]],
    slides: [
      ["लवी AI Companion","रात 2 बजे भी सवाल पूछिए — बिना judgement, सरल भाषा में।","24/7 Support"],
      ["Journey Tracker","Hot flashes, sleep, mood, energy और notes को रोज़ track करें।","Daily Check-in"],
      ["Doctor Prep","डॉक्टर visit से पहले symptoms summary और questions तैयार करें।","Better Consults"],
      ["Workplace Support","Office impact, confidence और HR conversation के लिए support।","B2B Wellness"],
      ["Privacy-first","आपकी private journey आपकी ही रहेगी. Companies को केवल anonymous insights मिलेंगे।","Trust Layer"]
    ],
    aboutTitle: "Perimenopause और Menopause क्या है?",
    aboutText: "Menopause बीमारी नहीं है। यह एक natural biological transition है। लेकिन इसके दौरान sleep, mood, periods, hot flashes, brain fog, body changes, anxiety और confidence पर असर पड़ सकता है। HerSfar इस journey को समझने, track करने और safely navigate करने में मदद करता है।",
    whyTitle: "HerSfar क्यों ज़रूरी है?",
    why: [["चुप्पी सबसे बड़ी समस्या है","अक्सर महिलाएँ symptoms को छुपाती हैं या normal मानकर अकेले झेलती हैं। HerSfar इस silence को support में बदलता है।"],["भारत के context में बना","यह product Indian families, language, culture, workplace और stigma को समझकर बनाया गया है।"],["AI + Tracker + Doctor Prep","लवी AI emotional support देती है, tracker patterns बनाता है, और doctor-prep बेहतर conversation में मदद करता है।"]],
    laviTitle: "लवी AI — आपकी menopause companion",
    laviText: "लवी डॉक्टर नहीं है। लवी diagnosis या medicine recommendation नहीं देती। लवी आपको सुनती है, simple explanation देती है, symptoms track करने में मदद करती है और जब ज़रूरत हो doctor से बात करने की सलाह देती है।",
    trackerTitle: "Journey Tracker",
    trackerText: "हर दिन 1–2 मिनट का check-in: mood, sleep, energy, symptoms, severity और notes। समय के साथ यह tracker weekly insights और doctor-ready summary बना सकता है।",
    symptoms: ["Hot flashes","Night sweats","Sleep","Mood swings","Anxiety","Brain fog","Fatigue","Irregular periods","Palpitations","Vaginal/urinary discomfort"],
    plansTitle: "Free से शुरू करें. ज़रूरत हो तो upgrade करें.",
    plans: [["Free","₹0 / month","Limited Lavi chats, basic tracker, selected learn cards"],["Premium","₹199 / month","Unlimited Lavi, advanced insights, doctor report, webinars"],["Corporate","Custom","Employee access, HR dashboard, anonymous wellness insights"]],
    trustTitle: "Trust, Safety और Privacy",
    trust: ["लवी diagnosis नहीं करती","Medicine या dosage recommend नहीं करती","Serious symptoms पर doctor/emergency escalation देती है","Corporate dashboards में individual data नहीं दिखेगा","Hindi-English support, simple and respectful tone"],
    corporateTitle: "कंपनियों के लिए menopause-inclusive workplace",
    corporateText: "Women employees menopause journey silently face करती हैं। HerSfar companies को employee support, expert workshops और anonymous wellness insights देता है — individual privacy को protect करते हुए।",
    contactTitle: "बात शुरू करें",
    contactText: "अगर आप founder, HR leader, doctor, investor या wellness partner हैं — HerSfar के साथ India-first menopause support category build करने में जुड़ें।",
    footer: "HerSfar — हर महिला के सफ़र को support, dignity और knowledge के साथ आगे बढ़ाने के लिए।"
  },
  en: {
    nav: ["Home","About","Lavi AI","Tracker","Plans","For Companies"],
    badge: "AI wellness companion for Indian women",
    title: "The Journey No One Talks About.",
    text: "HerSfar is a Hindi-English menopause companion where women can talk to Lavi AI, track symptoms, understand trusted information, and prepare for better doctor conversations.",
    cta1: "Start Free",
    cta2: "Meet Lavi",
    stats: [["1B+","women globally navigate menopause"],["10 years","the journey may last for years for many women"],["India-first","Hindi + English support from day one"]],
    slides: [
      ["Lavi AI Companion","Ask questions anytime — without judgement, in simple language.","24/7 Support"],
      ["Journey Tracker","Track hot flashes, sleep, mood, energy and notes daily.","Daily Check-in"],
      ["Doctor Prep","Prepare symptom summaries and questions before doctor visits.","Better Consults"],
      ["Workplace Support","Support for office impact, confidence and HR conversations.","B2B Wellness"],
      ["Privacy-first","Your private journey stays yours. Companies see only anonymous insights.","Trust Layer"]
    ],
    aboutTitle: "What are Perimenopause and Menopause?",
    aboutText: "Menopause is not a disease. It is a natural biological transition. But it can affect sleep, mood, periods, hot flashes, brain fog, body changes, anxiety and confidence. HerSfar helps women understand, track and safely navigate this journey.",
    whyTitle: "Why HerSfar Matters",
    why: [["Silence is the problem","Many women hide symptoms or silently suffer. HerSfar turns silence into support."],["Built for India","Designed with Indian families, language, culture, workplace and stigma in mind."],["AI + Tracker + Doctor Prep","Lavi gives emotional support, tracker builds patterns, and doctor-prep improves conversations."]],
    laviTitle: "Lavi AI — Your Menopause Companion",
    laviText: "Lavi is not a doctor. Lavi does not diagnose or recommend medicines. Lavi listens, explains simply, helps track symptoms, and suggests doctor conversations when needed.",
    trackerTitle: "Journey Tracker",
    trackerText: "A 1–2 minute daily check-in for mood, sleep, energy, symptoms, severity and notes. Over time, the tracker can create weekly insights and doctor-ready summaries.",
    symptoms: ["Hot flashes","Night sweats","Sleep","Mood swings","Anxiety","Brain fog","Fatigue","Irregular periods","Palpitations","Vaginal/urinary discomfort"],
    plansTitle: "Start free. Upgrade when needed.",
    plans: [["Free","₹0 / month","Limited Lavi chats, basic tracker, selected learn cards"],["Premium","₹199 / month","Unlimited Lavi, advanced insights, doctor report, webinars"],["Corporate","Custom","Employee access, HR dashboard, anonymous wellness insights"]],
    trustTitle: "Trust, Safety and Privacy",
    trust: ["Lavi does not diagnose","No medicine or dosage recommendations","Serious symptoms trigger doctor/emergency escalation","Corporate dashboards never show individual data","Hindi-English support with simple, respectful tone"],
    corporateTitle: "For menopause-inclusive workplaces",
    corporateText: "Women employees often face menopause silently. HerSfar helps companies provide employee support, expert workshops and anonymous wellness insights while protecting individual privacy.",
    contactTitle: "Start the conversation",
    contactText: "If you are a founder, HR leader, doctor, investor or wellness partner — join HerSfar in building an India-first menopause support category.",
    footer: "HerSfar — supporting every woman’s journey with dignity, knowledge and care."
  }
};

export default function HomePage() {
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [active, setActive] = useState(0);
  const t = dict[lang];

  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % t.slides.length), 2600);
    return () => clearInterval(timer);
  }, [t.slides.length]);

  return (
    <main>
      <header className="nav">
        <a className="logo" href="#home">Her<span>Sfar</span></a>
        <nav>{t.nav.map((n, i) => <a key={n} href={["#home","#about","#lavi","#tracker","#plans","#corporate"][i]}>{n}</a>)}</nav>
        <select value={lang} onChange={(e) => ["hi","en"].includes(e.target.value) && setLang(e.target.value as "hi" | "en")}>
          <option value="hi">हिंदी</option>
          <option value="en">English</option>
          <option disabled>বাংলা — Coming soon</option>
          <option disabled>ಕನ್ನಡ — Coming soon</option>
          <option disabled>ਪੰਜਾਬੀ — Coming soon</option>
        </select>
      </header>

      <section id="home" className="hero">
        <div className="glow" />
        <div className="heroGrid">
          <div>
            <span className="badge">{t.badge}</span>
            <h1>{t.title}</h1>
            <p className="lead">{t.text}</p>
            <div className="actions"><a href="#plans" className="primary">{t.cta1}</a><a href="#lavi" className="secondary">{t.cta2}</a></div>
            <div className="stats">{t.stats.map(([v,l]) => <div key={v}><b>{v}</b><span>{l}</span></div>)}</div>
          </div>

          <div className="carousel">
            {t.slides.map(([title,text,tag], index) => (
              <div key={title} className={`slide ${index === active ? "active" : ""}`}>
                <div className="slideTag">{tag}</div>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="mockVisual"><i/><i/><div><span/><span/><span/></div></div>
              </div>
            ))}
            <div className="dots">{t.slides.map((_,i) => <button key={i} className={i === active ? "on" : ""} onClick={() => setActive(i)} />)}</div>
          </div>
        </div>
      </section>

      <section id="about" className="section white two">
        <div><span className="eyebrow">Understanding</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p></div>
        <div className="timeline"><div><b>35–45</b><span>Perimenopause</span></div><div><b>45–55</b><span>Menopause</span></div><div><b>55+</b><span>Post-menopause</span></div></div>
      </section>

      <section className="section mauve">
        <span className="eyebrow light">Purpose</span><h2>{t.whyTitle}</h2>
        <div className="cards">{t.why.map(([a,b]) => <div className="darkCard" key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>
      </section>

      <section id="lavi" className="section two">
        <div className="phone">
          <div className="phoneTop">Lavi AI</div>
          <p className="left">Namaste 🌸 आज आप कैसा महसूस कर रही हैं?</p>
          <p className="right">रात को फिर sweating हुई</p>
          <p className="left">मैं diagnosis नहीं कर सकती, लेकिन हम इसे track कर सकते हैं.</p>
          <p className="right">Hindi mein batao</p>
          <p className="left">Bilkul. Main simple Hindi-English mein explain karti hoon.</p>
        </div>
        <div><span className="eyebrow">AI Companion</span><h2>{t.laviTitle}</h2><p>{t.laviText}</p><div className="mini"><span>No diagnosis</span><span>No medicine advice</span><span>Doctor-prep</span><span>Hindi-English</span></div></div>
      </section>

      <section id="tracker" className="section white center">
        <span className="eyebrow">Tracker</span><h2>{t.trackerTitle}</h2><p>{t.trackerText}</p>
        <div className="symptoms">{t.symptoms.map((s) => <span key={s}>{s}</span>)}</div>
      </section>

      <section id="plans" className="section soft center">
        <span className="eyebrow">Plans</span><h2>{t.plansTitle}</h2>
        <div className="cards">{t.plans.map(([n,p,d], i) => <div key={n} className={`plan ${i===1 ? "featured" : ""}`}><h3>{n}</h3><b>{p}</b><p>{d}</p><button>{i===2 ? "Book Demo" : "Start"}</button></div>)}</div>
      </section>

      <section className="section two">
        <div><span className="eyebrow">Safety</span><h2>{t.trustTitle}</h2></div>
        <div className="trust">{t.trust.map((x) => <div key={x}>✓ {x}</div>)}</div>
      </section>

      <section id="corporate" className="section white two">
        <div><span className="eyebrow">B2B Wellness</span><h2>{t.corporateTitle}</h2><p>{t.corporateText}</p></div>
        <div className="dash"><h3>Corporate Dashboard</h3><div><b>72%</b><span>Activation</span></div><div><b>148</b><span>Employees</span></div><div><b>4.2</b><span>Avg sessions</span></div><div><b>0</b><span>Individual data exposed</span></div></div>
      </section>

      <section className="section center">
        <h2>{t.contactTitle}</h2><p>{t.contactText}</p><a className="primary" href="mailto:hello@hersfar.com">hello@hersfar.com</a>
      </section>

      <footer><div className="logo">Her<span>Sfar</span></div><p>{t.footer}</p><small>© 2026 HerSfar.</small></footer>
    </main>
  );
}
