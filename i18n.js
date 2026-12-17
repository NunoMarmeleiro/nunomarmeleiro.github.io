// ==========================================
// Translations
// ==========================================
// Every piece of translatable copy lives here, in both languages.
//
// To add a language: copy one of the blocks below, rename the key to the
// ISO 639-1 code ("fr", "es", ...) and translate the values. Keys must stay
// identical across languages — a missing key falls back to English.
// ==========================================

const TRANSLATIONS = {
	en: {
		"meta.title": "Nuno Marmeleiro - Software Engineer",
		"meta.description":
			"Software engineer who builds high-quality products with a focus on architecture, design patterns and ownership.",

		"aria.backToTop": "Back to top",
		"aria.menu": "Menu",
		"aria.language": "Language",
		"aria.themeDark": "Switch to dark mode",
		"aria.themeLight": "Switch to light mode",
		"aria.prevPhoto": "Previous photo",
		"aria.nextPhoto": "Next photo",
		"aria.prevLocation": "Previous location",
		"aria.nextLocation": "Next location",

		"nav.approach": "How I work",
		"nav.path": "My path",
		"nav.projects": "Projects",
		"nav.availability": "Availability",
		"nav.contact": "Contact",
		"nav.cv": "Download CV",

		"hero.tagline":
			"I build software people can rely on, from the first design decision to production.",
		"hero.intro":
			"I'm a software engineer with a master's degree and more than three years of experience building ERP features. I care about the end product: clear architecture, patterns that earn their place, and decisions I can explain.",
		"hero.cta": "Get in touch",
		"hero.photoAlt": "Portrait of Nuno Marmeleiro",

		"approach.title": "How I work",
		"approach.intro":
			"My CV lists where I've worked. This is how I approach the work itself.",
		"approach.p1.title": "Architecture first",
		"approach.p1.text":
			"I start with the problem and its constraints, then choose structures that keep the system easy to change. Code is the last step, not the first.",
		"approach.p2.title": "Patterns with a reason",
		"approach.p2.text":
			"A design pattern is a tool for a specific problem. I name the trade-off behind every choice, so the team can revisit it later.",
		"approach.p3.title": "Ownership end to end",
		"approach.p3.text":
			"Requirements, implementation, release, support. I take responsibility for the outcome, not just my part of it.",
		"approach.p4.title": "Fast to adapt",
		"approach.p4.text":
			"I focus on principles that carry over between languages and frameworks, so a new tech stack is quick for me to pick up.",

		"path.title": "My path",
		"path.intro":
			"A few milestones that shaped my journey, both professionally and personally. For more details, take a look at my CV.",
		"path.legend.work": "Study and work",
		"path.legend.life": "Outside work",

		"path.s1.time": "2019",
		"path.s1.title": "Finished high school",
		"path.s1.p1":
			"Escola Secundária de Rio Tinto, Porto. Science and Technology track.",
		"path.s1.p2":
			"I had always been drawn to engineering and knew I wanted to pursue it further.",

		"path.s2.time": "2019",
		"path.s2.title": "Started my bachelor's degree",
		"path.s2.p1":
			"Informatics Engineering at Instituto Superior de Engenharia do Porto (ISEP).",
		"path.s2.p2":
			"My first real introduction to software engineering, from programming fundamentals to building complete applications.",

		"path.s3.time": "2006 – 2020",
		"path.s3.title": "Football",
		"path.s3.p1": "Local football club · Goalkeeper",
		"path.s3.p2":
			"Years of team sport taught me the importance of collaboration, discipline, resilience and dealing with pressure.",

		"path.s4.time": "2022",
		"path.s4.title": "Completed my bachelor's degree",
		"path.s4.p1":
			"Developed a market research and analysis project for an ERP system used by marketers and consultants.",
		"path.s4.p2": "Final grade: 17/20.",

		"path.s5.time": "2022",
		"path.s5.title": "Started my professional career",
		"path.s5.p1":
			"Joined Sistrade as a Software Engineer, contributing to an ERP platform used by clients across different industries and countries.",
		"path.s5.p2":
			"Over three years of developing new features, maintaining existing systems and working directly with international clients.",

		"path.s6.time": "2022 – 2024",
		"path.s6.title": "Volunteering",
		"path.s6.p1": "CASA – Centro de Apoio ao Sem-Abrigo.",
		"path.s6.p2":
			"Volunteered with a non-profit organisation supporting people experiencing homelessness in Porto, helping with food distribution and other support activities.",

		"path.s7.time": "January 2026",
		"path.s7.title": "Completed my master's degree",
		"path.s7.p1":
			"Finished my Master's in Software Engineering while working full-time. My thesis explored software architecture, comparing different approaches in terms of maintainability, performance and energy efficiency.",
		"path.s7.p2": "Final grade: 19/20.",

		"path.s8.time": "Now",
		"path.s8.title": "Looking for my next challenge",
		"path.s8.p1":
			"Relocating to Hamburg, Germany, and looking for my next opportunity in Software Engineering.",
		"path.s8.p2":
			"Currently improving my German and exploring new technologies, projects and opportunities.",

		"projects.title": "Projects",
		"projects.intro":
			"The technical details are in my CV. Here is why each project exists and how I think about it.",
		"projects.startingpoint.status": "First version working",
		"projects.startingpoint.idea":
			"Planning a trip means collecting information from many places and turning it into an itinerary by hand. I want one app for all of it, and later a full plan from a single prompt.",
		"projects.startingpoint.label": "A decision I'd make again.",
		"projects.startingpoint.thinking":
			"I kept it as one application with clear modules instead of microservices. I compared both approaches in my master's thesis, and a project this size doesn't need the extra infrastructure.",
		"projects.mealnation.status":
			"Early build: sign-in works, weekly calendar next",
		"projects.mealnation.idea":
			"Cook once, eat several times. MealNation is an iPhone app that will plan the week around when you cook and when you eat.",
		"projects.mealnation.label": "A change of plan.",
		"projects.mealnation.thinking":
			"At first, tracking the pantry was the core. Then I turned it around: a weekly plan is useful from day one, while a stock list without a plan is the part people give up on.",
		"projects.truckmotion.status": "Team project, in progress",
		"projects.truckmotion.idea":
			"A platform to schedule and manage logistics in one place, built together with a team.",
		"projects.truckmotion.label": "My part.",
		"projects.truckmotion.thinking":
			"I'm setting up how we work with AI coding agents: written rules, guardrails and one check that changes have to pass, so the team can trust what gets merged.",
		"projects.github": "View on GitHub",

		"availability.title": "Where I can work",
		"availability.intro":
			"I'm looking for a software engineering role, ideally in Hamburg, Germany. I am open to remote work too. I'm available starting in May 2027.",
		"availability.intro2":
			"Click a card to find out if I'm available for a role there, and how it would work.",
		"availability.workingArrangement": "Working arrangement",
		"availability.officeVisits": "Office visits",

		"availability.groups.here": "Based here",
		"availability.groups.germany": "Elsewhere in Germany",
		"availability.groups.europe": "Elsewhere in Europe",
		"availability.groups.world": "Around the world",

		"availability.cities.hamburg": "Hamburg",
		"availability.cities.berlin": "Berlin",
		"availability.cities.frankfurt": "Frankfurt",
		"availability.cities.munich": "Munich",
		"availability.cities.porto": "Porto",
		"availability.cities.lisbon": "Lisbon",
		"availability.cities.otherEurope":
			"Other European capitals and major cities",
		"availability.cities.usa": "United States",
		"availability.cities.australia": "Australia",

		"availability.answer.yes": "Yes",

		"availability.models.any":
			"On-site, hybrid or fully remote. Any setup works for me.",
		"availability.models.regional":
			"Remote, with regular visits to the office.",
		"availability.models.eu": "Fully remote, working from the EU.",
		"availability.models.worldwide": "Fully remote, working from the EU.",

		"availability.offices.here":
			"I'm based here, so the office is always within reach.",
		"availability.offices.regional":
			"I can be there once or twice a month.",
		"availability.offices.eu":
			"I can visit the office a few times a year, roughly every three months.",
		"availability.offices.worldwide":
			"No regular office visits. A team event or meeting about once a year is possible.",

		"contact.title": "Let's build something good together",
		"contact.intro":
			"I'm looking for a software engineering role, ideally in Hamburg. EU work authorization. Send me a short email and I'll reply as soon as I can.",
		"contact.emailMe": "Email me",
		"contact.orWrite": "or write to",
		"contact.orMessage":
			"or send me a message (also on WhatsApp) at",
		"contact.socials": "Socials",
	},

	de: {
		"meta.title": "Nuno Marmeleiro - Software Engineer",
		"meta.description":
			"Softwareentwickler, der hochwertige Produkte mit Fokus auf Architektur, Design Patterns und Ownership baut.",

		"aria.backToTop": "Nach oben",
		"aria.menu": "Menü",
		"aria.language": "Sprache",
		"aria.themeDark": "Zum dunklen Modus wechseln",
		"aria.themeLight": "Zum hellen Modus wechseln",
		"aria.prevPhoto": "Vorheriges Foto",
		"aria.nextPhoto": "Nächstes Foto",
		"aria.prevLocation": "Vorheriger Ort",
		"aria.nextLocation": "Nächster Ort",

		"nav.approach": "So arbeite ich",
		"nav.path": "Mein Weg",
		"nav.projects": "Projekte",
		"nav.availability": "Verfügbarkeit",
		"nav.contact": "Kontakt",
		"nav.cv": "Lebenslauf herunterladen",

		"hero.tagline":
			"Ich baue Software, auf die man sich verlassen kann – von der ersten Designentscheidung bis zur Produktion.",
		"hero.intro":
			"Ich bin Softwareentwickler mit Masterabschluss und mehr als drei Jahren Erfahrung im Aufbau von ERP-Funktionen. Mir geht es um das Endergebnis: klare Architektur, Patterns, die ihren Platz rechtfertigen, und Entscheidungen, die ich erklären kann.",
		"hero.cta": "Kontakt aufnehmen",
		"hero.photoAlt": "Porträt von Nuno Marmeleiro",

		"approach.title": "So arbeite ich",
		"approach.intro":
			"In meinem Lebenslauf steht, wo ich gearbeitet habe. Hier geht es darum, wie ich an die Arbeit herangehe.",
		"approach.p1.title": "Architektur zuerst",
		"approach.p1.text":
			"Ich beginne mit dem Problem und seinen Randbedingungen und wähle dann Strukturen, die das System leicht änderbar halten. Code ist der letzte Schritt, nicht der erste.",
		"approach.p2.title": "Patterns mit Begründung",
		"approach.p2.text":
			"Ein Design Pattern ist ein Werkzeug für ein konkretes Problem. Ich benenne den Trade-off hinter jeder Entscheidung, damit das Team ihn später neu bewerten kann.",
		"approach.p3.title": "Verantwortung von Anfang bis Ende",
		"approach.p3.text":
			"Anforderungen, Implementierung, Release, Support. Ich übernehme Verantwortung für das Ergebnis, nicht nur für meinen Teil davon.",
		"approach.p4.title": "Schnell anpassungsfähig",
		"approach.p4.text":
			"Ich konzentriere mich auf Prinzipien, die über Sprachen und Frameworks hinweg gelten. Deshalb komme ich mit einem neuen Tech-Stack schnell zurecht.",

		"path.title": "Mein Weg",
		"path.intro":
			"Einige Meilensteine, die meinen Weg fachlich und persönlich geprägt haben. Weitere Details finden Sie in meinem Lebenslauf.",
		"path.legend.work": "Studium und Beruf",
		"path.legend.life": "Privates",

		"path.s1.time": "2019",
		"path.s1.title": "Schule abgeschlossen",
		"path.s1.p1":
			"Escola Secundária de Rio Tinto, Porto. Naturwissenschaftlicher Zweig.",
		"path.s1.p2":
			"Ingenieurwesen hat mich schon immer fasziniert, und ich war mir sicher, dass ich es weiterverfolgen wollte.",

		"path.s2.time": "2019",
		"path.s2.title": "Bachelorstudium begonnen",
		"path.s2.p1":
			"Informatik an der Instituto Superior de Engenharia do Porto (ISEP).",
		"path.s2.p2":
			"Meine erste echte Einführung in die Softwareentwicklung, von den Programmiergrundlagen bis zum Bau kompletter Anwendungen.",

		"path.s3.time": "2006 – 2020",
		"path.s3.title": "Fußball",
		"path.s3.p1": "Lokaler Fußballverein · Torwart",
		"path.s3.p2":
			"Jahrelanger Mannschaftssport hat mir die Bedeutung von Zusammenarbeit, Disziplin, Belastbarkeit und dem Umgang mit Druck gezeigt.",

		"path.s4.time": "2022",
		"path.s4.title": "Bachelorstudium abgeschlossen",
		"path.s4.p1":
			"Entwicklung eines Projekts zur Marktforschung und -analyse für ein ERP-System, das von Marketingprofis und Beratern genutzt wird.",
		"path.s4.p2": "Abschlussnote: 17/20.",

		"path.s5.time": "2022",
		"path.s5.title": "Berufseinstieg",
		"path.s5.p1":
			"Einstieg als Software Engineer bei Sistrade, wo ich an einer ERP-Plattform mitarbeitete, die von Kunden aus verschiedenen Branchen und Ländern genutzt wird.",
		"path.s5.p2":
			"Über drei Jahre Erfahrung in der Entwicklung neuer Funktionen, der Wartung bestehender Systeme und der direkten Zusammenarbeit mit internationalen Kunden.",

		"path.s6.time": "2022 – 2024",
		"path.s6.title": "Ehrenamt",
		"path.s6.p1": "CASA – Centro de Apoio ao Sem-Abrigo.",
		"path.s6.p2":
			"Ehrenamtliche Tätigkeit bei einer gemeinnützigen Organisation, die Menschen ohne Obdach in Porto unterstützt – unter anderem bei der Ausgabe von Lebensmitteln und anderen Hilfsangeboten.",

		"path.s7.time": "Januar 2026",
		"path.s7.title": "Masterstudium abgeschlossen",
		"path.s7.p1":
			"Meinen Master in Software Engineering habe ich neben einer Vollzeitstelle abgeschlossen. Meine Masterarbeit hat Softwarearchitektur untersucht und verschiedene Ansätze hinsichtlich Wartbarkeit, Performance und Energieeffizienz verglichen.",
		"path.s7.p2": "Abschlussnote: 19/20.",

		"path.s8.time": "Aktuell",
		"path.s8.title": "Auf der Suche nach der nächsten Herausforderung",
		"path.s8.p1":
			"Umzug nach Hamburg, Deutschland, auf der Suche nach der nächsten Chance im Bereich Software Engineering.",
		"path.s8.p2":
			"Derzeit verbessere ich mein Deutsch und halte nach neuen Technologien, Projekten und Chancen Ausschau.",

		"projects.title": "Projekte",
		"projects.intro":
			"Die technischen Details stehen in meinem Lebenslauf. Hier geht es darum, warum es die Projekte gibt und wie ich sie angehe.",
		"projects.startingpoint.status": "Erste Version funktioniert",
		"projects.startingpoint.idea":
			"Wer eine Reise plant, sammelt Informationen an vielen Stellen und baut daraus von Hand einen Reiseplan. Ich möchte dafür eine einzige App, und später einen fertigen Plan aus einem einzigen Prompt.",
		"projects.startingpoint.label":
			"Eine Entscheidung, die ich wieder treffen würde.",
		"projects.startingpoint.thinking":
			"Eine Anwendung mit klaren Modulen statt Microservices. Beide Ansätze habe ich in meiner Masterarbeit verglichen, und ein Projekt dieser Größe braucht die zusätzliche Infrastruktur nicht.",
		"projects.mealnation.status":
			"Frühe Phase: Anmeldung funktioniert, Wochenkalender folgt",
		"projects.mealnation.idea":
			"Einmal kochen, mehrmals essen. MealNation ist eine iPhone-App, die die Woche danach planen soll, wann man kocht und wann man isst.",
		"projects.mealnation.label": "Ein neuer Plan.",
		"projects.mealnation.thinking":
			"Anfangs stand die Vorratsverwaltung im Mittelpunkt. Dann habe ich es umgedreht: Ein Wochenplan hilft vom ersten Tag an, während man eine Vorratsliste ohne Plan schnell wieder aufgibt.",
		"projects.truckmotion.status": "Teamprojekt, in Arbeit",
		"projects.truckmotion.idea":
			"Eine Plattform, um Logistik an einem Ort zu planen und zu verwalten, gemeinsam im Team entwickelt.",
		"projects.truckmotion.label": "Mein Beitrag.",
		"projects.truckmotion.thinking":
			"Ich richte ein, wie wir mit KI-Coding-Agenten arbeiten: schriftliche Regeln, Leitplanken und eine Prüfung, die Änderungen bestehen müssen. So kann sich das Team auf das verlassen, was in den Code kommt.",
		"projects.github": "Auf GitHub ansehen",

		"availability.title": "Wo ich arbeiten kann",
		"availability.intro":
			"Ich bin auf der Suche nach einer Stelle als Softwareentwickler, idealerweise in Hamburg. Ich bin auch offen für Remote-Arbeit. Ich bin ab Mai 2027 verfügbar.",
		"availability.intro2":
			"Klicken Sie auf eine Karte, um zu sehen, ob ich für eine Rolle dort verfügbar bin und wie die Zusammenarbeit aussehen würde.",
		"availability.workingArrangement": "Arbeitsmodell",
		"availability.officeVisits": "Bürobesuche",

		"availability.groups.here": "Vor Ort",
		"availability.groups.germany": "Anderweitig in Deutschland",
		"availability.groups.europe": "Anderweitig in Europa",
		"availability.groups.world": "Weltweit",

		"availability.cities.hamburg": "Hamburg",
		"availability.cities.berlin": "Berlin",
		"availability.cities.frankfurt": "Frankfurt",
		"availability.cities.munich": "München",
		"availability.cities.porto": "Porto",
		"availability.cities.lisbon": "Lissabon",
		"availability.cities.otherEurope":
			"Weitere europäische Hauptstädte und Großstädte",
		"availability.cities.usa": "USA",
		"availability.cities.australia": "Australien",

		"availability.answer.yes": "Ja",

		"availability.models.any":
			"Vor Ort, hybrid oder vollständig remote – jedes Modell passt für mich.",
		"availability.models.regional":
			"Remote, mit regelmäßigen Besuchen im Büro.",
		"availability.models.eu": "Vollständig remote, arbeiten aus der EU.",
		"availability.models.worldwide": "Vollständig remote, arbeiten aus der EU.",

		"availability.offices.here":
			"Ich lebe hier, das Büro ist also immer in Reichweite.",
		"availability.offices.regional":
			"Ich kann ein- bis zweimal im Monat vor Ort sein.",
		"availability.offices.eu":
			"Ich kann das Büro ein paar Mal im Jahr besuchen, etwa alle drei Monate.",
		"availability.offices.worldwide":
			"Keine regelmäßigen Bürobesuche. Ein Team-Event oder Meeting etwa einmal im Jahr ist möglich.",

		"contact.title": "Lassen Sie uns etwas Gutes bauen",
		"contact.intro":
			"Ich suche eine Position im Software Engineering, idealerweise in Hamburg. EU-Arbeitserlaubnis vorhanden. Schreiben Sie mir eine kurze E-Mail, ich antworte so schnell wie möglich.",
		"contact.emailMe": "E-Mail schreiben",
		"contact.orWrite": "oder schreiben Sie an",
		"contact.orMessage": "oder schreiben Sie mir eine Nachricht (auch über WhatsApp) an",
		"contact.socials": "Soziale Netzwerke",
	},
	pt: {
		"meta.title": "Nuno Marmeleiro - Engenheiro de Software",
		"meta.description":
			"Engenheiro de software que constrói produtos de qualidade com foco em arquitetura, padrões de design e responsabilidade.",
		"aria.backToTop": "Voltar ao topo",
		"aria.menu": "Menu",
		"aria.language": "Idioma",
		"aria.themeDark": "Mudar para modo escuro",
		"aria.themeLight": "Mudar para modo claro",
		"aria.prevPhoto": "Foto anterior",
		"aria.nextPhoto": "Próxima foto",
		"aria.prevLocation": "Local anterior",
		"aria.nextLocation": "Próximo local",
		"nav.approach": "Como trabalho",
		"nav.path": "O meu percurso",
		"nav.projects": "Projetos",
		"nav.availability": "Disponibilidade",
		"nav.contact": "Contacto",
		"nav.cv": "Descarregar CV",
		"hero.tagline":
			"Construo software em que se pode confiar, desde a primeira decisão de design até à produção.",
		"hero.intro":
			"Sou engenheiro de software com mestrado e mais de três anos de experiência a construir funcionalidades de ERP. Preocupo-me com o produto final: arquitetura clara, padrões que se justificam e decisões que consigo explicar.",
		"hero.cta": "Entrar em contacto",
		"hero.photoAlt": "Retrato de Nuno Marmeleiro",
		"approach.title": "Como trabalho",
		"approach.intro":
			"O meu CV lista onde trabalhei. Isto é como abordo o próprio trabalho.",
		"approach.p1.title": "Arquitetura primeiro",
		"approach.p1.text":
			"Começo pelo problema e pelas suas restrições, depois escolho estruturas que mantêm o sistema fácil de alterar. O código é o último passo, não o primeiro.",
		"approach.p2.title": "Padrões com razão",
		"approach.p2.text":
			"Um padrão de design é uma ferramenta para um problema específico. Nomeio o trade-off por trás de cada escolha, para a equipa o poder reavaliar mais tarde.",
		"approach.p3.title": "Responsabilidade de ponta a ponta",
		"approach.p3.text":
			"Requisitos, implementação, release, suporte. Assumo a responsabilidade pelo resultado, não apenas pela minha parte.",
		"approach.p4.title": "Rápido a adaptar-me",
		"approach.p4.text":
			"Concentro-me em princípios que se aplicam entre linguagens e frameworks, por isso adapto-me rapidamente a uma nova stack.",
		"path.title": "O meu percurso",
		"path.intro":
			"Alguns marcos que moldaram a minha jornada, profissional e pessoalmente. Para mais detalhes, consulte o meu CV.",
		"path.legend.work": "Estudo e trabalho",
		"path.legend.life": "Fora do trabalho",
		"path.s1.time": "2019",
		"path.s1.title": "Terminei o secundário",
		"path.s1.p1": "Escola Secundária de Rio Tinto, Porto. Ciências e Tecnologias.",
		"path.s1.p2": "Sempre me interessei por engenharia e sabia que a queria aprofundar.",
		"path.s2.time": "2019",
		"path.s2.title": "Início da licenciatura",
		"path.s2.p1": "Engenharia Informática no Instituto Superior de Engenharia do Porto (ISEP).",
		"path.s2.p2": "A minha primeira introdução real à engenharia de software, dos fundamentos à construção de aplicações completas.",
		"path.s3.time": "2006 – 2020",
		"path.s3.title": "Futebol",
		"path.s3.p1": "Clube local · Guarda-redes",
		"path.s3.p2": "Anos de desporto coletivo ensinaram-me a importância da colaboração, disciplina, resiliência e gestão da pressão.",
		"path.s4.time": "2022",
		"path.s4.title": "Licenciatura concluída",
		"path.s4.p1": "Desenvolvi um projeto de pesquisa e análise de mercado para um sistema ERP usado por profissionais de marketing e consultores.",
		"path.s4.p2": "Nota final: 17/20.",
		"path.s5.time": "2022",
		"path.s5.title": "Início da carreira profissional",
		"path.s5.p1": "Entrei na Sistrade como Engenheiro de Software, contribuindo para uma plataforma ERP usada por clientes de vários setores e países.",
		"path.s5.p2": "Mais de três anos a desenvolver novas funcionalidades, manter sistemas existentes e trabalhar diretamente com clientes internacionais.",
		"path.s6.time": "2022 – 2024",
		"path.s6.title": "Voluntariado",
		"path.s6.p1": "CASA – Centro de Apoio ao Sem-Abrigo.",
		"path.s6.p2": "Voluntariado numa organização sem fins lucrativos que apoia pessoas em situação de sem-abrigo no Porto.",
		"path.s7.time": "Janeiro 2026",
		"path.s7.title": "Mestrado concluído",
		"path.s7.p1": "Terminei o Mestrado em Engenharia de Software enquanto trabalhava a tempo inteiro. A minha tese explorou arquitetura de software, comparando abordagens em termos de manutenibilidade, desempenho e eficiência energética.",
		"path.s7.p2": "Nota final: 19/20.",
		"path.s8.time": "Agora",
		"path.s8.title": "À procura do próximo desafio",
		"path.s8.p1": "A mudar para Hamburgo, Alemanha, e à procura da próxima oportunidade em Engenharia de Software.",
		"path.s8.p2": "Atualmente a melhorar o meu alemão e a explorar novas tecnologias, projetos e oportunidades.",
		"projects.title": "Projetos",
		"projects.intro":
			"Os detalhes técnicos estão no meu CV. Aqui conto porque existe cada projeto e como penso sobre ele.",
		"projects.startingpoint.status": "Primeira versão a funcionar",
		"projects.startingpoint.idea":
			"Planear uma viagem é recolher informação em muitos sítios e montar o itinerário à mão. Quero uma só aplicação para tudo isso e, mais tarde, um plano completo a partir de um único prompt.",
		"projects.startingpoint.label": "Uma decisão que voltaria a tomar.",
		"projects.startingpoint.thinking":
			"Mantive uma só aplicação com módulos bem definidos, em vez de microserviços. Comparei as duas abordagens na minha tese de mestrado, e um projeto deste tamanho não precisa da infraestrutura extra.",
		"projects.mealnation.status":
			"Fase inicial: o login funciona, segue-se o calendário semanal",
		"projects.mealnation.idea":
			"Cozinhar uma vez, comer várias. A MealNation é uma aplicação para iPhone que vai planear a semana em função de quando se cozinha e quando se come.",
		"projects.mealnation.label": "Uma mudança de planos.",
		"projects.mealnation.thinking":
			"No início, o centro era o controlo da despensa. Depois inverti a ideia: um plano semanal é útil desde o primeiro dia, enquanto uma lista de stock sem plano é a parte que as pessoas abandonam.",
		"projects.truckmotion.status": "Projeto de equipa, em curso",
		"projects.truckmotion.idea":
			"Uma plataforma para agendar e gerir a logística num só sítio, construída em equipa.",
		"projects.truckmotion.label": "A minha parte.",
		"projects.truckmotion.thinking":
			"Estou a definir como trabalhamos com agentes de IA para programação: regras escritas, limites claros e uma verificação que as alterações têm de passar, para a equipa poder confiar no que entra no código.",
		"projects.github": "Ver no GitHub",
		"availability.title": "Onde posso trabalhar",
		"availability.intro": "Estou à procura de uma posição como engenheiro de software, idealmente em Hamburgo, Alemanha. Também estou aberto a trabalho remoto. Estou disponível a partir de Maio de 2027.",
		"availability.intro2": "Clique num cartão para saber se estou disponível para uma posição no local indicado e como funcionaria.",
		"availability.workingArrangement": "Modelo de trabalho",
		"availability.officeVisits": "Visitas ao escritório",
		"availability.groups.here": "Baseado aqui",
		"availability.groups.germany": "Noutro local na Alemanha",
		"availability.groups.europe": "Noutro local na Europa",
		"availability.groups.world": "Em todo o mundo",
		"availability.cities.hamburg": "Hamburgo",
		"availability.cities.berlin": "Berlim",
		"availability.cities.frankfurt": "Frankfurt",
		"availability.cities.munich": "Munique",
		"availability.cities.porto": "Porto",
		"availability.cities.lisbon": "Lisboa",
		"availability.cities.otherEurope": "Outras capitais e grandes cidades europeias",
		"availability.cities.usa": "Estados Unidos",
		"availability.cities.australia": "Austrália",
		"availability.answer.yes": "Sim",
		"availability.models.any": "Presencial, híbrido ou totalmente remoto. Qualquer configuração funciona para mim.",
		"availability.models.regional": "Remoto, com visitas regulares ao escritório.",
		"availability.models.eu": "Totalmente remoto, a partir da UE.",
		"availability.models.worldwide": "Totalmente remoto, a partir da UE.",
		"availability.offices.here": "Estou baseado aqui, por isso o escritório está sempre ao alcance.",
		"availability.offices.regional": "Posso estar lá uma ou duas vezes por mês.",
		"availability.offices.eu": "Posso visitar o escritório algumas vezes por ano, cerca de de três em três meses.",
		"availability.offices.worldwide": "Sem visitas regulares ao escritório. Um evento de equipa ou reunião cerca de uma vez por ano é possível.",
		"contact.title": "Vamos construir algo bom juntos",
		"contact.intro": "Procuro uma função de engenharia de software, idealmente em Hamburgo. Autorização de trabalho na UE. Envie-me um email curto e respondo o mais rápido possível.",
		"contact.emailMe": "Enviar email",
		"contact.orWrite": "ou escreva para",
		"contact.orMessage": "ou envie-me uma mensagem (também por WhatsApp) para",
		"contact.socials": "Redes sociais",
	},
};

// ==========================================
// Language selection
// ==========================================

const DEFAULT_LANG = "en";
const LANG_STORAGE_KEY = "lang";

const SUPPORTED_LANGS = Object.keys(TRANSLATIONS);

// Attributes rewritten alongside textContent. `dataset` is the key on
// element.dataset; `attribute` is null to replace the element's text instead.
const I18N_BINDINGS = [
	{ dataset: "i18n", attribute: null },
	{ dataset: "i18nAriaLabel", attribute: "aria-label" },
	{ dataset: "i18nAlt", attribute: "alt" },
	{ dataset: "i18nContent", attribute: "content" },
];

function currentLang() {
	const lang = document.documentElement.lang;
	return TRANSLATIONS[lang] ? lang : DEFAULT_LANG;
}

// Translate a key, falling back to the default language, then to the key itself.
function t(key) {
	const table = TRANSLATIONS[currentLang()];
	if (table[key] !== undefined) return table[key];

	const fallback = TRANSLATIONS[DEFAULT_LANG];
	return fallback[key] !== undefined ? fallback[key] : key;
}

// Read a stored preference, otherwise the visitor's browser language.
function detectLanguage() {
	try {
		const saved = localStorage.getItem(LANG_STORAGE_KEY);
		if (saved && TRANSLATIONS[saved]) return saved;
	} catch (e) {}

	const candidates = [...(navigator.languages || []), navigator.language];

	for (const candidate of candidates) {
		const base = String(candidate || "")
			.slice(0, 2)
			.toLowerCase();
		if (TRANSLATIONS[base]) return base;
	}

	return DEFAULT_LANG;
}

function syncLangButtons(lang) {
	document.querySelectorAll("[data-lang]").forEach((btn) => {
		btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
	});
}

// Translate every bound element inside `root`. Used for the whole document,
// and for markup created after the first pass (see the availability carousel).
function translateEl(root) {
	for (const { dataset, attribute } of I18N_BINDINGS) {
		root.querySelectorAll(`[data-${dashed(dataset)}]`).forEach((el) => {
			const value = t(el.dataset[dataset]);

			if (attribute === null) el.textContent = value;
			else el.setAttribute(attribute, value);
		});
	}
}

// Apply a language to the whole page. `persist` is false during initial load
// so we don't overwrite a visitor's browser preference before they've chosen.
function applyLanguage(lang, { persist = true } = {}) {
	if (!TRANSLATIONS[lang]) lang = DEFAULT_LANG;

	document.documentElement.lang = lang;
	document.title = t("meta.title");

	translateEl(document);

	syncLangButtons(lang);

	if (persist) {
		try {
			localStorage.setItem(LANG_STORAGE_KEY, lang);
		} catch (e) {}
	}

	// Lets scripts owning dynamically generated markup re-render.
	window.dispatchEvent(
		new CustomEvent("languagechange", { detail: { lang } }),
	);
}

// "i18nAriaLabel" -> "i18n-aria-label", for the selector.
function dashed(name) {
	return name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}

// ==========================================
// Language switcher
// ==========================================

document.querySelectorAll("[data-lang]").forEach((btn) => {
	btn.addEventListener("click", () => {
		if (btn.dataset.lang !== currentLang()) {
			applyLanguage(btn.dataset.lang);
		}
	});
});

applyLanguage(detectLanguage(), { persist: false });