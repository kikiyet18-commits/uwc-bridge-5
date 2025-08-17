// State + sample data
const state = {
  lang: localStorage.getItem('uwc_lang') || 'en',
  events: [
    {date: "2025-09-10", key: "ev.onboard", where: "UWC Online", typeKey: "type.workshop"},
    {date: "2025-09-18", key: "ev.cleanup", where: "North Garden", typeKey: "type.activity"},
    {date: "2025-10-02", key: "ev.buddy", where: "Library", typeKey: "type.meetup"},
  ],
  episodes: [
    {titleKey: "ep.path", typeKey: "tag.audio", src: "https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav"},
    {titleKey: "ep.life", typeKey: "tag.audio", src: ""},
  ]
};

// Translations for 10 languages (keys used in HTML)
const translations = {
  en:{
    "brand":"UWC Bridge","brandTag":"Students supporting students",
    "nav.home":"Home","nav.about":"About","nav.activities":"Activities","nav.team":"Team","nav.resources":"Resources","nav.events":"Events","nav.podcast":"Podcast","nav.contact":"Contact",
    "lang.label":"Language","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"Student Peer Support & Cultural Exchange",
    "hero.lead":"A student-led initiative fostering harmony, peer support, and cross-cultural exchange within UWC.",
    "cards.c1t":"Virtual Cultural Exchange Lab","cards.c1d":"Interactive showcases and online meetups.",
    "cards.c2t":"Conflict-to-Connection Workshops","cards.c2d":"Role-play & activities to transform conflicts into collaboration.",
    "cards.c3t":"Culture in Action Missions","cards.c3d":"Weekly challenges mixing traditions and experiences.",
    "about.h":"About the Club","about.p1":"Our club helps students quickly build harmony and trust.","about.p2":"A student-run peer-support team will be guided initially by UWC specialists to learn psychological first aid and responsible listening.","about.p3":"Students helping students — sharing knowledge, easing pressure, and creating a positive environment for everyone.","about.badge1":"Peer-led wellbeing","about.badge2":"Fast newcomer integration","about.badge3":"Collaborative language learning","about.badge4":"Global cultural exchange",
    "activities.h":"Activities","activities.a1":"Environmental Projects","activities.a1d":"Tree planting, recycling, student science labs.","activities.a2":"Peer English Support","activities.a2d":"Friendly sessions to help new students.","activities.a3":"Support Circles","activities.a3d":"Safe dialogue spaces led by students.","activities.a4":"Cultural Showcases","activities.a4d":"Cultural nights and collaborations.",
    "team.h":"Our Team","team.kRole":"Founder & Coordinator","team.mRole":"Programs & Events",
    "resources.h":"Resources","resources.r1":"Mini-course for Peer Support","resources.r2":"Student research & articles","resources.r3":"Useful links on environment & education",
    "events.h":"Events Calendar","events.date":"Date","events.title":"Event","events.where":"Location","events.type":"Type",
    "ev.onboard":"Cultural Exchange Lab #1","ev.cleanup":"Green Campus Cleanup","ev.buddy":"Buddy Mix & Meet",
    "type.workshop":"Workshop","type.activity":"Activity","type.meetup":"Meetup",
    "pod.h":"Student Podcast","pod.p":"Students share stories and goals — audio or video.","ep.path":"My path to UWC","ep.life":"Life on campus","tag.audio":"Audio","tag.video":"Video",
    "contact.h":"Contact","contact.fbLabel":"Facebook","contact.emailLabel":"Email"
  },
  ar:{
    "brand":"UWC Bridge","brandTag":"طلاب يدعمون طلابًا",
    "nav.home":"الرئيسية","nav.about":"عن النادي","nav.activities":"الأنشطة","nav.team":"الفريق","nav.resources":"الموارد","nav.events":"الفعاليات","nav.podcast":"البودكاست","nav.contact":"اتصل بنا",
    "lang.label":"اللغة","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"دعم الأقران وتبادل ثقافي","hero.lead":"مبادرة يقودها الطلاب لبناء تناغم ودعم متبادل داخل UWC.",
    "cards.c1t":"مختبر التبادل الثقافي الافتراضي","cards.c1d":"عروض تفاعلية واجتماعات عبر الإنترنت.",
    "cards.c2t":"ورش تحويل الخلاف إلى تعاون","cards.c2d":"تمثيل أدوار وأنشطة لتحويل الخلاف إلى تعاون.",
    "cards.c3t":"مهام ثقافة قيد الفعل","cards.c3d":"تحديات أسبوعية تمزج العادات والتجارب.",
    "about.h":"عن النادي","about.p1":"نساعد الطلاب على بناء تناغم وثقة بسرعة.","about.p2":"فريق دعم نفسي طلابي يتلقى إرشادًا أوليًا من متخصصي UWC لتعلم أساسيات الإسعاف النفسي.","about.p3":"الطلاب يساعدون بعضهم — مشاركة المعرفة وتخفيف الضغوط.","about.badge1":"دعم نفسي يقوده الطلاب","about.badge2":"اندماج سريع للطلاب الجدد","about.badge3":"تعلم لغوي تعاوني","about.badge4":"تبادل ثقافي عالمي",
    "activities.h":"الأنشطة","activities.a1":"مشروعات بيئية","activities.a1d":"تشجير، إعادة تدوير، مختبرات طلابية.","activities.a2":"دعم الإنجليزية للأقران","activities.a2d":"جلسات ودية لمساعدة الجدد.","activities.a3":"دوائر الدعم","activities.a3d":"مساحات آمنة للحوار بقيادة الطلاب.","activities.a4":"عروض ثقافية","activities.a4d":"ليالي ثقافية وتعاونات.",
    "team.h":"الفريق","team.kRole":"مؤسس ومنسق","team.mRole":"تنسيق البرامج والفعاليات",
    "resources.h":"الموارد","resources.r1":"كورسات لفريق الدعم النفسي","resources.r2":"أبحاث ومقالات الطلاب","resources.r3":"روابط مفيدة عن البيئة والتعليم",
    "events.h":"جدول الفعاليات","events.date":"التاريخ","events.title":"الفعالية","events.where":"المكان","events.type":"النوع",
    "ev.onboard":"مختبر التبادل الثقافي #1","ev.cleanup":"حملة تنظيف الحرم الأخضر","ev.buddy":"لقاء التعارف والـBuddy",
    "type.workshop":"ورشة عمل","type.activity":"نشاط","type.meetup":"لقاء",
    "pod.h":"البودكاست الطلابي","pod.p":"الطلاب يشاركون قصصهم وأهدافهم — صوتًا أو فيديو.","ep.path":"طريقي إلى UWC","ep.life":"الحياة في الحرم","tag.audio":"صوتي","tag.video":"فيديو",
    "contact.h":"اتصل بنا","contact.fbLabel":"فيسبوك","contact.emailLabel":"البريد"
  },
  fr:{
    "brand":"UWC Bridge","brandTag":"Des étudiants pour les étudiants",
    "nav.home":"Accueil","nav.about":"À propos","nav.activities":"Activités","nav.team":"Équipe","nav.resources":"Ressources","nav.events":"Événements","nav.podcast":"Podcast","nav.contact":"Contact",
    "lang.label":"Langue","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"Soutien par les pairs & échange culturel","hero.lead":"Initiative menée par des étudiants favorisant l'harmonie et l'échange culturel au sein d'UWC.",
    "cards.c1t":"Laboratoire d'échange culturel","cards.c1d":"Présentations interactives et rencontres en ligne.",
    "cards.c2t":"Ateliers Conflit→Connexion","cards.c2d":"Jeux de rôle pour transformer les conflits en collaboration.",
    "cards.c3t":"Missions Culture en Action","cards.c3d":"Défis hebdomadaires mêlant traditions et expériences.",
    "about.h":"À propos","about.p1":"Notre club aide les étudiants à construire rapidement harmonie et confiance.","about.p2":"Équipe d'entraide étudiante guidée au départ par des spécialistes UWC.","about.p3":"Des étudiants qui aident des étudiants — partage et soutien.","about.badge1":"Bien-être par les pairs","about.badge2":"Intégration rapide","about.badge3":"Apprentissage linguistique collaboratif","about.badge4":"Échange culturel mondial",
    "activities.h":"Activités","activities.a1":"Projets environnementaux","activities.a1d":"Reboisement, recyclage, laboratoires étudiants.","activities.a2":"Soutien en anglais par les pairs","activities.a2d":"Sessions amicales pour aider les nouveaux.","activities.a3":"Cercles de soutien","activities.a3d":"Espaces sûrs animés par des étudiants.","activities.a4":"Vitrines culturelles","activities.a4d":"Soirées culturelles et collaborations.",
    "team.h":"Équipe","team.kRole":"Fondateur & Coordinateur","team.mRole":"Programmes & Événements",
    "resources.h":"Ressources","resources.r1":"Mini-cours pour l'équipe de soutien","resources.r2":"Recherches et articles d'étudiants","resources.r3":"Liens utiles sur l'environnement",
    "events.h":"Calendrier","events.date":"Date","events.title":"Événement","events.where":"Lieu","events.type":"Type",
    "ev.onboard":"Laboratoire d'échange #1","ev.cleanup":"Nettoyage du campus","ev.buddy":"Rencontre Buddy",
    "type.workshop":"Atelier","type.activity":"Activité","type.meetup":"Rencontre",
    "pod.h":"Podcast étudiant","pod.p":"Les étudiants partagent leurs histoires et objectifs.","ep.path":"Mon chemin vers UWC","ep.life":"La vie au campus","tag.audio":"Audio","tag.video":"Vidéo",
    "contact.h":"Contact","contact.fbLabel":"Facebook","contact.emailLabel":"Email"
  },
  es:{
    "brand":"UWC Bridge","brandTag":"Estudiantes apoyando estudiantes",
    "nav.home":"Inicio","nav.about":"Acerca de","nav.activities":"Actividades","nav.team":"Equipo","nav.resources":"Recursos","nav.events":"Eventos","nav.podcast":"Podcast","nav.contact":"Contacto",
    "lang.label":"Idioma","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"Apoyo entre pares & intercambio cultural","hero.lead":"Iniciativa estudiantil para fomentar armonía y apoyo dentro de UWC.",
    "cards.c1t":"Laboratorio de intercambio cultural","cards.c1d":"Encuentros y presentaciones interactivas en línea.",
    "cards.c2t":"Talleres Conflicto→Conexión","cards.c2d":"Juegos de rol para convertir conflicto en colaboración.",
    "cards.c3t":"Misiones Cultura en Acción","cards.c3d":"Retos semanales mezclando tradiciones.",
    "about.h":"Acerca de","about.p1":"Nuestro club ayuda a construir armonía y confianza rápidamente.","about.p2":"Equipo estudiantil de apoyo guiado por especialistas UWC inicialmente.","about.p3":"Estudiantes ayudando estudiantes — compartir y apoyar.","about.badge1":"Bienestar entre pares","about.badge2":"Integración rápida","about.badge3":"Aprendizaje lingüístico colaborativo","about.badge4":"Intercambio cultural global",
    "activities.h":"Actividades","activities.a1":"Proyectos ambientales","activities.a1d":"Reforestación, reciclaje, laboratorios estudiantiles.","activities.a2":"Apoyo de inglés","activities.a2d":"Sesiones amigables para ayudar a los nuevos.","activities.a3":"Círculos de apoyo","activities.a3d":"Espacios seguros dirigidos por estudiantes.","activities.a4":"Muestras culturales","activities.a4d":"Noches culturales y colaboraciones.",
    "team.h":"Equipo","team.kRole":"Fundador y Coordinador","team.mRole":"Programas & Eventos",
    "resources.h":"Recursos","resources.r1":"Mini-curso para equipo de apoyo","resources.r2":"Investigaciones y artículos estudiantiles","resources.r3":"Enlaces útiles sobre medio ambiente",
    "events.h":"Calendario","events.date":"Fecha","events.title":"Evento","events.where":"Lugar","events.type":"Tipo",
    "ev.onboard":"Laboratorio de intercambio #1","ev.cleanup":"Jornada de limpieza","ev.buddy":"Encuentro Buddy",
    "type.workshop":"Taller","type.activity":"Actividad","type.meetup":"Encuentro",
    "pod.h":"Podcast estudiantil","pod.p":"Estudiantes comparten historias y metas.","ep.path":"Mi camino a UWC","ep.life":"Vida en el campus","tag.audio":"Audio","tag.video":"Video",
    "contact.h":"Contacto","contact.fbLabel":"Facebook","contact.emailLabel":"Correo"
  },
  de:{
    "brand":"UWC Bridge","brandTag":"Studierende unterstützen Studierende",
    "nav.home":"Start","nav.about":"Über","nav.activities":"Aktivitäten","nav.team":"Team","nav.resources":"Ressourcen","nav.events":"Events","nav.podcast":"Podcast","nav.contact":"Kontakt",
    "lang.label":"Sprache","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"Peer-Support & Kulturaustausch","hero.lead":"Studentisch geführte Initiative zur Förderung von Harmonie und Unterstützung in UWC.",
    "cards.c1t":"Virtuelles Kulturaustausch-Labor","cards.c1d":"Interaktive Präsentationen und Online-Treffen.",
    "cards.c2t":"Konflikt→Verbindung Workshops","cards.c2d":"Rollenspiele zur Umwandlung von Konflikten in Zusammenarbeit.",
    "cards.c3t":"Kultur in Aktion Missionen","cards.c3d":"Wöchentliche Herausforderungen.",
    "about.h":"Über den Club","about.p1":"Wir helfen Studierenden schnell Harmonie und Vertrauen aufzubauen.","about.p2":"Studentisches Peer-Support-Team mit anfänglicher Anleitung von UWC-Experten.","about.p3":"Studierende helfen Studierenden — Wissen teilen und unterstützen.","about.badge1":"Peer-Wellbeing","about.badge2":"Schnelle Integration","about.badge3":"Kooperatives Sprachenlernen","about.badge4":"Globaler Kulturaustausch",
    "activities.h":"Aktivitäten","activities.a1":"Umweltprojekte","activities.a1d":"Aufforstung, Recycling, studentische Labore.","activities.a2":"Englisch-Peer-Support","activities.a2d":"Freundliche Sessions für Neulinge.","activities.a3":"Support-Kreise","activities.a3d":"Sichere Räume von Studierenden geleitet.","activities.a4":"Kulturelle Showcases","activities.a4d":"Kulturelle Abende & Kooperationen.",
    "team.h":"Team","team.kRole":"Gründer & Koordinator","team.mRole":"Programme & Events",
    "resources.h":"Ressourcen","resources.r1":"Mini-Kurs für Peer-Support","resources.r2":"Studentische Forschung & Artikel","resources.r3":"Nützliche Links zum Thema Umwelt",
    "events.h":"Veranstaltungen","events.date":"Datum","events.title":"Event","events.where":"Ort","events.type":"Typ",
    "ev.onboard":"Kulturaustausch-Lab #1","ev.cleanup":"Campus Aufräumaktion","ev.buddy":"Buddy Treffen",
    "type.workshop":"Workshop","type.activity":"Aktivität","type.meetup":"Treffen",
    "pod.h":"Studenten-Podcast","pod.p":"Studenten teilen ihre Geschichten.","ep.path":"Mein Weg zu UWC","ep.life":"Leben auf dem Campus","tag.audio":"Audio","tag.video":"Video",
    "contact.h":"Kontakt","contact.fbLabel":"Facebook","contact.emailLabel":"E-Mail"
  },
  it:{
    "brand":"UWC Bridge","brandTag":"Studenti che supportano studenti",
    "nav.home":"Home","nav.about":"Chi siamo","nav.activities":"Attività","nav.team":"Team","nav.resources":"Risorse","nav.events":"Eventi","nav.podcast":"Podcast","nav.contact":"Contatti",
    "lang.label":"Lingua","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"Supporto tra pari & scambio culturale","hero.lead":"Iniziativa guidata da studenti per promuovere armonia e supporto in UWC.",
    "cards.c1t":"Laboratorio di scambio culturale","cards.c1d":"Showcase interattivi e incontri online.",
    "cards.c2t":"Workshop Conflitto→Connessione","cards.c2d":"Role-play per trasformare conflitti in collaborazione.",
    "cards.c3t":"Missioni Cultura in Azione","cards.c3d":"Sfide settimanali.",
    "about.h":"Chi siamo","about.p1":"Aiutiamo gli studenti a costruire armonia e fiducia velocemente.","about.p2":"Team di supporto tra pari guidato inizialmente da specialisti UWC.","about.p3":"Studenti che aiutano studenti — condivisione e supporto.","about.badge1":"Benessere tra pari","about.badge2":"Integrazione rapida","about.badge3":"Apprendimento linguistico collaborativo","about.badge4":"Scambio culturale globale",
    "activities.h":"Attività","activities.a1":"Progetti ambientali","activities.a1d":"Riforestazione, riciclo, laboratori studenteschi.","activities.a2":"Supporto inglese tra pari","activities.a2d":"Sessioni amichevoli per i nuovi arrivati.","activities.a3":"Cerchi di supporto","activities.a3d":"Spazi sicuri guidati da studenti.","activities.a4":"Showcase culturali","activities.a4d":"Serate culturali e collaborazioni.",
    "team.h":"Team","team.kRole":"Fondatore & Coordinatore","team.mRole":"Programmi & Eventi",
    "resources.h":"Risorse","resources.r1":"Mini-corso per il team di supporto","resources.r2":"Ricerche e articoli degli studenti","resources.r3":"Link utili sull'ambiente",
    "events.h":"Calendario","events.date":"Data","events.title":"Evento","events.where":"Luogo","events.type":"Tipo",
    "ev.onboard":"Laboratorio #1","ev.cleanup":"Pulizia del campus","ev.buddy":"Incontro Buddy",
    "type.workshop":"Workshop","type.activity":"Attività","type.meetup":"Incontro",
    "pod.h":"Podcast studentesco","pod.p":"Studenti condividono le loro storie.","ep.path":"La mia strada verso UWC","ep.life":"Vita nel campus","tag.audio":"Audio","tag.video":"Video",
    "contact.h":"Contatti","contact.fbLabel":"Facebook","contact.emailLabel":"Email"
  },
  pt:{
    "brand":"UWC Bridge","brandTag":"Estudantes apoiando estudantes",
    "nav.home":"Início","nav.about":"Sobre","nav.activities":"Atividades","nav.team":"Equipe","nav.resources":"Recursos","nav.events":"Eventos","nav.podcast":"Podcast","nav.contact":"Contato",
    "lang.label":"Idioma","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"Apoio entre pares & troca cultural","hero.lead":"Iniciativa estudantil para promover harmonia e apoio dentro do UWC.",
    "cards.c1t":"Laboratório de troca cultural","cards.c1d":"Mostras interativas e encontros online.",
    "cards.c2t":"Workshops Conflito→Conexão","cards.c2d":"Role-play para transformar conflito em colaboração.",
    "cards.c3t":"Missões Cultura em Ação","cards.c3d":"Desafios semanais.",
    "about.h":"Sobre","about.p1":"Ajudamos estudantes a construir harmonia e confiança rapidamente.","about.p2":"Equipe de apoio entre pares guiada inicialmente por especialistas UWC.","about.p3":"Estudantes ajudando estudantes — compartilhamento e suporte.","about.badge1":"Bem-estar entre pares","about.badge2":"Integração rápida","about.badge3":"Aprendizado colaborativo de línguas","about.badge4":"Troca cultural global",
    "activities.h":"Atividades","activities.a1":"Projetos ambientais","activities.a1d":"Reflorestamento, reciclagem, laboratórios estudantis.","activities.a2":"Apoio de inglês entre pares","activities.a2d":"Sessões amigáveis para recém-chegados.","activities.a3":"Círculos de apoio","activities.a3d":"Espaços seguros liderados por estudantes.","activities.a4":"Apresentações culturais","activities.a4d":"Noites culturais e colaborações.",
    "team.h":"Equipe","team.kRole":"Fundador & Coordenador","team.mRole":"Programas & Eventos",
    "resources.h":"Recursos","resources.r1":"Mini-curso para equipe de apoio","resources.r2":"Pesquisas e artigos de estudantes","resources.r3":"Links úteis sobre meio ambiente",
    "events.h":"Eventos","events.date":"Data","events.title":"Evento","events.where":"Local","events.type":"Tipo",
    "ev.onboard":"Laboratório de troca #1","ev.cleanup":"Limpeza do campus","ev.buddy":"Encontro Buddy",
    "type.workshop":"Oficina","type.activity":"Atividade","type.meetup":"Encontro",
    "pod.h":"Podcast estudantil","pod.p":"Estudantes compartilham histórias.","ep.path":"Minha jornada ao UWC","ep.life":"Vida no campus","tag.audio":"Áudio","tag.video":"Vídeo",
    "contact.h":"Contato","contact.fbLabel":"Facebook","contact.emailLabel":"Email"
  },
  zh:{
    "brand":"UWC Bridge","brandTag":"学生支持学生",
    "nav.home":"首页","nav.about":"关于","nav.activities":"活动","nav.team":"团队","nav.resources":"资源","nav.events":"活动日程","nav.podcast":"播客","nav.contact":"联系",
    "lang.label":"语言","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"同伴支持与文化交流","hero.lead":"学生主导的项目，促进 UWC 内部的和谐与相互支持。",
    "cards.c1t":"虚拟文化交流实验室","cards.c1d":"互动展示与线上见面会。",
    "cards.c2t":"冲突到连接工作坊","cards.c2d":"角色扮演将冲突转为合作。",
    "cards.c3t":"文化行动任务","cards.c3d":"每周挑战融合传统与体验。",
    "about.h":"关于俱乐部","about.p1":"我们的俱乐部帮助学生快速建立和谐与信任。","about.p2":"学生主导的同伴支持团队由 UWC 专家初期指导学习心理急救。","about.p3":"学生互助——分享知识、减压，营造积极环境。","about.badge1":"学生主导的支持","about.badge2":"新生快速融入","about.badge3":"协作式语言学习","about.badge4":"全球文化交流",
    "activities.h":"活动","activities.a1":"环境项目","activities.a1d":"植树、回收、学生实验室。","activities.a2":"同伴英语支持","activities.a2d":"友好课程帮助新生。","activities.a3":"支持圈","activities.a3d":"学生主导的安全对话空间。","activities.a4":"文化展示","activities.a4d":"文化之夜与合作。",
    "team.h":"团队","team.kRole":"创始人 & 协调员","team.mRole":"项目与活动",
    "resources.h":"资源","resources.r1":"同伴支持迷你课程","resources.r2":"学生研究与文章","resources.r3":"环境与教育有用链接",
    "events.h":"活动日程","events.date":"日期","events.title":"活动","events.where":"地点","events.type":"类型",
    "ev.onboard":"文化交流实验室 #1","ev.cleanup":"绿色校园清洁","ev.buddy":"结伴见面会",
    "type.workshop":"工作坊","type.activity":"活动","type.meetup":"聚会",
    "pod.h":"学生播客","pod.p":"学生分享他们的故事与目标。","ep.path":"我进入 UWC 的路径","ep.life":"校园生活","tag.audio":"音频","tag.video":"视频",
    "contact.h":"联系","contact.fbLabel":"Facebook","contact.emailLabel":"邮箱"
  },
  ja:{
    "brand":"UWC Bridge","brandTag":"学生が学生を支える",
    "nav.home":"ホーム","nav.about":"概要","nav.activities":"活動","nav.team":"チーム","nav.resources":"リソース","nav.events":"イベント","nav.podcast":"ポッドキャスト","nav.contact":"連絡先",
    "lang.label":"言語","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"ピアサポートと文化交流","hero.lead":"学生主導で UWC 内の調和と相互支援を促進します。",
    "cards.c1t":"仮想文化交流ラボ","cards.c1d":"インタラクティブな展示とオンライン交流。",
    "cards.c2t":"対立からつながりへのワークショップ","cards.c2d":"ロールプレイで対立を協力に変える。",
    "cards.c3t":"行動する文化ミッション","cards.c3d":"週次のチャレンジ。",
    "about.h":"クラブについて","about.p1":"クラブは学生が迅速に調和と信頼を築くのを支援します。","about.p2":"学生主導のピアサポートチームは UWC 専門家の初期ガイダンスを受けます。","about.p3":"学生が学生を支援—知識共有とサポート。","about.badge1":"ピア主導のウェルビーイング","about.badge2":"迅速な新入生統合","about.badge3":"協働言語学習","about.badge4":"グローバルな文化交流",
    "activities.h":"活動","activities.a1":"環境プロジェクト","activities.a1d":"植林、リサイクル、学生ラボ。","activities.a2":"英語ピアサポート","activities.a2d":"新入生を助けるフレンドリーなセッション。","activities.a3":"サポートサークル","activities.a3d":"学生主導の安全な対話空間。","activities.a4":"文化ショーケース","activities.a4d":"文化の夜と協力。",
    "team.h":"チーム","team.kRole":"創設者 & コーディネーター","team.mRole":"プログラム & イベント",
    "resources.h":"リソース","resources.r1":"ピアサポート入門コース","resources.r2":"学生の研究と記事","resources.r3":"環境と教育の有用なリンク",
    "events.h":"イベントカレンダー","events.date":"日付","events.title":"イベント","events.where":"場所","events.type":"種類",
    "ev.onboard":"文化交流ラボ #1","ev.cleanup":"グリーンキャンパス清掃","ev.buddy":"バディ交流会",
    "type.workshop":"ワークショップ","type.activity":"活動","type.meetup":"ミートアップ",
    "pod.h":"学生ポッドキャスト","pod.p":"学生がストーリーや目標を共有します。","ep.path":"UWCへの道","ep.life":"キャンパスの生活","tag.audio":"音声","tag.video":"ビデオ",
    "contact.h":"連絡先","contact.fbLabel":"Facebook","contact.emailLabel":"メール"
  },
  ru:{
    "brand":"UWC Bridge","brandTag":"Студенты поддерживают студентов",
    "nav.home":"Главная","nav.about":"О нас","nav.activities":"Деятельность","nav.team":"Команда","nav.resources":"Ресурсы","nav.events":"События","nav.podcast":"Подкаст","nav.contact":"Контакты",
    "lang.label":"Язык","footer":"© 2025 UWC Bridge",
    "hero.title":"UWC Bridge","hero.tag":"Поддержка сверстников и культурный обмен","hero.lead":"Инициатива, возглавляемая студентами, для укрепления гармонии и взаимной поддержки в UWC.",
    "cards.c1t":"Виртуальная лаборатория культурного обмена","cards.c1d":"Интерактивные показы и онлайн-встречи.",
    "cards.c2t":"Мастерские «От конфликта к связи»","cards.c2d":"Ролевые игры для превращения конфликтов в сотрудничество.",
    "cards.c3t":"Миссии «Культура в действии»","cards.c3d":"Еженедельные задания.",
    "about.h":"О клубе","about.p1":"Наш клуб помогает студентам быстро выстраивать гармонию и доверие.","about.p2":"Студенческая команда поддержки под руководством специалистов UWC на старте.","about.p3":"Студенты помогают студентам — обмен знаниями и поддержка.","about.badge1":"Пир-ведущее благополучие","about.badge2":"Быстрая интеграция","about.badge3":"Совместное изучение языков","about.badge4":"Глобальный культурный обмен",
    "activities.h":"Деятельность","activities.a1":"Эко-проекты","activities.a1d":"Высадка деревьев, переработка, лаборатории студентов.","activities.a2":"Англ. поддержка сверстников","activities.a2d":"Дружественные сессии для новичков.","activities.a3":"Круги поддержки","activities.a3d":"Безопасные пространства, управляемые студентами.","activities.a4":"Культурные показы","activities.a4d":"Культурные вечера и сотрудничество.",
    "team.h":"Команда","team.kRole":"Основатель & Координатор","team.mRole":"Программы & События",
    "resources.h":"Ресурсы","resources.r1":"Мини-курс для команды поддержки","resources.r2":"Исследования и статьи студентов","resources.r3":"Полезные ссылки по экологии",
    "events.h":"Календарь событий","events.date":"Дата","events.title":"Событие","events.where":"Место","events.type":"Тип",
    "ev.onboard":"Лаборатория культурного обмена #1","ev.cleanup":"Экологическая уборка кампуса","ev.buddy":"Встреча «Buddy»",
    "type.workshop":"Мастерская","type.activity":"Активность","type.meetup":"Встреча",
    "pod.h":"Студенческий подкаст","pod.p":"Студенты делятся историями и целями.","ep.path":"Мой путь в UWC","ep.life":"Жизнь в кампусе","tag.audio":"Аудио","tag.video":"Видео",
    "contact.h":"Контакты","contact.fbLabel":"Facebook","contact.emailLabel":"Email"
  }
};

// Build language selector
const langSel = document.getElementById('langSel');
Object.keys(translations).forEach(code => {
  const o = document.createElement('option');
  o.value = code;
  // show native name for readability
  const labels = {en:"English", ar:"العربية", fr:"Français", es:"Español", de:"Deutsch", it:"Italiano", pt:"Português", zh:"中文", ja:"日本語", ru:"Русский"};
  o.textContent = labels[code] || code;
  langSel.appendChild(o);
});
langSel.value = state.lang;

// Apply translations to all elements with data-i18n
function applyTranslations(){
  const dict = translations[state.lang] || translations.en;
  // set html lang + dir
  document.documentElement.lang = state.lang;
  document.documentElement.dir = (state.lang === 'ar') ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(dict[key]) el.textContent = dict[key];
  });

  // Update events table
  const tbody = document.getElementById('eventsBody');
  tbody.innerHTML = '';
  state.events.forEach(ev=>{
    const tr = document.createElement('tr');
    const tdDate = document.createElement('td'); tdDate.textContent = ev.date;
    const tdTitle = document.createElement('td'); tdTitle.textContent = dict[ev.key] || ev.key;
    const tdWhere = document.createElement('td'); tdWhere.textContent = ev.where;
    const tdType = document.createElement('td'); tdType.textContent = dict[ev.typeKey] || ev.typeKey;
    tr.append(tdDate, tdTitle, tdWhere, tdType);
    tbody.appendChild(tr);
  });

  // Render episodes
  const eps = document.getElementById('episodes');
  eps.innerHTML = '';
  state.episodes.forEach(ep=>{
    const card = document.createElement('div'); card.className = 'episode';
    const head = document.createElement('div'); head.className = 'ep-head';
    const t = document.createElement('div'); t.textContent = dict[ep.titleKey] || ep.titleKey;
    const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = dict[ep.typeKey] || ep.typeKey;
    head.append(t, tag);
    card.append(head);
    if(ep.src){
      const audio = document.createElement('audio'); audio.controls = true; audio.src = ep.src;
      card.appendChild(audio);
    } else {
      const p = document.createElement('p'); p.className = 'muted'; p.textContent = dict['pod.p'] || '';
      card.appendChild(p);
    }
    eps.appendChild(card);
  });

  // Update nav active labels if needed
  document.querySelectorAll('.nav-item').forEach(btn=>{
    const key = 'nav.' + btn.querySelector('[data-i18n]')?.getAttribute('data-i18n')?.split('.')?.pop();
    // already handled by data-i18n
  });
}

// Language apply button
document.getElementById('applyLang').addEventListener('click', ()=>{
  state.lang = langSel.value;
  localStorage.setItem('uwc_lang', state.lang);
  applyTranslations();
});

// also change immediate on select (better UX)
langSel.addEventListener('change', ()=>{
  state.lang = langSel.value;
  localStorage.setItem('uwc_lang', state.lang);
  applyTranslations();
});

// Sidebar navigation scroll
document.querySelectorAll('.nav-item').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const id = btn.dataset.target;
    const targetEl = document.getElementById(id);
    if(targetEl) targetEl.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// Init
applyTranslations();
