const sheets = [
  {
    id: "1945-world",
    subject: "history",
    number: "01",
    title: { fr: "Le monde en 1945", es: "El mundo en 1945" },
    subtitle: { fr: "Reconstruire sur les ruines", es: "Reconstruir sobre las ruinas" },
    tags: { fr: ["Après-guerre", "ONU"], es: ["Posguerra", "ONU"] },
    lead: {
      fr: "En 1945, la victoire des Alliés met fin à la Seconde Guerre mondiale, mais laisse un monde profondément bouleversé. La paix se construit sur un nouvel équilibre des puissances et sur la volonté d'éviter un nouveau conflit mondial.",
      es: "En 1945, la victoria aliada pone fin a la Segunda Guerra Mundial, pero deja un mundo profundamente transformado. La paz se construye sobre un nuevo equilibrio de poder y la voluntad de evitar otro conflicto mundial."
    },
    facts: {
      fr: ["L'Europe et une partie de l'Asie sont dévastées ; les populations ont subi pertes, déplacements et violences de masse.", "Les États-Unis et l'URSS deviennent les deux superpuissances. L'Europe perd sa prééminence mondiale et se retrouve au cœur de la rivalité entre les deux puissances.", "L'ONU est fondée en 1945 pour maintenir la paix et favoriser la coopération entre États ; sa Charte affirme notamment le principe d'égalité souveraine.", "Les procès de Nuremberg (1945-1946) affirment la responsabilité pénale individuelle pour les crimes de guerre et les crimes contre l'humanité.", "La guerre affaiblit les empires coloniaux et accélère les revendications d'indépendance, tandis que le principe du droit des peuples à disposer d'eux-mêmes gagne en visibilité."],
      es: ["Europa y parte de Asia están devastadas; la población ha sufrido pérdidas, desplazamientos y violencia masiva.", "Estados Unidos y la URSS se convierten en las dos superpotencias. Europa pierde su preeminencia mundial y queda en el centro de la rivalidad entre ambas potencias.", "La ONU se funda en 1945 para mantener la paz y fomentar la cooperación entre los Estados; su Carta afirma, entre otros principios, la igualdad soberana.", "Los juicios de Núremberg (1945-1946) afirman la responsabilidad penal individual por los crímenes de guerra y los crímenes contra la humanidad.", "La guerra debilita los imperios coloniales y acelera las reivindicaciones de independencia, mientras gana visibilidad el derecho de los pueblos a decidir su propio destino."]
    },
    dates: [{ date: "1945", fr: "fin de la guerre et création de l'ONU", es: "fin de la guerra y creación de la ONU" }, { date: "1945-46", fr: "procès de Nuremberg", es: "juicios de Núremberg" }],
    takeaway: { fr: "L'après-guerre est à la fois une rupture — par l'ampleur des destructions — et un nouveau départ, organisé autour de deux superpuissances et d'institutions internationales.", es: "La posguerra es a la vez una ruptura —por la magnitud de las destrucciones— y un nuevo comienzo, organizado en torno a dos superpotencias e instituciones internacionales." },
    question: { fr: "Pourquoi 1945 marque-t-elle une rupture dans l'ordre mondial ?", es: "¿Por qué 1945 marca una ruptura en el orden mundial?" },
    answer: { fr: "Parce que la guerre détruit l'ancien équilibre, élève les États-Unis et l'URSS au rang de superpuissances et conduit à créer l'ONU.", es: "Porque la guerra destruye el antiguo equilibrio, eleva a Estados Unidos y la URSS al rango de superpotencias y conduce a la creación de la ONU." }
  },
  {
    id: "cold-war",
    subject: "history",
    number: "02",
    title: { fr: "Guerre froide et nouvel ordre mondial", es: "Guerra Fría y nuevo orden mundial" },
    subtitle: { fr: "Deux blocs, une planète sous tension", es: "Dos bloques, un planeta bajo tensión" },
    tags: { fr: ["1947–1991", "Blocs"], es: ["1947–1991", "Bloques"] },
    lead: {
      fr: "De 1947 à 1991, les États-Unis et l'URSS s'opposent sans affrontement militaire direct entre eux. La rivalité idéologique, stratégique et économique s'étend au monde entier, puis laisse place à un ordre international transformé.",
      es: "De 1947 a 1991, Estados Unidos y la URSS se enfrentan sin un conflicto militar directo entre ambos. La rivalidad ideológica, estratégica y económica se extiende por todo el mundo, antes de dar paso a un orden internacional transformado."
    },
    facts: {
      fr: ["Les États-Unis défendent le modèle libéral et capitaliste ; l'URSS promeut le communisme et étend son influence en Europe centrale et orientale. Le discours de Churchill sur le « rideau de fer » (1946) symbolise la division du continent.", "En 1947, la doctrine Truman annonce une politique d'endiguement. Le plan Marshall propose une aide à la reconstruction ; l'URSS le refuse et organise son camp, notamment avec le Kominform.", "Les blocs se structurent aussi économiquement et militairement : OECE en 1948 pour coordonner l'aide Marshall, OTAN en 1949, CAEM/COMECON en 1949 et pacte de Varsovie en 1955.", "La dissuasion nucléaire rend une guerre directe entre les deux superpuissances extrêmement risquée. Elles rivalisent aussi par la propagande, l'espionnage, les alliances et des conflits indirects.", "Guatemala (1954) : un coup d'État soutenu par la CIA renverse le président Jacobo Árbenz, dans un contexte de réformes agraires et de lutte anticommuniste.", "Cuba (1962) : le déploiement de missiles soviétiques provoque une confrontation majeure avec les États-Unis. Après treize jours de crise, leur retrait évite la guerre ; la rivalité continue.", "Chili (1973) : le coup d'État militaire de Pinochet renverse Salvador Allende. Les États-Unis ont mené des actions de déstabilisation avant le coup, dans le cadre de leur politique anticommuniste.", "La détente atténue certaines tensions sans mettre fin à la compétition. Les réformes de Mikhaïl Gorbatchev et les mobilisations en Europe centrale accélèrent ensuite la fin du bloc soviétique ; l'URSS disparaît en 1991."],
      es: ["Estados Unidos defiende el modelo liberal y capitalista; la URSS promueve el comunismo y amplía su influencia en Europa central y oriental. El discurso de Churchill sobre el «telón de acero» (1946) simboliza la división del continente.", "En 1947, la doctrina Truman anuncia una política de contención. El Plan Marshall ofrece ayuda para la reconstrucción; la URSS la rechaza y organiza su bloque, entre otras vías, mediante el Kominform.", "Los bloques también se organizan económica y militarmente: OECE en 1948 para coordinar la ayuda Marshall, OTAN en 1949, CAME/COMECON en 1949 y Pacto de Varsovia en 1955.", "La disuasión nuclear hace extremadamente arriesgada una guerra directa entre las superpotencias. También compiten mediante propaganda, espionaje, alianzas y conflictos indirectos.", "Guatemala (1954): un golpe de Estado apoyado por la CIA derroca al presidente Jacobo Árbenz, en un contexto de reformas agrarias y lucha anticomunista.", "Cuba (1962): el despliegue de misiles soviéticos provoca una grave confrontación con Estados Unidos. Tras trece días de crisis, su retirada evita la guerra, pero no pone fin a la rivalidad.", "Chile (1973): el golpe militar de Pinochet derroca a Salvador Allende. Estados Unidos había realizado acciones de desestabilización antes del golpe, en el marco de su política anticomunista.", "La distensión reduce algunas tensiones, pero no acaba con la competencia. Las reformas de Mijaíl Gorbachov y las movilizaciones en Europa central aceleran después el final del bloque soviético; la URSS desaparece en 1991."]
    },
    dates: [{ date: "1946–49", fr: "rideau de fer, doctrine Truman, plan Marshall et structuration des blocs", es: "telón de acero, doctrina Truman, Plan Marshall y organización de los bloques" }, { date: "1954", fr: "renversement de Jacobo Árbenz au Guatemala", es: "derrocamiento de Jacobo Árbenz en Guatemala" }, { date: "1962", fr: "crise des missiles de Cuba", es: "crisis de los misiles de Cuba" }, { date: "1973", fr: "coup d'État de Pinochet au Chili", es: "golpe de Estado de Pinochet en Chile" }, { date: "1989", fr: "chute du mur de Berlin", es: "caída del muro de Berlín" }, { date: "1991", fr: "fin de l'URSS", es: "fin de la URSS" }],
    takeaway: { fr: "La guerre froide est un affrontement global indirect : les crises, la course aux armements et les conflits périphériques organisent un monde bipolaire.", es: "La Guerra Fría es un enfrentamiento global indirecto: las crisis, la carrera armamentística y los conflictos periféricos organizan un mundo bipolar." },
    question: { fr: "En quoi la guerre froide est-elle un conflit « froid » mais mondial ?", es: "¿En qué sentido la Guerra Fría es un conflicto «frío» pero mundial?" },
    answer: { fr: "Les deux superpuissances évitent de se faire directement la guerre, mais s'affrontent par alliances, crises, propagande et conflits indirects sur plusieurs continents.", es: "Las dos superpotencias evitan enfrentarse directamente, pero compiten mediante alianzas, crisis, propaganda y conflictos indirectos en varios continentes." }
  },
  {
    id: "decolonization-third-world",
    subject: "history",
    title: { fr: "Décolonisations et émergence du tiers-monde", es: "Descolonizaciones y emergencia del Tercer Mundo" },
    subtitle: { fr: "Des indépendances à la non-alignement", es: "De las independencias al no alineamiento" },
    tags: { fr: ["1945–années 1970", "Indépendances"], es: ["1945–años 1970", "Independencias"] },
    lead: {
      fr: "Après 1945, les empires coloniaux sont contestés par des mouvements nationalistes qui revendiquent l'indépendance et le droit des peuples à disposer d'eux-mêmes. Les trajectoires diffèrent : négociations, mobilisations de masse et guerres de libération se succèdent.",
      es: "Después de 1945, los imperios coloniales son cuestionados por movimientos nacionalistas que reivindican la independencia y el derecho de los pueblos a decidir su propio destino. Las trayectorias son diversas: negociaciones, movilizaciones de masas y guerras de liberación."
    },
    facts: {
      fr: ["Les inégalités économiques, la discrimination politique et l'exploitation coloniale alimentent les revendications. L'affaiblissement des puissances européennes après la guerre et le principe d'autodétermination renforcent les demandes d'indépendance.", "Les stratégies varient : négociations et désobéissance civile en Inde, manifestations et grèves, mais aussi insurrections armées et armées de libération. La répression peut radicaliser les conflits.", "L'indépendance de l'Inde britannique est proclamée en 1947, au prix d'une partition entre l'Inde et le Pakistan qui provoque déplacements et violences.", "Les guerres d'Indochine (1946–1954) et d'Algérie (1954–1962) illustrent des décolonisations longues et violentes. Les répressions de Sétif (1945), de Madagascar (1947) et la révolte des Mau Mau au Kenya montrent d'autres formes de violence.", "D'autres indépendances sont obtenues par négociation : le Maroc et la Tunisie en 1956 ; de nombreux territoires d'Afrique subsaharienne accèdent à l'indépendance autour de 1960.", "La conférence de Bandung (1955) rassemble des États d'Asie et d'Afrique qui défendent la souveraineté, la coopération et le refus de la domination coloniale. Le mouvement des non-alignés, créé en 1961, cherche à ne pas rejoindre l'un des deux blocs.", "Les nouveaux États forment un ensemble hétérogène parfois appelé « tiers-monde ». L'indépendance politique ne met pas fin à toutes les dépendances : échanges inégaux, capitaux et influence extérieure peuvent prolonger des formes de néocolonialisme."],
      es: ["Las desigualdades económicas, la discriminación política y la explotación colonial alimentan las reivindicaciones. El debilitamiento de las potencias europeas tras la guerra y el principio de autodeterminación refuerzan las demandas de independencia.", "Las estrategias son diversas: negociación y desobediencia civil en la India, manifestaciones y huelgas, pero también insurrecciones armadas y ejércitos de liberación. La represión puede radicalizar los conflictos.", "La independencia de la India británica se proclama en 1947; la partición entre India y Pakistán provoca desplazamientos y violencia.", "Las guerras de Indochina (1946–1954) y Argelia (1954–1962) muestran descolonizaciones largas y violentas. Las represiones de Sétif (1945) y Madagascar (1947), así como la rebelión Mau Mau en Kenia, ilustran otras formas de violencia.", "Otras independencias se alcanzan mediante negociaciones: Marruecos y Túnez en 1956; numerosos territorios del África subsahariana acceden a la independencia hacia 1960.", "La conferencia de Bandung (1955) reúne a Estados de Asia y África que defienden la soberanía, la cooperación y el rechazo de la dominación colonial. El movimiento de los no alineados, creado en 1961, intenta no integrarse en ninguno de los dos bloques.", "Los nuevos Estados forman un conjunto heterogéneo llamado a veces «Tercer Mundo». La independencia política no elimina todas las dependencias: los intercambios desiguales, el capital y la influencia exterior pueden prolongar formas de neocolonialismo."]
    },
    dates: [{ date: "1945", fr: "répression de Sétif ; accélération des revendications", es: "represión de Sétif; aceleración de las reivindicaciones" }, { date: "1947", fr: "indépendance et partition de l'Inde", es: "independencia y partición de la India" }, { date: "1946–54", fr: "guerre d'Indochine", es: "guerra de Indochina" }, { date: "1955", fr: "conférence de Bandung", es: "conferencia de Bandung" }, { date: "1956", fr: "indépendances du Maroc et de la Tunisie", es: "independencias de Marruecos y Túnez" }, { date: "1960", fr: "vague d'indépendances en Afrique subsaharienne", es: "oleada de independencias en África subsahariana" }, { date: "1961", fr: "création du mouvement des non-alignés", es: "creación del movimiento de los no alineados" }, { date: "1962", fr: "indépendance de l'Algérie", es: "independencia de Argelia" }],
    takeaway: { fr: "La décolonisation transforme la carte politique du monde, mais les indépendances ne signifient ni parcours identiques ni disparition des dépendances économiques.", es: "La descolonización transforma el mapa político mundial, pero las independencias no implican trayectorias idénticas ni la desaparición de las dependencias económicas." },
    question: { fr: "Comment les décolonisations font-elles émerger de nouveaux acteurs sans supprimer toutes les dépendances ?", es: "¿Cómo hacen surgir nuevos actores las descolonizaciones sin eliminar todas las dependencias?" },
    answer: { fr: "Les luttes et négociations créent des États souverains, dont les trajectoires diffèrent. Bandung et le non-alignement affirment leur volonté d'autonomie, tandis que des liens économiques et politiques inégaux persistent.", es: "Las luchas y negociaciones crean Estados soberanos con trayectorias distintas. Bandung y el no alineamiento expresan su voluntad de autonomía, mientras persisten vínculos económicos y políticos desiguales." }
  },
  {
    id: "france-since-1945",
    subject: "history",
    number: "03",
    title: { fr: "La France depuis 1945", es: "Francia desde 1945" },
    subtitle: { fr: "République, mutations et nouveaux horizons", es: "República, cambios y nuevos horizontes" },
    tags: { fr: ["Républiques", "Société"], es: ["Repúblicas", "Sociedad"] },
    lead: {
      fr: "Depuis la Libération, la France reconstruit ses institutions et son économie, décolonise, puis transforme la Ve République. La modernisation change rapidement la société, tandis que le pays prend une place nouvelle en Europe et dans le monde.",
      es: "Desde la Liberación, Francia reconstruye sus instituciones y su economía, se descoloniza y transforma la Quinta República. La modernización cambia rápidamente la sociedad, mientras el país ocupa un nuevo lugar en Europa y en el mundo."
    },
    facts: {
      fr: ["La IVe République (1946-1958) accompagne la reconstruction et la mise en place de l'État-providence, mais connaît une forte instabilité gouvernementale.", "Les décolonisations, notamment les guerres d'Indochine et d'Algérie, bouleversent la vie politique ; l'indépendance algérienne est reconnue en 1962.", "La Constitution de 1958 fonde la Ve République et renforce l'exécutif autour du président.", "Les Trente Glorieuses (1945-1975) sont marquées par la croissance, l'urbanisation et la consommation de masse ; les chocs pétroliers ouvrent une période de chômage et de transformations économiques."],
      es: ["La Cuarta República (1946-1958) acompaña la reconstrucción y el desarrollo del Estado del bienestar, pero conoce una gran inestabilidad gubernamental.", "Las descolonizaciones, en particular las guerras de Indochina y Argelia, transforman la política; la independencia argelina se reconoce en 1962.", "La Constitución de 1958 funda la Quinta República y refuerza el poder ejecutivo en torno al presidente.", "Los Treinta Gloriosos (1945-1975) se caracterizan por el crecimiento, la urbanización y el consumo de masas; las crisis del petróleo abren una etapa de paro y cambios económicos."]
    },
    dates: [{ date: "1946", fr: "IVe République", es: "Cuarta República" }, { date: "1958", fr: "fondation de la Ve République", es: "fundación de la Quinta República" }, { date: "1962", fr: "indépendance de l'Algérie", es: "independencia de Argelia" }, { date: "1974", fr: "fin des Trente Glorieuses", es: "fin de los Treinta Gloriosos" }],
    takeaway: { fr: "La France d'après-guerre se transforme en profondeur : nouvelles institutions, fin de l'empire colonial, modernisation économique et redéfinition de son rôle européen.", es: "La Francia de posguerra se transforma profundamente: nuevas instituciones, fin del imperio colonial, modernización económica y redefinición de su papel europeo." },
    question: { fr: "Quelles transformations majeures la France connaît-elle après 1945 ?", es: "¿Qué grandes transformaciones vive Francia después de 1945?" },
    answer: { fr: "Elle change de régime, met fin à son empire colonial, se modernise rapidement et participe à la construction européenne.", es: "Cambia de régimen, pone fin a su imperio colonial, se moderniza rápidamente y participa en la construcción europea." }
  },
  {
    id: "spain-franco-transition",
    subject: "history",
    number: "04",
    title: { fr: "L'Espagne : dictature et transition", es: "España: dictadura y transición" },
    subtitle: { fr: "De Franco à la démocratie", es: "De Franco a la democracia" },
    tags: { fr: ["1939–1982", "Transition"], es: ["1939–1982", "Transición"] },
    lead: {
      fr: "Après la guerre civile, l'Espagne vit sous une dictature dirigée par Francisco Franco. Le régime évolue de l'autarcie et de l'isolement vers une ouverture économique et un développement rapide, sans démocratisation équivalente. Sa crise après 1973 ouvre la transition vers la démocratie, encadrée par la Constitution de 1978.",
      es: "Tras la Guerra Civil, España vive bajo la dictadura de Francisco Franco. El régimen pasa de la autarquía y el aislamiento a la apertura económica y al rápido desarrollo, sin una democratización equivalente. Su crisis después de 1973 abre la Transición hacia la democracia, articulada por la Constitución de 1978."
    },
    facts: {
      fr: ["Le régime concentre le pouvoir autour de Franco, chef de l'État et généralissime. En 1937, le décret d'unification fusionne la Phalange et les traditionalistes dans le parti unique FET y de las JONS ; le pluralisme politique est supprimé.", "Le franquisme défend un nationalisme espagnol centralisateur et le national-catholicisme. Censure, propagande et répression réduisent les libertés ; les langues et identités régionales sont contrôlées et l'opposition est poursuivie.", "De 1939 au début des années 1950, l'autarcie vise l'autosuffisance par le contrôle de l'État. Le rationnement, les pénuries et le marché noir accompagnent une économie peu productive ; l'INI, créé en 1941, soutient l'industrialisation dirigée par l'État.", "Après 1945, le régime est isolé diplomatiquement. Les accords avec les États-Unis et le Concordat avec le Vatican en 1953 lui apportent une reconnaissance stratégique et religieuse ; l'Espagne entre à l'ONU en 1955.", "Le plan de stabilisation de 1959 rompt avec l'autarcie : dévaluation de la peseta, maîtrise des dépenses et ouverture au commerce et aux capitaux étrangers. Dans les années 1960, les technocrates et les plans de développement accélèrent l'industrialisation.", "Le développement repose aussi sur le tourisme, les investissements étrangers et l'émigration de travailleurs. La production industrielle et les revenus progressent rapidement, mais les régions et les catégories sociales en profitent inégalement ; l'urbanisation et la consommation de masse transforment la société.", "La croissance n'entraîne pas la démocratie. Les grèves, les mobilisations étudiantes, les syndicats clandestins et les oppositions politiques s'amplifient. Le Congrès de Munich (1962) réclame des libertés et des institutions représentatives comme condition d'un rapprochement avec l'Europe.", "En 1969, Franco désigne Juan Carlos comme successeur. La crise du régime s'aggrave après l'assassinat de Carrero Blanco par l'ETA en 1973 ; le projet d'ouverture limité d'Arias Navarro échoue, tandis que la répression persiste.", "La crise pétrolière de 1973 frappe une économie dépendante des importations. En 1975, la Marche verte et les accords de Madrid transfèrent l'administration du Sahara occidental au Maroc et à la Mauritanie sans consultation du peuple sahraoui. Franco meurt le 20 novembre 1975 ; Juan Carlos est proclamé roi deux jours plus tard."],
      es: ["El régimen concentra el poder en Franco, jefe del Estado y generalísimo. En 1937, el decreto de unificación fusiona la Falange y los tradicionalistas en el partido único FET y de las JONS; desaparece el pluralismo político.", "El franquismo defiende un nacionalismo español centralizador y el nacionalcatolicismo. La censura, la propaganda y la represión limitan las libertades; se controlan las lenguas e identidades regionales y se persigue a la oposición.", "De 1939 a comienzos de los años cincuenta, la autarquía busca la autosuficiencia mediante el control estatal. El racionamiento, la escasez y el mercado negro acompañan una economía poco productiva; el INI, creado en 1941, apoya la industrialización dirigida por el Estado.", "Después de 1945, el régimen queda aislado diplomáticamente. Los acuerdos con Estados Unidos y el Concordato con el Vaticano de 1953 le aportan reconocimiento estratégico y religioso; España ingresa en la ONU en 1955.", "El Plan de Estabilización de 1959 rompe con la autarquía: devaluación de la peseta, control del gasto y apertura al comercio y al capital extranjero. En los años sesenta, los tecnócratas y los planes de desarrollo aceleran la industrialización.", "El desarrollo también se apoya en el turismo, las inversiones extranjeras y la emigración de trabajadores. La producción industrial y los ingresos aumentan rápidamente, pero sus beneficios se reparten de forma desigual; la urbanización y el consumo de masas transforman la sociedad.", "El crecimiento no trae democracia. Aumentan las huelgas, las movilizaciones estudiantiles, los sindicatos clandestinos y las oposiciones políticas. El Congreso de Múnich (1962) exige libertades e instituciones representativas como condición para el acercamiento a Europa.", "En 1969, Franco designa sucesor a Juan Carlos. La crisis del régimen se agrava tras el asesinato de Carrero Blanco por ETA en 1973; fracasa el limitado proyecto aperturista de Arias Navarro y continúa la represión.", "La crisis del petróleo de 1973 golpea una economía dependiente de las importaciones. En 1975, la Marcha Verde y los Acuerdos de Madrid transfieren la administración del Sáhara Occidental a Marruecos y Mauritania sin consultar al pueblo saharaui. Franco muere el 20 de noviembre de 1975; Juan Carlos es proclamado rey dos días después."]
    },
    dates: [{ date: "1937", fr: "unification de la Phalange et des traditionalistes dans FET y de las JONS", es: "unificación de la Falange y los tradicionalistas en FET y de las JONS" }, { date: "1939–1955", fr: "autarcie, répression, isolement puis entrée à l'ONU", es: "autarquía, represión, aislamiento e ingreso en la ONU" }, { date: "1953", fr: "accords avec les États-Unis et Concordat avec le Vatican", es: "acuerdos con Estados Unidos y Concordato con el Vaticano" }, { date: "1959", fr: "plan de stabilisation et ouverture économique", es: "Plan de Estabilización y apertura económica" }, { date: "1962", fr: "Congrès de Munich et affirmation de l'opposition", es: "Congreso de Múnich y afirmación de la oposición" }, { date: "1969", fr: "Juan Carlos désigné comme successeur", es: "Juan Carlos designado sucesor" }, { date: "1973", fr: "assassinat de Carrero Blanco ; crise pétrolière", es: "asesinato de Carrero Blanco; crisis del petróleo" }, { date: "1975", fr: "Marche verte, mort de Franco et proclamation de Juan Carlos", es: "Marcha Verde, muerte de Franco y proclamación de Juan Carlos" }, { date: "1978–1982", fr: "Constitution, tentative de coup d'État et alternance", es: "Constitución, intento de golpe de Estado y alternancia" }],
    takeaway: { fr: "La transition espagnole est un processus de changement politique négocié, qui établit des institutions démocratiques tout en cherchant à éviter un retour à la violence.", es: "La Transición española es un proceso negociado de cambio político que establece instituciones democráticas e intenta evitar un regreso a la violencia." },
    question: { fr: "Quels éléments permettent de parler d'une transition négociée en Espagne ?", es: "¿Qué elementos permiten hablar de una transición negociada en España?" },
    answer: { fr: "La légalisation progressive des partis, les accords politiques, la Constitution votée en 1978 et la mise en place pacifique d'institutions démocratiques.", es: "La legalización progresiva de los partidos, los acuerdos políticos, la Constitución aprobada en 1978 y la instauración pacífica de instituciones democráticas." }
  },
  {
    id: "europe-construction",
    subject: "history",
    number: "05",
    title: { fr: "La France, l'Espagne et l'Europe", es: "Francia, España y Europa" },
    subtitle: { fr: "Construire un espace commun", es: "Construir un espacio común" },
    tags: { fr: ["Construction européenne", "UE"], es: ["Construcción europea", "UE"] },
    lead: {
      fr: "La construction européenne cherche à rendre la guerre entre États membres impensable par la coopération et l'interdépendance. La France en est un membre fondateur ; l'Espagne rejoint les Communautés en 1986, après sa démocratisation.",
      es: "La construcción europea busca hacer impensable la guerra entre los Estados miembros mediante la cooperación y la interdependencia. Francia es miembro fundador; España se incorpora a las Comunidades en 1986, tras su democratización."
    },
    facts: {
      fr: ["Le congrès de La Haye (1948) relance l'idée d'une Europe organisée. La déclaration Schuman (1950) propose une gestion commune du charbon et de l'acier ; la CECA est fondée en 1951 par six pays.", "Le projet de Communauté européenne de défense échoue en 1954 : la coopération politique et militaire reste plus difficile que la coopération économique.", "Les traités de Rome (1957) créent la CEE et Euratom. La construction progresse par étapes, avec l'élection du Parlement européen au suffrage universel direct à partir de 1979.", "L'espace Schengen (accord signé en 1985) supprime progressivement les contrôles aux frontières intérieures pour les pays participants ; il ne signifie pas la disparition de toutes les frontières ni l'adhésion automatique de tous les membres de l'UE.", "Le traité de Maastricht (1992) crée l'Union européenne et approfondit l'intégration. L'Espagne et le Portugal y adhèrent en 1986, après la démocratisation espagnole.", "Le projet de Constitution européenne est rejeté par référendum en France et aux Pays-Bas en 2005. Le traité de Lisbonne, signé en 2007 et entré en vigueur en 2009, reprend certaines réformes institutionnelles.", "Le Brexit, voté en 2016 puis effectif en 2020, montre que l'intégration n'est pas irréversible. La politique étrangère et de sécurité commune reste limitée par les intérêts divergents des États."],
      es: ["El Congreso de La Haya (1948) impulsa de nuevo la idea de una Europa organizada. La Declaración Schuman (1950) propone gestionar en común el carbón y el acero; seis países fundan la CECA en 1951.", "El proyecto de Comunidad Europea de Defensa fracasa en 1954: la cooperación política y militar resulta más difícil que la económica.", "Los Tratados de Roma (1957) crean la CEE y Euratom. La construcción avanza por etapas, con la elección del Parlamento Europeo por sufragio universal directo desde 1979.", "El espacio Schengen (acuerdo firmado en 1985) suprime progresivamente los controles en las fronteras interiores para los países participantes; no significa que desaparezcan todas las fronteras ni que todos los miembros de la UE participen automáticamente.", "El Tratado de Maastricht (1992) crea la Unión Europea y profundiza la integración. España y Portugal ingresan en la CEE en 1986, tras la democratización española.", "El proyecto de Constitución Europea es rechazado en referéndum en Francia y los Países Bajos en 2005. El Tratado de Lisboa, firmado en 2007 y vigente desde 2009, retoma algunas reformas institucionales.", "El Brexit, votado en 2016 y efectivo en 2020, muestra que la integración no es irreversible. La política exterior y de seguridad común sigue limitada por los intereses divergentes de los Estados."]
    },
    dates: [{ date: "1948", fr: "congrès de La Haye", es: "Congreso de La Haya" }, { date: "1951", fr: "création de la CECA", es: "creación de la CECA" }, { date: "1954", fr: "échec de la Communauté européenne de défense", es: "fracaso de la Comunidad Europea de Defensa" }, { date: "1957", fr: "traités de Rome", es: "Tratados de Roma" }, { date: "1979", fr: "première élection directe du Parlement européen", es: "primera elección directa del Parlamento Europeo" }, { date: "1985", fr: "signature des accords de Schengen", es: "firma de los acuerdos de Schengen" }, { date: "1986", fr: "adhésion de l'Espagne et du Portugal", es: "adhesión de España y Portugal" }, { date: "1992", fr: "traité de Maastricht", es: "Tratado de Maastricht" }, { date: "2005–09", fr: "rejet du projet constitutionnel puis traité de Lisbonne", es: "rechazo del proyecto constitucional y Tratado de Lisboa" }, { date: "2016–20", fr: "vote puis sortie effective du Royaume-Uni", es: "referéndum y salida efectiva del Reino Unido" }],
    takeaway: { fr: "L'Europe passe d'une coopération économique entre six États à une union politique élargie. L'adhésion de l'Espagne associe sa démocratisation à son ancrage européen.", es: "Europa pasa de una cooperación económica entre seis Estados a una unión política ampliada. La adhesión de España vincula su democratización con su integración europea." },
    question: { fr: "Pourquoi l'adhésion de l'Espagne à la CEE en 1986 est-elle un moment important ?", es: "¿Por qué es importante la adhesión de España a la CEE en 1986?" },
    answer: { fr: "Elle marque la consolidation internationale de la démocratie espagnole et inscrit le pays dans un projet commun de coopération et de développement.", es: "Marca la consolidación internacional de la democracia española e integra al país en un proyecto común de cooperación y desarrollo." }
  },
  {
    id: "spanish-civil-war",
    subject: "history",
    title: { fr: "La guerre civile espagnole", es: "La Guerra Civil española" },
    subtitle: { fr: "Une guerre nationale aux résonances internationales", es: "Una guerra nacional con dimensión internacional" },
    tags: { fr: ["1936–1939", "République"], es: ["1936–1939", "República"] },
    lead: {
      fr: "La guerre civile espagnole oppose les républicains aux nationalistes insurgés de 1936 à 1939. Le conflit bouleverse la société, suscite des engagements étrangers et débouche sur la dictature de Franco.",
      es: "La Guerra Civil española enfrenta a los republicanos con los sublevados nacionalistas entre 1936 y 1939. El conflicto transforma la sociedad, provoca intervenciones extranjeras y desemboca en la dictadura de Franco."
    },
    facts: {
      fr: ["La République proclamée en 1931 engage des réformes, mais les oppositions sociales, politiques et religieuses restent profondes.", "Le soulèvement militaire de juillet 1936 échoue à prendre tout le pays et déclenche une guerre entre deux zones.", "L'Allemagne nazie et l'Italie fasciste soutiennent les nationalistes ; l'URSS aide les républicains et des volontaires étrangers rejoignent les Brigades internationales.", "La victoire franquiste en 1939 ouvre une dictature marquée par la répression, l'exil et la mémoire conflictuelle de la guerre."],
      es: ["La República, proclamada en 1931, impulsa reformas, pero persisten profundas divisiones sociales, políticas y religiosas.", "El golpe militar de julio de 1936 no logra controlar todo el país y desencadena una guerra entre dos zonas.", "La Alemania nazi y la Italia fascista apoyan a los sublevados; la URSS ayuda a los republicanos y voluntarios extranjeros se incorporan a las Brigadas Internacionales.", "La victoria franquista de 1939 abre una dictadura marcada por la represión, el exilio y una memoria conflictiva de la guerra."]
    },
    dates: [{ date: "1931", fr: "proclamation de la Seconde République", es: "proclamación de la Segunda República" }, { date: "1936", fr: "soulèvement militaire et début de la guerre", es: "sublevación militar e inicio de la guerra" }, { date: "1937", fr: "bombardement de Guernica", es: "bombardeo de Guernica" }, { date: "1939", fr: "victoire franquiste", es: "victoria franquista" }],
    takeaway: { fr: "La guerre est à la fois une lutte pour le pouvoir en Espagne et un affrontement idéologique observé par les puissances étrangères ; ses mémoires restent sensibles.", es: "La guerra es a la vez una lucha por el poder en España y un enfrentamiento ideológico observado por potencias extranjeras; su memoria sigue siendo sensible." },
    question: { fr: "Pourquoi la guerre civile espagnole dépasse-t-elle le cadre national ?", es: "¿Por qué la Guerra Civil española supera el marco nacional?" },
    answer: { fr: "Parce que les camps reçoivent des soutiens étrangers et que le conflit devient un enjeu idéologique international, tout en provoquant exil et débats mémoriels.", es: "Porque los bandos reciben apoyos extranjeros y el conflicto se convierte en un reto ideológico internacional, además de provocar el exilio y debates sobre la memoria." }
  },
  {
    id: "spain-democracy",
    subject: "history",
    title: { fr: "L'Espagne démocratique depuis 1982", es: "La España democrática desde 1982" },
    subtitle: { fr: "Démocratie, autonomies et intégration européenne", es: "Democracia, autonomías e integración europea" },
    tags: { fr: ["Depuis 1982", "Démocratie"], es: ["Desde 1982", "Democracia"] },
    lead: {
      fr: "Après la transition, l'Espagne consolide ses institutions démocratiques, développe l'État des autonomies et s'intègre davantage à l'Europe. Les transformations économiques et sociales s'accompagnent de débats sur la mémoire et l'organisation territoriale.",
      es: "Tras la Transición, España consolida sus instituciones democráticas, desarrolla el Estado de las autonomías y se integra más en Europa. Los cambios económicos y sociales conviven con debates sobre la memoria y la organización territorial."
    },
    facts: {
      fr: ["L'alternance de 1982 confirme l'installation d'un régime parlementaire après la tentative de coup d'État de 1981.", "L'adhésion à la CEE en 1986 accélère la modernisation et l'intégration économique ; l'euro devient la monnaie fiduciaire en 2002.", "La Constitution de 1978 organise un État décentralisé composé de communautés autonomes, dont les compétences et les identités alimentent des débats politiques.", "La loi de mémoire historique de 2007, puis la loi de mémoire démocratique de 2022, illustrent la persistance des discussions sur les victimes et les traces du franquisme."],
      es: ["La alternancia de 1982 confirma la consolidación del régimen parlamentario tras el intento de golpe de Estado de 1981.", "La adhesión a la CEE en 1986 acelera la modernización y la integración económica; el euro entra en circulación en 2002.", "La Constitución de 1978 organiza un Estado descentralizado en comunidades autónomas, cuyas competencias e identidades generan debates políticos.", "La Ley de Memoria Histórica de 2007 y la Ley de Memoria Democrática de 2022 muestran que continúa el debate sobre las víctimas y las huellas del franquismo."]
    },
    dates: [{ date: "1982", fr: "alternance politique", es: "alternancia política" }, { date: "1986", fr: "entrée dans la CEE", es: "ingreso en la CEE" }, { date: "2002", fr: "mise en circulation de l'euro", es: "entrada en circulación del euro" }, { date: "2022", fr: "loi de mémoire démocratique", es: "Ley de Memoria Democrática" }],
    takeaway: { fr: "La démocratisation espagnole se comprend dans la durée : institutions, autonomies, intégration européenne et mémoire collective restent liés.", es: "La democratización española se entiende a largo plazo: instituciones, autonomías, integración europea y memoria colectiva siguen vinculadas." },
    question: { fr: "Quels défis accompagnent la consolidation de la démocratie espagnole ?", es: "¿Qué retos acompañan la consolidación de la democracia española?" },
    answer: { fr: "La consolidation institutionnelle, l'équilibre entre l'État et les autonomies, les transformations sociales et le traitement public du passé dictatorial.", es: "La consolidación institucional, el equilibrio entre el Estado y las autonomías, los cambios sociales y el tratamiento público del pasado dictatorial." }
  },
  {
    id: "post-cold-war",
    subject: "history",
    title: { fr: "Le monde depuis la fin de la guerre froide", es: "El mundo desde el final de la Guerra Fría" },
    subtitle: { fr: "Puissance américaine, nouveaux acteurs et conflits", es: "Poder estadounidense, nuevos actores y conflictos" },
    tags: { fr: ["Depuis 1991", "Géopolitique"], es: ["Desde 1991", "Geopolítica"] },
    lead: {
      fr: "La disparition de l'URSS met fin à la bipolarité, sans instaurer une paix durable. Les États-Unis dominent un temps l'ordre mondial, tandis que de nouvelles puissances s'affirment et que les conflits changent de formes.",
      es: "La desaparición de la URSS pone fin a la bipolaridad, pero no establece una paz duradera. Estados Unidos domina durante un tiempo el orden mundial, mientras surgen nuevas potencias y cambian las formas de conflicto."
    },
    facts: {
      fr: ["La disparition de l'URSS en 1991 transforme les équilibres ; les États-Unis disposent alors d'une prépondérance militaire et diplomatique.", "La mondialisation renforce les interdépendances, mais les crises, les guerres et les attentats du 11 septembre 2001 rappellent les fragilités de l'ordre international.", "La Chine devient un acteur économique et stratégique majeur ; d'autres puissances et organisations régionales contribuent à un monde plus multipolaire.", "Les conflits contemporains mêlent guerres interétatiques, guerres civiles, terrorisme, cybermenaces et interventions internationales."],
      es: ["La desaparición de la URSS en 1991 transforma los equilibrios; Estados Unidos adquiere entonces una gran preponderancia militar y diplomática.", "La globalización refuerza las interdependencias, pero las crisis, las guerras y los atentados del 11 de septiembre de 2001 muestran la fragilidad del orden internacional.", "China se convierte en un actor económico y estratégico de primer plano; otras potencias y organizaciones regionales contribuyen a un mundo más multipolar.", "Los conflictos actuales combinan guerras entre Estados, guerras civiles, terrorismo, amenazas cibernéticas e intervenciones internacionales."]
    },
    dates: [{ date: "1991", fr: "disparition de l'URSS", es: "desaparición de la URSS" }, { date: "2001", fr: "attentats du 11 septembre", es: "atentados del 11 de septiembre" }, { date: "XXIe s.", fr: "affirmation de nouvelles puissances", es: "afirmación de nuevas potencias" }],
    takeaway: { fr: "La fin de la guerre froide transforme les rapports de force mais ne supprime pas les rivalités : le monde devient plus interdépendant et plus complexe.", es: "El final de la Guerra Fría transforma las relaciones de poder, pero no elimina las rivalidades: el mundo se vuelve más interdependiente y complejo." },
    question: { fr: "Pourquoi la fin de la guerre froide ne signifie-t-elle pas la fin des conflits ?", es: "¿Por qué el final de la Guerra Fría no significa el final de los conflictos?" },
    answer: { fr: "Les rivalités de puissance persistent et de nouveaux acteurs, enjeux et formes de violence apparaissent dans un ordre international en recomposition.", es: "Persisten las rivalidades de poder y aparecen nuevos actores, retos y formas de violencia en un orden internacional en transformación." }
  },
  {
    id: "france-europe-since-1989",
    subject: "history",
    title: { fr: "La France et l'Europe depuis 1989", es: "Francia y Europa desde 1989" },
    subtitle: { fr: "Approfondissement européen et nouveaux débats", es: "Profundización europea y nuevos debates" },
    tags: { fr: ["Depuis 1989", "Union européenne"], es: ["Desde 1989", "Unión Europea"] },
    lead: {
      fr: "Depuis la fin de la guerre froide, la France participe à l'approfondissement et à l'élargissement de l'Union européenne. Cette construction accompagne des mutations politiques et économiques tout en suscitant des débats sur la souveraineté, les frontières et les solidarités.",
      es: "Desde el final de la Guerra Fría, Francia participa en la profundización y ampliación de la Unión Europea. Esta construcción acompaña cambios políticos y económicos y suscita debates sobre soberanía, fronteras y solidaridad."
    },
    facts: {
      fr: ["Le traité de Maastricht (1992) crée l'Union européenne et prévoit une citoyenneté européenne ainsi qu'une coopération renforcée.", "Les élargissements de 2004 et 2007 intègrent plusieurs pays d'Europe centrale et orientale ; l'Union compte aujourd'hui 27 États membres.", "La monnaie unique est lancée en 1999 pour les marchés financiers et mise en circulation en 2002 dans les pays participants.", "Le Brexit, les crises économiques et les débats migratoires interrogent les limites de l'intégration et la capacité des États à agir ensemble."],
      es: ["El Tratado de Maastricht (1992) crea la Unión Europea y establece una ciudadanía europea y una cooperación reforzada.", "Las ampliaciones de 2004 y 2007 incorporan varios países de Europa central y oriental; hoy la Unión cuenta con 27 Estados miembros.", "La moneda única se introduce en 1999 para los mercados financieros y entra en circulación en 2002 en los países participantes.", "El Brexit, las crisis económicas y los debates migratorios cuestionan los límites de la integración y la capacidad de los Estados para actuar juntos."]
    },
    dates: [{ date: "1992", fr: "traité de Maastricht", es: "Tratado de Maastricht" }, { date: "2002", fr: "mise en circulation de l'euro", es: "entrada en circulación del euro" }, { date: "2004–07", fr: "élargissements à l'Est", es: "ampliaciones hacia el Este" }, { date: "2020", fr: "sortie effective du Royaume-Uni", es: "salida efectiva del Reino Unido" }],
    takeaway: { fr: "L'Union européenne est un projet évolutif : elle organise des politiques communes, sans faire disparaître les intérêts nationaux ni les désaccords.", es: "La Unión Europea es un proyecto en evolución: organiza políticas comunes, pero no elimina los intereses nacionales ni los desacuerdos." },
    question: { fr: "Comment la construction européenne a-t-elle changé depuis 1989 ?", es: "¿Cómo ha cambiado la construcción europea desde 1989?" },
    answer: { fr: "Elle s'est approfondie avec l'Union et l'euro, et élargie à de nouveaux États, tout en faisant face aux crises et aux débats sur son avenir.", es: "Se ha profundizado con la Unión y el euro, y se ha ampliado a nuevos Estados, mientras afronta crisis y debates sobre su futuro." }
  },
  {
    id: "globalization-flows",
    subject: "geography",
    number: "06",
    title: { fr: "La mondialisation en fonctionnement", es: "La globalización en funcionamiento" },
    subtitle: { fr: "Des flux qui relient le monde", es: "Flujos que conectan el mundo" },
    tags: { fr: ["Flux", "Réseaux"], es: ["Flujos", "Redes"] },
    lead: {
      fr: "La mondialisation désigne la mise en relation croissante des territoires par des flux de marchandises, de capitaux, d'informations et de personnes. Ces échanges s'appuient sur des réseaux et des acteurs, mais ne profitent pas partout de la même façon.",
      es: "La globalización es la creciente interconexión de los territorios mediante flujos de mercancías, capitales, información y personas. Estos intercambios se apoyan en redes y actores, pero no benefician a todos por igual."
    },
    facts: {
      fr: ["Les firmes transnationales organisent des chaînes de production à l'échelle mondiale ; les États fixent les règles, investissent et cherchent à attirer les activités.", "Les grands ports, aéroports, métropoles et câbles sous-marins sont des nœuds essentiels des réseaux mondiaux.", "La conteneurisation et les technologies numériques accélèrent les échanges et rapprochent les marchés.", "Les flux sont sélectifs : les territoires bien connectés concentrent davantage d'activités, tandis que d'autres restent en marge."],
      es: ["Las empresas transnacionales organizan cadenas de producción mundiales; los Estados establecen normas, invierten e intentan atraer actividades.", "Los grandes puertos, aeropuertos, metrópolis y cables submarinos son nodos esenciales de las redes mundiales.", "La contenerización y las tecnologías digitales aceleran los intercambios y acercan los mercados.", "Los flujos son selectivos: los territorios bien conectados concentran más actividades, mientras otros quedan al margen."]
    },
    dates: [{ date: "1970–", fr: "accélération des échanges mondiaux", es: "aceleración de los intercambios mundiales" }, { date: "XXIe s.", fr: "essor des réseaux numériques", es: "expansión de las redes digitales" }],
    takeaway: { fr: "La mondialisation n'efface pas les territoires : elle les met en réseau et renforce souvent les écarts entre les espaces centraux, intégrés et périphériques.", es: "La globalización no borra los territorios: los conecta en red y suele aumentar las diferencias entre espacios centrales, integrados y periféricos." },
    question: { fr: "Pourquoi les flux mondiaux ne se répartissent-ils pas uniformément ?", es: "¿Por qué los flujos mundiales no se distribuyen de manera uniforme?" },
    answer: { fr: "Ils privilégient les territoires qui disposent d'infrastructures, de capitaux, de main-d'œuvre qualifiée et d'une bonne accessibilité.", es: "Favorecen los territorios con infraestructuras, capital, mano de obra cualificada y buena accesibilidad." }
  },
  {
    id: "global-actors",
    subject: "geography",
    number: "07",
    title: { fr: "Les territoires dans la mondialisation", es: "Los territorios en la globalización" },
    subtitle: { fr: "Centres, périphéries et recompositions", es: "Centros, periferias y cambios" },
    tags: { fr: ["Métropolisation", "Inégalités"], es: ["Metropolización", "Desigualdades"] },
    lead: {
      fr: "La mondialisation hiérarchise les territoires. Les grandes métropoles concentrent les fonctions de commandement, tandis que les espaces productifs se recomposent et que certains territoires connaissent une intégration plus fragile.",
      es: "La globalización jerarquiza los territorios. Las grandes metrópolis concentran funciones de dirección, mientras los espacios productivos se reorganizan y algunos territorios experimentan una integración más frágil."
    },
    facts: {
      fr: ["La métropolisation concentre population, emplois qualifiés, sièges sociaux, recherche et services de haut niveau dans les grandes villes.", "Les littoraux et les interfaces — zones de contact entre réseaux — attirent ports, industries et infrastructures.", "Les activités se relocalisent ou se délocalisent selon les coûts, les compétences, les marchés et les choix politiques.", "Les écarts de richesse existent entre pays mais aussi à l'intérieur des États, entre métropoles, petites villes et espaces ruraux."],
      es: ["La metropolización concentra población, empleo cualificado, sedes empresariales, investigación y servicios avanzados en las grandes ciudades.", "Las zonas litorales y las interfaces —espacios de conexión entre redes— atraen puertos, industrias e infraestructuras.", "Las actividades se relocalizan o deslocalizan según los costes, las competencias, los mercados y las decisiones políticas.", "Las diferencias de riqueza existen entre países, pero también dentro de los Estados: entre metrópolis, ciudades pequeñas y espacios rurales."]
    },
    dates: [{ date: "Métropole", fr: "ville qui concentre les fonctions de commandement", es: "ciudad que concentra funciones de dirección" }, { date: "Interface", fr: "espace de contact et d'échanges entre territoires", es: "espacio de contacto e intercambios entre territorios" }],
    takeaway: { fr: "Les territoires ne sont pas seulement en concurrence : ils sont aussi en réseau. Leur place dépend de leur accessibilité, de leurs fonctions et de leurs choix d'aménagement.", es: "Los territorios no solo compiten: también se conectan en red. Su posición depende de la accesibilidad, las funciones y las decisiones de ordenación." },
    question: { fr: "Comment la métropolisation transforme-t-elle les territoires ?", es: "¿Cómo transforma la metropolización los territorios?" },
    answer: { fr: "Elle renforce la concentration des habitants et des activités stratégiques dans les grandes villes et peut accentuer les écarts avec les espaces moins connectés.", es: "Refuerza la concentración de población y actividades estratégicas en las grandes ciudades y puede aumentar las diferencias con los espacios menos conectados." }
  },
  {
    id: "seas-oceans-globalization",
    subject: "geography",
    title: { fr: "Mers et océans au cœur de la mondialisation", es: "Mares y océanos en el corazón de la globalización" },
    subtitle: { fr: "Routes, ressources, rivalités et puissance maritime", es: "Rutas, recursos, rivalidades y poder marítimo" },
    tags: { fr: ["Mondialisation", "Droit maritime", "France"], es: ["Globalización", "Derecho marítimo", "Francia"] },
    diagrams: [
      {
        id: "maritime-functions",
        type: "flow",
        title: { fr: "Pourquoi les mers sont-elles stratégiques ?", es: "¿Por qué son estratégicos los mares?" },
        prompt: { fr: "Complète les fonctions qui relient les espaces maritimes à la mondialisation.", es: "Completa las funciones que conectan los espacios marítimos con la globalización." },
        hub: { fr: "MERS ET OCÉANS", es: "MARES Y OCÉANOS" },
        nodes: [
          { label: { fr: "Marchandises", es: "Mercancías" }, answer: { fr: "Routes maritimes, grands ports et détroits concentrent les échanges mondiaux.", es: "Las rutas marítimas, los grandes puertos y los estrechos concentran los intercambios mundiales." } },
          { label: { fr: "Informations", es: "Información" }, answer: { fr: "Les câbles sous-marins acheminent l'essentiel des communications numériques intercontinentales.", es: "Los cables submarinos transportan la mayor parte de las comunicaciones digitales intercontinentales." } },
          { label: { fr: "Ressources", es: "Recursos" }, answer: { fr: "Pêche, hydrocarbures, minerais et énergies marines attirent entreprises et États.", es: "La pesca, los hidrocarburos, los minerales y las energías marinas atraen a empresas y Estados." } },
          { label: { fr: "Puissance et inégalités", es: "Poder y desigualdades" }, answer: { fr: "Le contrôle des flux et des ressources favorise les puissances établies, tandis que de nouveaux acteurs comme la Chine s'affirment.", es: "El control de los flujos y los recursos favorece a las potencias establecidas, mientras se afirman nuevos actores como China." } }
        ]
      },
      {
        id: "maritime-zones",
        type: "zones",
        title: { fr: "Territorialiser la mer : qui a quels droits ?", es: "Territorializar el mar: ¿quién tiene qué derechos?" },
        prompt: { fr: "Replace les zones et distingue souveraineté, droits sur les ressources et libertés de navigation.", es: "Identifica las zonas y distingue soberanía, derechos sobre los recursos y libertades de navegación." },
        note: { fr: "Distances mesurées depuis les lignes de base. La zone contiguë se situe dans l'étendue de la ZEE ; ce schéma n'est pas à l'échelle.", es: "Distancias medidas desde las líneas de base. La zona contigua se encuentra dentro de la extensión de la ZEE; el esquema no está a escala." },
        zones: [
          { range: { fr: "Jusqu'à 12 milles nautiques", es: "Hasta 12 millas náuticas" }, label: { fr: "Mer territoriale", es: "Mar territorial" }, answer: { fr: "Souveraineté de l'État côtier, sous réserve du passage inoffensif des navires étrangers.", es: "Soberanía del Estado ribereño, con el derecho de paso inocente de los buques extranjeros." } },
          { range: { fr: "Jusqu'à 24 milles nautiques", es: "Hasta 24 millas náuticas" }, label: { fr: "Zone contiguë", es: "Zona contigua" }, answer: { fr: "Contrôles limités pour prévenir ou sanctionner certaines infractions ; ce n'est pas une souveraineté complète.", es: "Controles limitados para prevenir o sancionar ciertas infracciones; no supone soberanía plena." } },
          { range: { fr: "Jusqu'à 200 milles nautiques", es: "Hasta 200 millas náuticas" }, label: { fr: "Zone économique exclusive (ZEE)", es: "Zona económica exclusiva (ZEE)" }, answer: { fr: "Droits souverains sur les ressources ; les autres États conservent notamment la liberté de navigation et de survol.", es: "Derechos soberanos sobre los recursos; los demás Estados conservan, entre otras, la libertad de navegación y sobrevuelo." } },
          { range: { fr: "Au-delà de 200 milles, sous conditions", es: "Más allá de 200 millas, bajo ciertas condiciones" }, label: { fr: "Plateau continental", es: "Plataforma continental" }, answer: { fr: "Droits sur les ressources du fond et du subsuelo ; cela n'étend pas la ZEE ni la souveraineté sur les eaux.", es: "Derechos sobre los recursos del lecho y subsuelo; no amplía la ZEE ni la soberanía sobre las aguas." } }
        ]
      },
      {
        id: "maritime-routes",
        type: "routes",
        title: { fr: "Routes maritimes et points de passage", es: "Rutas marítimas y pasos estratégicos" },
        prompt: { fr: "Retrouve les grands axes et les passages qui concentrent les flux et les tensions.", es: "Identifica las grandes rutas y los pasos que concentran flujos y tensiones." },
        routes: [
          {
            label: { fr: "Relier les pôles d'Asie orientale et d'Europe", es: "Conectar los centros de Asia oriental y Europa" },
            nodes: [
              { fr: "Ports d'Asie orientale", es: "Puertos de Asia oriental" },
              { fr: "Détroit de Malacca", es: "Estrecho de Malaca" },
              { fr: "Océan Indien", es: "Océano Índico" },
              { fr: "Bab el-Mandeb et canal de Suez", es: "Bab el-Mandeb y canal de Suez" },
              { fr: "Méditerranée et ports européens", es: "Mediterráneo y puertos europeos" }
            ]
          },
          {
            label: { fr: "Acheminer les hydrocarbures du Golfe", es: "Transportar hidrocarburos del Golfo" },
            nodes: [
              { fr: "Golfe Persique", es: "Golfo Pérsico" },
              { fr: "Détroit d'Ormuz", es: "Estrecho de Ormuz" },
              { fr: "Océan Indien", es: "Océano Índico" },
              { fr: "Marchés asiatiques et mondiaux", es: "Mercados asiáticos y mundiales" }
            ]
          },
          {
            label: { fr: "Connecter les façades par le canal de Panama", es: "Conectar fachadas por el canal de Panamá" },
            nodes: [
              { fr: "Océan Pacifique", es: "Océano Pacífico" },
              { fr: "Canal de Panama", es: "Canal de Panamá" },
              { fr: "Océan Atlantique", es: "Océano Atlántico" },
              { fr: "Façades des Amériques et d'Europe", es: "Fachadas de América y Europa" }
            ]
          }
        ],
        issueLabel: { fr: "Rivalités et vulnérabilités", es: "Rivalidades y vulnerabilidades" },
        issue: { fr: "Mer de Chine méridionale, piraterie autour de la Somalie et du golfe d'Aden, revendications en Arctique ; détroits, canaux et câbles sont des points sensibles.", es: "Mar de China Meridional, piratería frente a Somalia y en el golfo de Adén, reivindicaciones en el Ártico; estrechos, canales y cables son puntos vulnerables." }
      }
    ],
    lead: {
      fr: "Les mers et les océans sont des espaces essentiels aux échanges de marchandises et d'informations, mais aussi des réserves de ressources et des espaces de souveraineté disputés. Leur contrôle révèle les inégalités de la mondialisation et oblige les États à négocier des règles communes.",
      es: "Los mares y océanos son espacios esenciales para el intercambio de mercancías e información, pero también reservas de recursos y espacios de soberanía disputados. Su control refleja las desigualdades de la globalización y obliga a los Estados a negociar normas comunes."
    },
    facts: {
      fr: ["Trafic de marchandises : la mondialisation repose sur des routes maritimes reliant ports, façades et grandes régions productives. Des passages étroits — Suez, Panama, Malacca, Gibraltar, Ormuz ou Bab el-Mandeb — concentrent les flux et constituent des points de vulnérabilité.", "Étude de cas CMA CGM : ce groupe de transport maritime, dont le siège est à Marseille, relie des ports mondiaux par ses services de porte-conteneurs et ses activités logistiques. Il illustre le rôle des firmes transnationales dans l'organisation des échanges, mais aussi la concentration des flux entre quelques grands acteurs.", "Circulation de l'information : les câbles sous-marins acheminent l'essentiel des communications numériques intercontinentales. Ils sont des infrastructures stratégiques, sensibles aux accidents, aux tensions et aux enjeux de sécurité.", "Ressources marines : pêche, hydrocarbures offshore, minerais des grands fonds et énergies marines attirent les États et les entreprises. Leur exploitation nécessite des capitaux et des technologies avancées, souvent détenus par des puissances et des firmes transnationales ; la Chine s'affirme aussi comme un acteur majeur.", "Droit de la mer : les conventions de Genève de 1958 puis la Convention de Montego Bay, adoptée en 1982, encadrent les usages de l'océan et cherchent à concilier liberté de navigation, revendications des États et accès aux ressources.", "Zones maritimes : la mer territoriale s'étend jusqu'à 12 milles nautiques ; la zone contiguë peut aller jusqu'à 24 milles et l'État y exerce des contrôles limités. Dans la ZEE, jusqu'à 200 milles nautiques des lignes de base, l'État côtier détient des droits souverains sur les ressources, sans posséder toutes les libertés de navigation. Le plateau continental peut, sous conditions, s'étendre au-delà de 200 milles.", "La territorialisation crée des tensions lorsque les revendications se chevauchent. En mer de Chine méridionale, les revendications sur les Paracels, les Spratleys et le récif de Scarborough opposent notamment la Chine à plusieurs États riverains ; en Arctique, les États cherchent aussi à faire valoir leurs droits sur les fonds marins. Le drapeau russe planté en 2007 au pôle Nord est un geste symbolique, pas une attribution juridique de souveraineté.", "La piraterie et la pêche illégale prospèrent dans certains espaces où la surveillance est faible. Après l'effondrement de l'État somalien en 1991, des navires étrangers ont exploité les riches zones de pêche somaliennes ; le pillage des ressources et l'insécurité se sont développés dans un contexte de crise, sans justifier les attaques de piraterie. Des règles et coopérations internationales tentent de protéger les espaces maritimes.", "La France est une puissance maritime grâce à ses territoires ultramarins répartis dans plusieurs océans. Les documents du cours la présentent comme la deuxième ZEE mondiale, avec environ 11 millions de km² : cette présence lui donne un vaste domaine maritime et une capacité d'action mondiale.", "Selon le classement et les données de 2019 cités en cours, la marine française est septième par tonnage (environ 281 000 tonnes et 87 navires). Les ports français restent en concurrence avec les grands ports européens : le tonnage cumulé de Marseille, du Havre et de Dunkerque atteint 224 millions de tonnes en 2017, un niveau comparable à celui d'Anvers dans le document étudié.", "La puissance économique est aussi fragile : entre 1995 et 2015, le nombre de bateaux de pêche français de 12 à 24 mètres passe, selon le cours, d'environ 1 400 à 800. Des revendications sur Mayotte, Tromelin ou Clipperton sont contestées ; les eaux françaises abritent par ailleurs 71 des 120 espèces de mammifères marins recensées dans le document. La protection de cette biodiversité est donc un enjeu majeur."],
      es: ["Tráfico de mercancías: la globalización depende de rutas marítimas que conectan puertos, fachadas y grandes regiones productivas. Pasos estrechos —Suez, Panamá, Malaca, Gibraltar, Ormuz o Bab el-Mandeb— concentran flujos y constituyen puntos vulnerables.", "Estudio de caso CMA CGM: este grupo de transporte marítimo, con sede en Marsella, conecta puertos mundiales mediante sus servicios de portacontenedores y sus actividades logísticas. Ilustra el papel de las empresas transnacionales en la organización de los intercambios, pero también la concentración de los flujos en unos pocos actores.", "Circulación de la información: los cables submarinos transportan la mayor parte de las comunicaciones digitales intercontinentales. Son infraestructuras estratégicas, expuestas a accidentes, tensiones y retos de seguridad.", "Recursos marinos: la pesca, los hidrocarburos offshore, los minerales de los fondos marinos y las energías marinas atraen a Estados y empresas. Su explotación requiere capital y tecnologías avanzadas, a menudo en manos de potencias y empresas transnacionales; China también se afirma como actor importante.", "Derecho del mar: las convenciones de Ginebra de 1958 y, posteriormente, la Convención de Montego Bay, adoptada en 1982, regulan los usos del océano e intentan conciliar la libertad de navegación, las reivindicaciones de los Estados y el acceso a los recursos.", "Zonas marítimas: el mar territorial llega hasta 12 millas náuticas; la zona contigua puede alcanzar 24 millas y permite al Estado ejercer controles limitados. En la ZEE, hasta 200 millas náuticas desde las líneas de base, el Estado ribereño posee derechos soberanos sobre los recursos, pero no todas las libertades de navegación. La plataforma continental puede prolongarse más allá de las 200 millas si se cumplen ciertas condiciones.", "La territorialización provoca tensiones cuando se solapan las reivindicaciones. En el mar de China Meridional, las disputas por las Paracelso, las Spratly y el arrecife de Scarborough enfrentan, entre otros, a China con varios Estados ribereños; en el Ártico, los Estados también defienden sus derechos sobre los fondos marinos. La bandera rusa plantada en el Polo Norte en 2007 fue un gesto simbólico, no una atribución jurídica de soberanía.", "La piratería y la pesca ilegal prosperan en algunos espacios donde la vigilancia es débil. Tras el derrumbe del Estado somalí en 1991, barcos extranjeros explotaron las ricas zonas pesqueras de Somalia; el saqueo de recursos y la inseguridad se desarrollaron en un contexto de crisis, sin justificar los ataques piratas. Las normas y la cooperación internacional intentan proteger los espacios marítimos.", "Francia es una potencia marítima gracias a sus territorios de ultramar repartidos por varios océanos. Los documentos del curso la presentan como la segunda ZEE del mundo, con unos 11 millones de km²: esta presencia le proporciona un amplio espacio marítimo y capacidad de actuación mundial.", "Según el ranking y los datos de 2019 citados en clase, la marina francesa ocupa el séptimo puesto por tonelaje (unos 281 000 toneladas y 87 buques). Los puertos franceses compiten con los grandes puertos europeos: en el documento estudiado, el tonelaje acumulado de Marsella, Le Havre y Dunkerque alcanza 224 millones de toneladas en 2017, un nivel comparable al de Amberes.", "La potencia económica también es frágil: entre 1995 y 2015, el número de barcos pesqueros franceses de 12 a 24 metros pasa, según el curso, de unos 1 400 a 800. Se disputan reivindicaciones sobre Mayotte, Tromelin o Clipperton; además, las aguas francesas albergan 71 de las 120 especies de mamíferos marinos identificadas en el documento. Proteger esta biodiversidad es, por tanto, un reto fundamental."]
    },
    extraFacts: {
      fr: [
        "Exploiter les ressources maritimes exige une forte maîtrise technologique. Les secteurs concernés sont souvent contrôlés par des firmes transnationales établies dans les pays développés, qui disposent des capitaux et du savoir-faire nécessaires.",
        "Le contrôle des routes de marchandises, des câbles sous-marins et des ressources reflète les inégalités de la mondialisation : il renforce les puissances déjà établies, tandis que de nouveaux acteurs comme la Chine s'affirment."
      ],
      es: [
        "La explotación de los recursos marítimos exige un alto dominio tecnológico. Los sectores implicados suelen estar controlados por empresas transnacionales de países desarrollados, que disponen del capital y los conocimientos necesarios.",
        "El control de las rutas comerciales, los cables submarinos y los recursos refleja las desigualdades de la globalización: refuerza a las potencias establecidas, mientras se afirman nuevos actores como China."
      ]
    },
    dates: [{ date: "1958", fr: "conventions de Genève sur le droit de la mer", es: "convenciones de Ginebra sobre el derecho del mar" }, { date: "1982", fr: "adoption de la Convention de Montego Bay", es: "adopción de la Convención de Montego Bay" }, { date: "1991", fr: "effondrement de l'État somalien", es: "derrumbe del Estado somalí" }, { date: "2007", fr: "geste symbolique russe au pôle Nord", es: "gesto simbólico ruso en el Polo Norte" }, { date: "1995–2015", fr: "recul de la flotte de pêche française (données du cours)", es: "retroceso de la flota pesquera francesa (datos del curso)" }, { date: "2017–2019", fr: "repères de tonnage portuaire et naval cités dans les documents", es: "datos de tonelaje portuario y naval citados en los documentos" }, { date: "À retenir", fr: "12 milles : mer territoriale · 24 : zone contiguë · 200 : ZEE", es: "12 millas: mar territorial · 24: zona contigua · 200: ZEE" }],
    takeaway: { fr: "Les océans sont à la fois des autoroutes de la mondialisation, des réserves convoitées et des espaces réglementés. Leur importance stratégique met en évidence des rapports de force, mais aussi le besoin de coopération et de protection des milieux.", es: "Los océanos son a la vez autopistas de la globalización, reservas codiciadas y espacios regulados. Su importancia estratégica revela relaciones de poder, pero también la necesidad de cooperar y proteger los ecosistemas." },
    question: { fr: "Pourquoi les mers et les océans sont-ils des espaces stratégiques pour la mondialisation ?", es: "¿Por qué son los mares y océanos espacios estratégicos para la globalización?" },
    answer: { fr: "Ils concentrent les routes de marchandises et les câbles d'information, fournissent des ressources et font l'objet de droits et de revendications. Leur contrôle révèle des inégalités et des rivalités ; le droit de la mer et la coopération cherchent à les encadrer.", es: "Concentran rutas de mercancías y cables de información, proporcionan recursos y son objeto de derechos y reivindicaciones. Su control revela desigualdades y rivalidades; el derecho del mar y la cooperación intentan regularlo." }
  },
  {
    id: "eu-territories",
    subject: "geography",
    number: "08",
    title: { fr: "L'Union européenne : territoires et cohésion", es: "La Unión Europea: territorios y cohesión" },
    subtitle: { fr: "Réduire les écarts, relier les régions", es: "Reducir diferencias, conectar regiones" },
    tags: { fr: ["Cohésion", "Aménagement"], es: ["Cohesión", "Ordenación"] },
    lead: {
      fr: "L'Union européenne est un espace de coopération et d'échanges, mais ses régions sont très diverses. Les politiques de cohésion et les réseaux cherchent à limiter les déséquilibres et à renforcer l'intégration.",
      es: "La Unión Europea es un espacio de cooperación e intercambios, pero sus regiones son muy diversas. Las políticas de cohesión y las redes intentan reducir los desequilibrios y reforzar la integración."
    },
    facts: {
      fr: ["Le marché unique facilite la circulation des biens, des services, des capitaux et des personnes entre États membres.", "Les fonds européens soutiennent des projets de développement et les régions moins favorisées afin de renforcer la cohésion territoriale.", "Les grandes métropoles et le centre de l'Europe concentrent une part importante des activités et des réseaux ; les périphéries sont inégalement connectées.", "Les politiques de transport et les corridors européens cherchent à relier les territoires, tout en soulevant des enjeux environnementaux et sociaux."],
      es: ["El mercado único facilita la circulación de bienes, servicios, capitales y personas entre los Estados miembros.", "Los fondos europeos apoyan proyectos de desarrollo y a las regiones menos favorecidas para reforzar la cohesión territorial.", "Las grandes metrópolis y el centro de Europa concentran buena parte de las actividades y redes; las periferias están conectadas de forma desigual.", "Las políticas de transporte y los corredores europeos buscan conectar los territorios, pero plantean retos ambientales y sociales."]
    },
    dates: [{ date: "1986", fr: "Acte unique européen : marché intérieur", es: "Acta Única Europea: mercado interior" }, { date: "Depuis 1988", fr: "développement de la politique de cohésion", es: "desarrollo de la política de cohesión" }],
    takeaway: { fr: "L'Union organise des solidarités territoriales, mais les politiques communes ne suppriment pas les écarts : l'accessibilité et le dynamisme des régions restent contrastés.", es: "La Unión organiza solidaridades territoriales, pero las políticas comunes no eliminan las diferencias: la accesibilidad y el dinamismo regional siguen siendo desiguales." },
    question: { fr: "Comment l'Union européenne tente-t-elle de réduire les inégalités entre régions ?", es: "¿Cómo intenta la Unión Europea reducir las desigualdades entre regiones?" },
    answer: { fr: "Par des fonds de cohésion et des politiques d'aménagement et de transport qui soutiennent les régions en difficulté et améliorent les connexions.", es: "Mediante fondos de cohesión y políticas de ordenación y transporte que apoyan a las regiones desfavorecidas y mejoran las conexiones." }
  },
  {
    id: "france-spain-geography",
    subject: "geography",
    number: "09",
    title: { fr: "La France et l'Espagne en Europe", es: "Francia y España en Europa" },
    subtitle: { fr: "Deux voisins, des territoires connectés", es: "Dos vecinos, territorios conectados" },
    tags: { fr: ["France–Espagne", "Frontière"], es: ["Francia–España", "Frontera"] },
    lead: {
      fr: "La France et l'Espagne partagent une frontière, des échanges et des enjeux d'aménagement. Leur situation européenne commune n'efface pas les différences de relief, de peuplement et d'organisation territoriale.",
      es: "Francia y España comparten frontera, intercambios y retos de ordenación. Su pertenencia común a Europa no borra las diferencias de relieve, población y organización territorial."
    },
    facts: {
      fr: ["Les Pyrénées sont à la fois une frontière naturelle et un espace de passage, de coopération et d'échanges transfrontaliers.", "Les grands axes relient les métropoles et les façades maritimes ; les réseaux ferroviaires et routiers structurent l'intégration.", "La France et l'Espagne sont organisées de manière décentralisée, mais leurs systèmes régionaux et leurs compétences ne sont pas identiques.", "Les espaces littoraux, métropolitains et touristiques connaissent des pressions d'aménagement : mobilités, logement, eau, protection des milieux."],
      es: ["Los Pirineos son a la vez una frontera natural y un espacio de paso, cooperación e intercambios transfronterizos.", "Los grandes ejes conectan metrópolis y fachadas marítimas; las redes ferroviarias y viarias estructuran la integración.", "Francia y España tienen una organización descentralizada, pero sus sistemas regionales y competencias no son idénticos.", "Los litorales, las metrópolis y los espacios turísticos afrontan retos de ordenación: movilidad, vivienda, agua y protección ambiental."]
    },
    dates: [{ date: "1986", fr: "France et Espagne membres de la CEE", es: "Francia y España ingresan en la CEE" }, { date: "Pyrénées", fr: "frontière et espace de coopération", es: "frontera y espacio de cooperación" }],
    takeaway: { fr: "L'intégration européenne renforce les liens franco-espagnols, mais les territoires doivent concilier connexions, développement local et protection des milieux.", es: "La integración europea refuerza los vínculos franco-españoles, pero los territorios deben conciliar conectividad, desarrollo local y protección ambiental." },
    question: { fr: "En quoi la frontière franco-espagnole est-elle aussi un espace de coopération ?", es: "¿Por qué la frontera franco-española es también un espacio de cooperación?" },
    answer: { fr: "Les infrastructures, les échanges quotidiens et les projets transfrontaliers en font un lieu de connexion, malgré les contraintes du relief.", es: "Las infraestructuras, los intercambios cotidianos y los proyectos transfronterizos la convierten en un espacio de conexión, pese a las limitaciones del relieve." }
  },
  {
    id: "urbanisation-metropolisation",
    subject: "geography",
    title: { fr: "Urbanisation et métropolisation", es: "Urbanización y metropolización" },
    subtitle: { fr: "Des villes qui concentrent et recomposent les territoires", es: "Ciudades que concentran y reorganizan los territorios" },
    tags: { fr: ["Villes", "Mobilités"], es: ["Ciudades", "Movilidad"] },
    lead: {
      fr: "L'urbanisation augmente la part de la population vivant en ville, tandis que la métropolisation concentre les fonctions de commandement dans les plus grandes agglomérations. Ces dynamiques transforment les centres, les périphéries et les mobilités quotidiennes.",
      es: "La urbanización aumenta la proporción de población que vive en ciudades, mientras la metropolización concentra las funciones de dirección en las mayores aglomeraciones. Estas dinámicas transforman centros, periferias y desplazamientos cotidianos."
    },
    facts: {
      fr: ["Une métropole concentre des emplois qualifiés, des services supérieurs, des universités, des centres de décision et des réseaux de transport.", "L'étalement urbain étend la ville sur les espaces périurbains et augmente souvent les distances domicile-travail.", "Les métropoles attirent populations et investissements, mais connaissent aussi des inégalités d'accès au logement, aux services et aux transports.", "Les politiques urbaines cherchent à limiter la congestion et l'artificialisation, à rénover les quartiers et à rendre les mobilités plus durables."],
      es: ["Una metrópoli concentra empleos cualificados, servicios avanzados, universidades, centros de decisión y redes de transporte.", "La expansión urbana extiende la ciudad hacia espacios periurbanos y suele aumentar las distancias entre vivienda y trabajo.", "Las metrópolis atraen población e inversiones, pero también presentan desigualdades de acceso a la vivienda, los servicios y el transporte.", "Las políticas urbanas intentan reducir la congestión y la artificialización, renovar barrios y hacer más sostenible la movilidad."]
    },
    dates: [{ date: "Urbanisation", fr: "croissance de la population urbaine", es: "crecimiento de la población urbana" }, { date: "Métropolisation", fr: "concentration des fonctions stratégiques", es: "concentración de funciones estratégicas" }, { date: "Périurbanisation", fr: "extension des espaces urbains vers les marges", es: "expansión urbana hacia las periferias" }],
    takeaway: { fr: "La ville est un espace de concentration et de contrastes : analyser les mobilités, les fonctions et les inégalités évite de la réduire à son centre.", es: "La ciudad es un espacio de concentración y contrastes: analizar movilidad, funciones y desigualdades evita reducirla a su centro." },
    question: { fr: "Comment la métropolisation transforme-t-elle les espaces urbains et leurs périphéries ?", es: "¿Cómo transforma la metropolización los espacios urbanos y sus periferias?" },
    answer: { fr: "Elle concentre les activités stratégiques dans les grandes agglomérations, étend les espaces périurbains et accentue les enjeux de mobilité et d'inégalités.", es: "Concentra actividades estratégicas en las grandes aglomeraciones, amplía los espacios periurbanos y aumenta los retos de movilidad y desigualdad." }
  },
  {
    id: "resources-sustainability",
    subject: "geography",
    title: { fr: "Ressources, environnement et développement durable", es: "Recursos, medioambiente y desarrollo sostenible" },
    subtitle: { fr: "Gérer les ressources sans épuiser les milieux", es: "Gestionar los recursos sin agotar los medios" },
    tags: { fr: ["Ressources", "Transition"], es: ["Recursos", "Transición"] },
    lead: {
      fr: "Les territoires doivent répondre aux besoins des populations tout en préservant les ressources et les écosystèmes. La gestion de l'eau, de l'énergie et des sols révèle des choix politiques, des conflits d'usage et des inégalités de vulnérabilité.",
      es: "Los territorios deben responder a las necesidades de la población y preservar recursos y ecosistemas. La gestión del agua, la energía y los suelos revela decisiones políticas, conflictos de uso y desigualdades de vulnerabilidad."
    },
    facts: {
      fr: ["Une ressource est construite par les sociétés : sa disponibilité dépend des milieux, des techniques, des usages et des choix de gestion.", "Le changement climatique accroît certains risques, comme les vagues de chaleur, les sécheresses et les incendies, avec des effets inégaux selon les territoires.", "Les transitions énergétiques cherchent à réduire les émissions et à diversifier les sources, mais impliquent des coûts, des infrastructures et des arbitrages.", "Le développement durable associe enjeux environnementaux, économiques et sociaux ; il suppose de confronter les besoins des acteurs et les limites des milieux."],
      es: ["Un recurso se construye socialmente: su disponibilidad depende del medio, las técnicas, los usos y las decisiones de gestión.", "El cambio climático intensifica algunos riesgos, como las olas de calor, las sequías y los incendios, con efectos desiguales según los territorios.", "Las transiciones energéticas intentan reducir emisiones y diversificar fuentes, pero requieren inversiones, infraestructuras y decisiones complejas.", "El desarrollo sostenible combina retos ambientales, económicos y sociales; exige comparar las necesidades de los actores con los límites de los ecosistemas."]
    },
    dates: [{ date: "1992", fr: "Sommet de la Terre de Rio", es: "Cumbre de la Tierra de Río" }, { date: "2015", fr: "Accord de Paris sur le climat", es: "Acuerdo de París sobre el clima" }, { date: "À retenir", fr: "ressource, risque, vulnérabilité, transition", es: "recurso, riesgo, vulnerabilidad, transición" }],
    takeaway: { fr: "Il n'existe pas de solution d'aménagement sans arbitrage : il faut identifier les acteurs, les usages concurrents, les échelles et les effets sociaux.", es: "No existe una solución de ordenación sin arbitrajes: hay que identificar actores, usos en competencia, escalas y efectos sociales." },
    question: { fr: "Pourquoi la gestion durable des ressources est-elle un enjeu territorial ?", es: "¿Por qué la gestión sostenible de los recursos es un reto territorial?" },
    answer: { fr: "Parce que les ressources sont inégalement réparties et sollicitées par différents usages ; leur gestion engage les acteurs, les milieux et les générations futures.", es: "Porque los recursos se distribuyen de forma desigual y compiten distintos usos; su gestión implica a actores, ecosistemas y generaciones futuras." }
  },
  {
    id: "agriculture-food",
    subject: "geography",
    title: { fr: "Agriculture et systèmes alimentaires", es: "Agricultura y sistemas alimentarios" },
    subtitle: { fr: "Produire, échanger et nourrir les populations", es: "Producir, intercambiar y alimentar a la población" },
    tags: { fr: ["Agriculture", "Alimentation"], es: ["Agricultura", "Alimentación"] },
    lead: {
      fr: "Les systèmes agricoles s'inscrivent dans des filières allant de la production à la consommation. Ils sont transformés par les marchés mondiaux, les politiques publiques et les enjeux de sécurité alimentaire et de durabilité.",
      es: "Los sistemas agrícolas forman parte de cadenas que van de la producción al consumo. Los transforman los mercados mundiales, las políticas públicas y los retos de seguridad alimentaria y sostenibilidad."
    },
    facts: {
      fr: ["Les agricultures sont diverses : intensives ou extensives, commerciales ou vivrières, fortement mécanisées ou dépendantes du travail humain.", "Les filières agroalimentaires relient producteurs, industries, transporteurs, distributeurs et consommateurs à plusieurs échelles.", "La Politique agricole commune soutient les revenus, encadre des marchés et accompagne des objectifs de développement rural et environnemental.", "L'accès à une alimentation suffisante dépend des revenus, des prix, des conflits, des infrastructures et de la stabilité des approvisionnements."],
      es: ["Las agriculturas son diversas: intensivas o extensivas, comerciales o de subsistencia, mecanizadas o dependientes del trabajo humano.", "Las cadenas agroalimentarias conectan productores, industrias, transportistas, distribuidores y consumidores en distintas escalas.", "La Política Agrícola Común apoya las rentas, regula mercados y acompaña objetivos de desarrollo rural y ambiental.", "El acceso a una alimentación suficiente depende de los ingresos, los precios, los conflictos, las infraestructuras y la estabilidad del abastecimiento."]
    },
    dates: [{ date: "1962", fr: "mise en place de la politique agricole commune", es: "puesta en marcha de la Política Agrícola Común" }, { date: "À analyser", fr: "filière, acteurs, flux et impacts", es: "cadena, actores, flujos e impactos" }],
    takeaway: { fr: "Pour étudier l'alimentation, relie les échelles locales et mondiales et distingue production, accès économique et qualité nutritionnelle.", es: "Para estudiar la alimentación, relaciona escalas locales y mundiales y distingue producción, acceso económico y calidad nutricional." },
    question: { fr: "Quels acteurs et quels enjeux structurent les systèmes alimentaires ?", es: "¿Qué actores y retos estructuran los sistemas alimentarios?" },
    answer: { fr: "Producteurs, entreprises, États, distributeurs et consommateurs organisent les filières ; leurs choix soulèvent des enjeux d'accès, de revenus, d'environnement et de souveraineté alimentaire.", es: "Productores, empresas, Estados, distribuidores y consumidores organizan las cadenas; sus decisiones plantean retos de acceso, ingresos, medioambiente y soberanía alimentaria." }
  },
  {
    id: "tourism-mobility",
    subject: "geography",
    title: { fr: "Tourisme et mobilités", es: "Turismo y movilidad" },
    subtitle: { fr: "Des lieux attractifs transformés par les déplacements", es: "Lugares atractivos transformados por los desplazamientos" },
    tags: { fr: ["Tourisme", "Flux"], es: ["Turismo", "Flujos"] },
    lead: {
      fr: "Le tourisme met en relation des lieux de départ, des réseaux de transport et des destinations. Il crée emplois et revenus, mais peut accentuer les pressions sur le logement, les ressources et les milieux, surtout lorsque les flux sont concentrés.",
      es: "El turismo conecta lugares de origen, redes de transporte y destinos. Genera empleos e ingresos, pero puede aumentar la presión sobre la vivienda, los recursos y los ecosistemas, sobre todo cuando los flujos se concentran."
    },
    facts: {
      fr: ["Les mobilités touristiques dépendent des revenus, du temps libre, de l'accessibilité et des infrastructures de transport.", "Les destinations se spécialisent selon leurs ressources : patrimoine urbain, littoral, montagne, paysages ou équipements culturels.", "La saisonnalité peut produire des emplois précaires et une forte pression temporaire sur l'eau, les transports et les déchets.", "Le surtourisme suscite des réponses variées : régulation des locations, limitation des flux, diversification des saisons et protection des sites."],
      es: ["Los desplazamientos turísticos dependen de los ingresos, el tiempo libre, la accesibilidad y las infraestructuras de transporte.", "Los destinos se especializan según sus recursos: patrimonio urbano, litoral, montaña, paisajes o equipamientos culturales.", "La estacionalidad puede generar empleos precarios y una fuerte presión temporal sobre el agua, el transporte y los residuos.", "La masificación turística provoca respuestas diversas: regulación de alojamientos, limitación de flujos, diversificación de temporadas y protección de lugares."]
    },
    dates: [{ date: "Flux touristique", fr: "déplacement temporaire vers un lieu de séjour", es: "desplazamiento temporal hacia un destino" }, { date: "Surtourisme", fr: "pression excessive et concentrée des visiteurs", es: "presión excesiva y concentrada de visitantes" }],
    takeaway: { fr: "Le tourisme est un système territorial : ses effets varient selon les lieux, les saisons et les acteurs, et doivent être étudiés à plusieurs échelles.", es: "El turismo es un sistema territorial: sus efectos varían según los lugares, las temporadas y los actores, y deben analizarse a varias escalas." },
    question: { fr: "Comment concilier les bénéfices du tourisme et la préservation des territoires ?", es: "¿Cómo conciliar los beneficios del turismo con la protección de los territorios?" },
    answer: { fr: "En répartissant mieux les flux, en tenant compte des habitants et des milieux, et en adaptant les infrastructures et les règles à la capacité des lieux.", es: "Distribuyendo mejor los flujos, teniendo en cuenta a la población y los ecosistemas, y adaptando infraestructuras y normas a la capacidad de los lugares." }
  },
  {
    id: "medieval-golden-age",
    subject: "literature",
    number: "10",
    title: { fr: "Des origines au Siècle d'or", es: "De los orígenes al Siglo de Oro" },
    subtitle: { fr: "Langue, pouvoir et imaginaire", es: "Lengua, poder e imaginario" },
    tags: { fr: ["Moyen Âge", "XVIe–XVIIe"], es: ["Edad Media", "Siglos XVI–XVII"] },
    lead: {
      fr: "De la littérature médiévale au Siècle d'or, les textes espagnols façonnent une langue littéraire riche et mettent en scène foi, honneur, pouvoir, amour et identité. Les genres et les formes évoluent avec leur société.",
      es: "Desde la literatura medieval hasta el Siglo de Oro, los textos en español construyen una lengua literaria rica y representan la fe, el honor, el poder, el amor y la identidad. Los géneros cambian con la sociedad."
    },
    facts: {
      fr: ["Le Cantar de mio Cid (XIIe siècle) est un grand récit épique médiéval ; la littérature orale et les formes populaires nourrissent la tradition.", "La Renaissance valorise l'humanisme, l'imitation des Anciens et une nouvelle attention à l'individu.", "Le roman picaresque, dont Lazarillo de Tormes (1554) est un exemple fondateur, raconte à la première personne les ruses d'un anti-héros pauvre.", "Le théâtre de Lope de Vega et Calderón, ainsi que Don Quichotte de Cervantès (1605-1615), interrogent l'honneur, l'illusion et les hiérarchies sociales."],
      es: ["El Cantar de mio Cid (siglo XII) es un gran relato épico medieval; la literatura oral y las formas populares alimentan la tradición.", "El Renacimiento valora el humanismo, la imitación de los clásicos y una nueva atención al individuo.", "La novela picaresca, cuyo ejemplo fundador es Lazarillo de Tormes (1554), narra en primera persona las peripecias de un antihéroe pobre.", "El teatro de Lope de Vega y Calderón, y Don Quijote de Cervantes (1605-1615), cuestionan el honor, la ilusión y las jerarquías sociales."]
    },
    dates: [{ date: "XIIe s.", fr: "Cantar de mio Cid", es: "Cantar de mio Cid" }, { date: "1554", fr: "Lazarillo de Tormes", es: "Lazarillo de Tormes" }, { date: "1605–15", fr: "Don Quichotte", es: "Don Quijote" }],
    takeaway: { fr: "Lire ces textes dans leur contexte permet de comprendre comment ils reprennent les codes de leur époque tout en les transformant par la satire, le récit ou la scène.", es: "Leer estos textos en su contexto permite ver cómo retoman los códigos de su época y los transforman mediante la sátira, la narración o la escena." },
    question: { fr: "Comment le roman picaresque se distingue-t-il du récit héroïque ?", es: "¿En qué se distingue la novela picaresca del relato heroico?" },
    answer: { fr: "Il adopte souvent le point de vue d'un anti-héros de basse condition et met en lumière, avec ironie, les inégalités et l'hypocrisie sociale.", es: "Suele adoptar el punto de vista de un antihéroe humilde y revela, con ironía, las desigualdades y la hipocresía social." }
  },
  {
    id: "nineteenth-century",
    subject: "literature",
    number: "11",
    title: { fr: "Le XIXe siècle : individu et société", es: "El siglo XIX: individuo y sociedad" },
    subtitle: { fr: "Du romantisme au réalisme", es: "Del Romanticismo al Realismo" },
    tags: { fr: ["Romantisme", "Réalisme"], es: ["Romanticismo", "Realismo"] },
    lead: {
      fr: "Les bouleversements politiques et sociaux du XIXe siècle inspirent des formes qui interrogent l'individu et la société. Le romantisme exalte le sentiment et la liberté ; le réalisme observe les milieux sociaux et les conflits du quotidien.",
      es: "Los cambios políticos y sociales del siglo XIX inspiran formas que examinan al individuo y a la sociedad. El Romanticismo exalta el sentimiento y la libertad; el Realismo observa los ambientes sociales y los conflictos cotidianos."
    },
    facts: {
      fr: ["Le romantisme privilégie la subjectivité, le désir de liberté, les paysages et les personnages en conflit avec leur époque.", "Le théâtre romantique remet en question certaines règles classiques et fait de l'honneur, du destin et de la révolte des moteurs dramatiques.", "Le réalisme et le naturalisme décrivent les milieux sociaux, les contraintes économiques et les rapports de pouvoir.", "Benito Pérez Galdós, Leopoldo Alas «Clarín» et Emilia Pardo Bazán comptent parmi les grandes voix du roman réaliste espagnol."],
      es: ["El Romanticismo privilegia la subjetividad, el deseo de libertad, los paisajes y los personajes enfrentados a su época.", "El teatro romántico cuestiona algunas reglas clásicas y convierte el honor, el destino y la rebelión en motores dramáticos.", "El Realismo y el Naturalismo describen los ambientes sociales, las limitaciones económicas y las relaciones de poder.", "Benito Pérez Galdós, Leopoldo Alas «Clarín» y Emilia Pardo Bazán son grandes voces de la novela realista española."]
    },
    dates: [{ date: "1re moitié XIXe", fr: "essor du romantisme", es: "auge del Romanticismo" }, { date: "Fin XIXe", fr: "développement du réalisme et du naturalisme", es: "desarrollo del Realismo y el Naturalismo" }],
    takeaway: { fr: "Comparer les mouvements, c'est observer comment chaque époque représente l'individu, la société et la possibilité de transformer le monde.", es: "Comparar los movimientos permite observar cómo cada época representa al individuo, la sociedad y la posibilidad de transformar el mundo." },
    question: { fr: "Quelle différence majeure distingue le regard romantique du regard réaliste ?", es: "¿Qué diferencia principal distingue la mirada romántica de la realista?" },
    answer: { fr: "Le romantisme met en avant la subjectivité et l'émotion ; le réalisme s'attache davantage à représenter les milieux et les rapports sociaux.", es: "El Romanticismo destaca la subjetividad y la emoción; el Realismo se centra más en representar los ambientes y las relaciones sociales." }
  },
  {
    id: "generation-98-27",
    subject: "literature",
    number: "12",
    title: { fr: "Les voix espagnoles du XXe siècle", es: "Las voces españolas del siglo XX" },
    subtitle: { fr: "Crise, mémoire et modernité", es: "Crisis, memoria y modernidad" },
    tags: { fr: ["Génération de 98", "XXe siècle"], es: ["Generación del 98", "Siglo XX"] },
    lead: {
      fr: "Les écrivains espagnols du XXe siècle répondent aux crises de la nation, aux avant-gardes, à la guerre civile et à la dictature. Les formes littéraires deviennent un espace de questionnement sur la mémoire, la censure et la liberté.",
      es: "Los escritores españoles del siglo XX responden a las crisis nacionales, las vanguardias, la Guerra Civil y la dictadura. Las formas literarias se convierten en un espacio para reflexionar sobre la memoria, la censura y la libertad."
    },
    facts: {
      fr: ["La Génération de 98 interroge la crise nationale et l'identité espagnole ; la Génération de 27 renouvelle poésie et arts.", "La guerre civile (1936-1939), l'exil et la dictature franquiste bouleversent les vies et les parcours des écrivains.", "La censure conduit parfois à l'allégorie, au silence ou à des stratégies narratives indirectes.", "Dans l'analyse, relie toujours les choix de forme — voix, temps, images, structure — à l'expérience historique du texte."],
      es: ["La Generación del 98 reflexiona sobre la crisis nacional y la identidad española; la Generación del 27 renueva la poesía y las artes.", "La Guerra Civil (1936-1939), el exilio y la dictadura franquista transforman vidas y trayectorias literarias.", "La censura conduce a veces a la alegoría, al silencio o a estrategias narrativas indirectas.", "En el análisis, relaciona siempre las decisiones formales —voz, tiempo, imágenes y estructura— con la experiencia histórica del texto."]
    },
    dates: [{ date: "1898", fr: "perte des dernières grandes colonies", es: "pérdida de las últimas grandes colonias" }, { date: "1927", fr: "repère de la Génération de 27", es: "referencia de la Generación del 27" }, { date: "1936–39", fr: "guerre civile espagnole", es: "Guerra Civil española" }],
    takeaway: { fr: "Le contexte aide à éclairer un texte, mais ne le résume pas : analyse aussi sa voix, ses images et ses silences.", es: "El contexto ilumina un texto, pero no lo resume: analiza también su voz, sus imágenes y sus silencios." },
    question: { fr: "Comment la littérature peut-elle faire entendre ce qu'une dictature cherche à taire ?", es: "¿Cómo puede la literatura dar voz a lo que una dictadura intenta silenciar?" },
    answer: { fr: "Par des formes indirectes — métaphore, allégorie, focalisation ou récit fragmenté — et en préservant la mémoire des expériences vécues.", es: "Mediante formas indirectas —metáfora, alegoría, focalización o relato fragmentario— y preservando la memoria de las experiencias vividas." }
  },
  {
    id: "latin-american",
    subject: "literature",
    number: "13",
    title: { fr: "Littératures hispano-américaines", es: "Literaturas hispanoamericanas" },
    subtitle: { fr: "Identités plurielles, mondes mêlés", es: "Identidades plurales, mundos mestizos" },
    tags: { fr: ["Amérique latine", "Identité"], es: ["América Latina", "Identidad"] },
    lead: {
      fr: "Les littératures hispano-américaines racontent des sociétés façonnées par les colonisations, les cultures autochtones et africaines, les indépendances et les inégalités. Elles interrogent la mémoire, l'identité et les rapports de pouvoir.",
      es: "Las literaturas hispanoamericanas narran sociedades marcadas por la colonización, las culturas indígenas y africanas, las independencias y las desigualdades. Exploran la memoria, la identidad y las relaciones de poder."
    },
    facts: {
      fr: ["Il n'existe pas une seule littérature latino-américaine : les textes reflètent la diversité des pays, des langues et des histoires.", "Le « boom » des années 1960-1970 donne une visibilité internationale à plusieurs romanciers du continent.", "Le réalisme magique fait coexister l'ordinaire et le merveilleux dans un récit où l'extraordinaire est souvent accepté comme naturel.", "Les auteurs interrogent aussi mémoire politique, violence, migrations, inégalités et héritages coloniaux."],
      es: ["No existe una sola literatura latinoamericana: los textos reflejan la diversidad de países, lenguas e historias.", "El «boom» de los años sesenta y setenta da visibilidad internacional a varios novelistas del continente.", "El realismo mágico hace coexistir lo cotidiano y lo maravilloso en un relato donde lo extraordinario suele aceptarse como natural.", "Los autores también exploran la memoria política, la violencia, las migraciones, las desigualdades y los legados coloniales."]
    },
    dates: [{ date: "XIXe s.", fr: "indépendances et construction des nations", es: "independencias y construcción de las naciones" }, { date: "Années 1960–70", fr: "« boom » du roman latino-américain", es: "«boom» de la novela latinoamericana" }],
    takeaway: { fr: "Une lecture située évite les généralisations : précise le pays, la période et la voix qui raconte avant d'interpréter le texte.", es: "Una lectura situada evita las generalizaciones: identifica el país, la época y la voz narrativa antes de interpretar el texto." },
    question: { fr: "Pourquoi éviter de parler d'une seule identité latino-américaine ?", es: "¿Por qué conviene evitar hablar de una sola identidad latinoamericana?" },
    answer: { fr: "Le continent rassemble des histoires, des populations, des langues et des réalités sociales très diverses, que les œuvres représentent différemment.", es: "El continente reúne historias, poblaciones, lenguas y realidades sociales muy diversas, que las obras representan de distintas maneras." }
  },
  {
    id: "literary-analysis",
    subject: "literature",
    number: "14",
    title: { fr: "Analyser une œuvre littéraire", es: "Analizar una obra literaria" },
    subtitle: { fr: "De l'observation à l'interprétation", es: "De la observación a la interpretación" },
    tags: { fr: ["Méthode", "Écrit"], es: ["Método", "Expresión escrita"] },
    lead: {
      fr: "Un commentaire solide ne paraphrase pas l'histoire : il défend une interprétation à partir d'indices précis. La langue, la construction et le contexte se complètent pour éclairer le sens.",
      es: "Un comentario sólido no parafrasea el argumento: defiende una interpretación a partir de indicios precisos. La lengua, la estructura y el contexto se complementan para explicar el sentido."
    },
    facts: {
      fr: ["Commence par situer le passage : qui parle, à qui, quand, où et dans quelle situation ?", "Formule une question d'analyse qui relie le texte à un enjeu ; organise ta réponse en deux ou trois mouvements cohérents.", "Appuie chaque idée sur une citation brève, puis explique l'effet produit par le choix lexical, la figure, le rythme ou le point de vue.", "En espagnol, privilégie la précision et la correction : connecteurs, temps verbaux maîtrisés et vocabulaire analytique adapté."],
      es: ["Empieza por situar el fragmento: ¿quién habla, a quién, cuándo, dónde y en qué situación?", "Formula una pregunta de análisis que relacione el texto con un tema y organiza la respuesta en dos o tres partes coherentes.", "Apoya cada idea en una cita breve y explica el efecto del léxico, la figura, el ritmo o el punto de vista.", "En español, prioriza la precisión y la corrección: conectores, tiempos verbales controlados y vocabulario analítico adecuado."]
    },
    dates: [{ date: "1", fr: "observer et situer", es: "observar y situar" }, { date: "2", fr: "formuler une interprétation", es: "formular una interpretación" }, { date: "3", fr: "prouver avec le texte", es: "demostrar con el texto" }],
    takeaway: { fr: "Idée + preuve textuelle + analyse de l'effet : ce trio transforme une remarque en argument.", es: "Idea + prueba textual + análisis del efecto: esta combinación transforma una observación en argumento." },
    question: { fr: "Quelle est la différence entre résumer et analyser un passage ?", es: "¿Cuál es la diferencia entre resumir y analizar un fragmento?" },
    answer: { fr: "Résumer raconte ce qui se passe ; analyser explique comment le texte produit du sens grâce à ses choix d'écriture.", es: "Resumir cuenta lo que ocurre; analizar explica cómo el texto produce sentido mediante sus decisiones de escritura." }
  }
];

const grammarSheets = [
  {
    id: "vocabulary-connectors",
    category: "vocabulary",
    icon: "🔗",
    content: {
      fr: {
        title: "Connecteurs pour argumenter",
        short: "Organiser et nuancer une réponse",
        intro: "Choisis des connecteurs précis pour rendre ton raisonnement lisible. Un connecteur doit exprimer un lien logique réel ; ses synonymes ne sont pas toujours interchangeables et peuvent imposer une autre construction.",
        groups: [
          { title: "Ajouter et ordonner", items: [["además", "de plus", "Además, la educación transforma la sociedad.", "también, asimismo, igualmente"], ["por una parte… por otra", "d'une part… d'autre part", "Por una parte…, por otra, …", "por un lado… por otro, de un lado… de otro"], ["en primer lugar", "tout d'abord", "En primer lugar, conviene situar el contexto.", "para empezar, ante todo, primero"]] },
          { title: "Expliquer et illustrer", items: [["porque / ya que", "parce que / puisque", "Esto ocurre porque…", "puesto que, dado que, debido a que"], ["por ejemplo", "par exemple", "Por ejemplo, la novela muestra…", "a modo de ejemplo, como muestra, en particular"], ["es decir", "c'est-à-dire", "Es decir, el cambio no es inmediato.", "esto es, dicho de otro modo, en otras palabras"]] },
          { title: "Nuancer et conclure", items: [["sin embargo", "cependant", "Sin embargo, esta medida tiene límites.", "no obstante, aun así, con todo"], ["aunque", "bien que / même si", "Aunque…, …", "a pesar de que, pese a que, si bien"], ["por lo tanto", "par conséquent", "Por lo tanto, podemos concluir que…", "por consiguiente, en consecuencia, así que"]] }
        ]
      },
      es: {
        title: "Conectores para argumentar",
        short: "Organizar y matizar una respuesta",
        intro: "Elige conectores precisos para que el razonamiento sea claro. Cada uno debe expresar una relación lógica real; sus alternativas no siempre son intercambiables y pueden exigir otra estructura.",
        groups: [
          { title: "Añadir y ordenar", items: [["además", "añade una idea", "Además, la educación transforma la sociedad.", "también, asimismo, igualmente"], ["por una parte… por otra", "presenta dos aspectos", "Por una parte…, por otra, …", "por un lado… por otro, de un lado… de otro"], ["en primer lugar", "ordena el argumento", "En primer lugar, conviene situar el contexto.", "para empezar, ante todo, primero"]] },
          { title: "Explicar e ilustrar", items: [["porque / ya que", "expresa la causa", "Esto ocurre porque…", "puesto que, dado que, debido a que"], ["por ejemplo", "introduce un caso", "Por ejemplo, la novela muestra…", "a modo de ejemplo, como muestra, en particular"], ["es decir", "reformula una idea", "Es decir, el cambio no es inmediato.", "esto es, dicho de otro modo, en otras palabras"]] },
          { title: "Matizar y concluir", items: [["sin embargo", "introduce un contraste", "Sin embargo, esta medida tiene límites.", "no obstante, aun así, con todo"], ["aunque", "introduce una concesión", "Aunque…, …", "a pesar de que, pese a que, si bien"], ["por lo tanto", "expresa una consecuencia", "Por lo tanto, podemos concluir que…", "por consiguiente, en consecuencia, así que"]] }
        ]
      }
    }
  },
  {
    id: "vocabulary-literature",
    category: "vocabulary",
    icon: "📚",
    content: {
      fr: {
        title: "Vocabulaire de l'analyse littéraire",
        short: "Des mots précis pour analyser un texte",
        intro: "Ces termes aident à nommer ce que tu observes. Les alternatives proposées sont des synonymes ou des termes proches : choisis-les selon le contexte et décris un procédé concret avant d'expliquer son effet.",
        groups: [
          { title: "Voix et récit", items: [["la voz narrativa", "la voix narrative", "La voz narrativa adopta la primera persona.", "la voz narradora, la instancia narrativa"], ["el narrador / la narradora", "le narrateur / la narratrice", "El narrador conoce los pensamientos del personaje.", "quien narra, la voz del relato"], ["el punto de vista", "le point de vue", "El punto de vista limita la información.", "la perspectiva, la focalización (terme technique)"]] },
          { title: "Écriture et effets", items: [["la metáfora", "la métaphore", "La metáfora convierte el viaje en una búsqueda.", "la imagen metafórica, la expresión figurada"], ["la repetición", "la répétition", "La repetición insiste en la idea de memoria.", "la reiteración, la recurrencia, la anáfora (forme particulière)"], ["el campo léxico", "le champ lexical", "El campo léxico de la escuela estructura el pasaje.", "la red léxica, el conjunto de palabras relacionadas"]] },
          { title: "Interprétation", items: [["el tono", "le ton", "El tono irónico critica la situación.", "la actitud de la voz, el matiz, el registro (según el contexto)"], ["el símbolo", "le symbole", "El aula puede funcionar como símbolo de esperanza.", "la imagen simbólica, el elemento simbólico"], ["la denuncia", "la dénonciation", "El texto denuncia las desigualdades sociales.", "la crítica, el cuestionamiento, la condena"]] }
        ]
      },
      es: {
        title: "Vocabulario del análisis literario",
        short: "Palabras precisas para analizar un texto",
        intro: "Estos términos ayudan a nombrar lo que observas. Las alternativas son sinónimos o términos relacionados: elige según el contexto y describe primero un recurso concreto, antes de explicar su efecto.",
        groups: [
          { title: "Voz y relato", items: [["la voz narrativa", "voz que cuenta el texto", "La voz narrativa adopta la primera persona.", "la voz narradora, la instancia narrativa"], ["el narrador / la narradora", "quien cuenta la historia", "El narrador conoce los pensamientos del personaje.", "quien narra, la voz del relato"], ["el punto de vista", "perspectiva del relato", "El punto de vista limita la información.", "la perspectiva, la focalización (término técnico)"]] },
          { title: "Escritura y efectos", items: [["la metáfora", "comparación implícita", "La metáfora convierte el viaje en una búsqueda.", "la imagen metafórica, la expresión figurada"], ["la repetición", "reaparición de una palabra o idea", "La repetición insiste en la idea de memoria.", "la reiteración, la recurrencia, la anáfora (forma particular)"], ["el campo léxico", "palabras de un mismo ámbito", "El campo léxico de la escuela estructura el pasaje.", "la red léxica, el conjunto de palabras relacionadas"]] },
          { title: "Interpretación", items: [["el tono", "actitud que transmite la voz", "El tono irónico critica la situación.", "la actitud de la voz, el matiz, el registro (según el contexto)"], ["el símbolo", "elemento con un sentido asociado", "El aula puede funcionar como símbolo de esperanza.", "la imagen simbólica, el elemento simbólico"], ["la denuncia", "crítica explícita de una realidad", "El texto denuncia las desigualdades sociales.", "la crítica, el cuestionamiento, la condena"]] }
        ]
      }
    }
  },
  {
    id: "vocabulary-history-geography",
    category: "vocabulary",
    icon: "🧭",
    content: {
      fr: {
        title: "Vocabulaire histoire-géographie",
        short: "Repères pour situer et expliquer",
        intro: "Ces notions servent à décrire des évolutions historiques et l'organisation des territoires. Les alternatives donnent des synonymes ou des termes proches : choisis-les selon l'échelle et le contexte.",
        groups: [
          { title: "Histoire", items: [["la dictadura", "la dictature", "La dictadura limita las libertades políticas.", "el régimen autoritario, el régimen dictatorial"], ["la transición", "la transition", "La transición abre el paso a instituciones democráticas.", "el cambio de régimen, el paso a la democracia"], ["la memoria", "la mémoire", "La memoria colectiva se construye con relatos y debates.", "la memoria colectiva, el recuerdo histórico"], ["la guerra fría", "la guerre froide", "La guerra fría organiza las relaciones internacionales en torno a dos bloques rivales.", "el enfrentamiento Este-Oeste, la rivalidad entre bloques, el conflicto bipolar"], ["la descolonización", "la décolonisation", "La descolonización conduce a la independencia de numerosos territorios de Asia y África.", "la emancipación colonial, el acceso a la independencia, el fin de los imperios coloniales"], ["el franquismo", "le franquisme", "El franquismo impone una dictadura en España desde la Guerra Civil hasta 1975.", "la dictadura franquista, el régimen de Franco, el Estado autoritario"]] },
          { title: "Territoires et réseaux", items: [["el territorio", "le territoire", "El territorio se organiza mediante redes.", "el espacio geográfico, el espacio organizado"], ["el flujo", "le flux", "Los flujos conectan espacios de manera desigual.", "la circulación, el movimiento, el intercambio (según el tipo de flujo)"], ["la periferia", "la périphérie", "La periferia depende de sus conexiones con los centros.", "el margen, el área periférica, el espacio periférico"], ["la globalización", "la mondialisation", "La globalización intensifica los intercambios y las interdependencias a escala mundial.", "la mundialización, la integración mundial, la intensificación de los intercambios"], ["la zona económica exclusiva (ZEE)", "la zone économique exclusive (ZEE)", "En su ZEE, un Estado dispone de derechos soberanos sobre los recursos, según el derecho del mar.", "el espacio marítimo bajo derechos soberanos, la zona de explotación económica exclusiva"], ["la ruta marítima", "la route maritime", "Las rutas marítimas conectan los grandes puertos y concentran una parte esencial del comercio mundial.", "el itinerario marítimo, el corredor de navegación, el eje marítimo"]] },
          { title: "Évolutions", items: [["la desigualdad", "l'inégalité", "La desigualdad aparece entre regiones y dentro de ellas.", "la disparidad, la brecha, el desequilibrio"], ["la metropolización", "la métropolisation", "La metropolización concentra población y funciones.", "la concentración metropolitana, la centralización de funciones"], ["la ordenación", "l'aménagement", "La ordenación busca responder a necesidades colectivas.", "la planificación territorial, la gestión del espacio, la organización territorial"], ["la conectividad", "la connectivité", "La conectividad de un puerto depende de sus enlaces marítimos y terrestres.", "el grado de conexión, la articulación de redes, la accesibilidad"], ["la potencia marítima", "la puissance maritime", "Una potencia marítima combina recursos, flota, puertos y capacidad de influencia.", "el poder naval y comercial, la influencia marítima, la capacidad de proyección"], ["la gobernanza marítima", "la gouvernance maritime", "La gobernanza marítima coordina normas y actores para regular los usos del océano.", "la regulación del espacio marítimo, la gestión compartida, la cooperación internacional"]] }
        ]
      },
      es: {
        title: "Vocabulario de historia y geografía",
        short: "Referencias para situar y explicar",
        intro: "Estos conceptos ayudan a describir cambios históricos y la organización de los territorios. Las alternativas son sinónimos o términos cercanos: elige según la escala y el contexto.",
        groups: [
          { title: "Historia", items: [["la dictadura", "régimen autoritario", "La dictadura limita las libertades políticas.", "el régimen autoritario, el régimen dictatorial"], ["la transición", "cambio de régimen", "La transición abre el paso a instituciones democráticas.", "el cambio de régimen, el paso a la democracia"], ["la memoria", "recuerdo colectivo del pasado", "La memoria colectiva se construye con relatos y debates.", "la memoria colectiva, el recuerdo histórico"], ["la guerra fría", "rivalidad entre dos bloques", "La guerra fría organiza las relaciones internacionales en torno a dos bloques rivales.", "el enfrentamiento Este-Oeste, la rivalidad entre bloques, el conflicto bipolar"], ["la descolonización", "proceso de independencia de colonias", "La descolonización conduce a la independencia de numerosos territorios de Asia y África.", "la emancipación colonial, el acceso a la independencia, el fin de los imperios coloniales"], ["el franquismo", "dictadura de Franco en España", "El franquismo impone una dictadura en España desde la Guerra Civil hasta 1975.", "la dictadura franquista, el régimen de Franco, el Estado autoritario"]] },
          { title: "Territorios y redes", items: [["el territorio", "espacio organizado por una sociedad", "El territorio se organiza mediante redes.", "el espacio geográfico, el espacio organizado"], ["el flujo", "circulación entre espacios", "Los flujos conectan espacios de manera desigual.", "la circulación, el movimiento, el intercambio (según el tipo de flujo)"], ["la periferia", "espacio alejado de los centros", "La periferia depende de sus conexiones con los centros.", "el margen, el área periférica, el espacio periférico"], ["la globalización", "intensificación de intercambios mundiales", "La globalización intensifica los intercambios y las interdependencias a escala mundial.", "la mundialización, la integración mundial, la intensificación de los intercambios"], ["la zona económica exclusiva (ZEE)", "espacio marítimo donde un Estado tiene derechos soberanos sobre los recursos", "En su ZEE, un Estado dispone de derechos soberanos sobre los recursos, según el derecho del mar.", "el espacio marítimo bajo derechos soberanos, la zona de explotación económica exclusiva"], ["la ruta marítima", "itinerario de navegación entre puertos", "Las rutas marítimas conectan los grandes puertos y concentran una parte esencial del comercio mundial.", "el itinerario marítimo, el corredor de navegación, el eje marítimo"]] },
          { title: "Cambios", items: [["la desigualdad", "diferencia de recursos u oportunidades", "La desigualdad aparece entre regiones y dentro de ellas.", "la disparidad, la brecha, el desequilibrio"], ["la metropolización", "concentración de funciones en grandes ciudades", "La metropolización concentra población y funciones.", "la concentración metropolitana, la centralización de funciones"], ["la ordenación", "organización planificada del espacio", "La ordenación busca responder a necesidades colectivas.", "la planificación territorial, la gestión del espacio, la organización territorial"], ["la conectividad", "grado de conexión de un territorio", "La conectividad de un puerto depende de sus enlaces marítimos y terrestres.", "el grado de conexión, la articulación de redes, la accesibilidad"], ["la potencia marítima", "capacidad de influir y proyectarse en el mar", "Una potencia marítima combina recursos, flota, puertos y capacidad de influencia.", "el poder naval y comercial, la influencia marítima, la capacidad de proyección"], ["la gobernanza marítima", "coordinación de normas y actores para gestionar el mar", "La gobernanza marítima coordina normas y actores para regular los usos del océano.", "la regulación del espacio marítimo, la gestión compartida, la cooperación internacional"]] }
        ]
      }
    }
  },
  {
    id: "presente",
    category: "tense",
    icon: "🟣",
    content: {
      fr: { title: "Presente de indicativo", short: "Présent de l'indicatif", intro: "Pour les habitudes, les faits actuels et les vérités générales.", formTitle: "Terminaisons régulières", table: { headers: ["Personne", "-AR", "-ER", "-IR"], rows: [["yo", "-o", "-o", "-o"], ["tú", "-as", "-es", "-es"], ["él / ella / usted", "-a", "-e", "-e"], ["nosotros/as", "-amos", "-emos", "-imos"], ["vosotros/as", "-áis", "-éis", "-ís"], ["ellos/as / ustedes", "-an", "-en", "-en"]] }, extra: "Retire la terminaison de l'infinitif et ajoute la terminaison correspondante. Exemple : hablar → hablo; comer → comemos.", uses: ["Habitudes : Todos los días estudio un poco.", "Faits actuels : La protagonista vive en un pueblo.", "Vérités générales : La educación abre oportunidades."], irregularTitle: "Irréguliers fréquents", irregular: ["ser → soy, eres, es…", "estar → estoy, estás, está…", "ir → voy, vas, va…", "tener → tengo, tienes, tiene…", "hacer → hago, haces, hace…"], example: "Cada capítulo presenta una etapa distinta de la vida de Gabriela." },
      es: { title: "Presente de indicativo", short: "El presente", intro: "Se usa para hábitos, hechos actuales y verdades generales.", formTitle: "Terminaciones regulares", table: { headers: ["Persona", "-AR", "-ER", "-IR"], rows: [["yo", "-o", "-o", "-o"], ["tú", "-as", "-es", "-es"], ["él / ella / usted", "-a", "-e", "-e"], ["nosotros/as", "-amos", "-emos", "-imos"], ["vosotros/as", "-áis", "-éis", "-ís"], ["ellos/as / ustedes", "-an", "-en", "-en"]] }, extra: "Quita la terminación del infinitivo y añade la terminación correspondiente. Ejemplo: hablar → hablo; comer → comemos.", uses: ["Hábitos: Todos los días estudio un poco.", "Hechos actuales: La protagonista vive en un pueblo.", "Verdades generales: La educación abre oportunidades."], irregularTitle: "Irregulares frecuentes", irregular: ["ser → soy, eres, es…", "estar → estoy, estás, está…", "ir → voy, vas, va…", "tener → tengo, tienes, tiene…", "hacer → hago, haces, hace…"], example: "Cada capítulo presenta una etapa distinta de la vida de Gabriela." }
    }
  },
  {
    id: "preterito-perfecto",
    category: "tense",
    icon: "🔵",
    content: {
      fr: { title: "Pretérito perfecto compuesto", short: "Passé composé", intro: "Pour une action passée liée au présent ou située dans une période qui n'est pas terminée.", formTitle: "Haber au présent + participe passé", table: { headers: ["Personne", "Auxiliaire"], rows: [["yo", "he"], ["tú", "has"], ["él / ella / usted", "ha"], ["nosotros/as", "hemos"], ["vosotros/as", "habéis"], ["ellos/as / ustedes", "han"]] }, extra: "Participes réguliers : -ar → -ado (hablar → hablado) ; -er/-ir → -ido (comer → comido, vivir → vivido).", uses: ["Période ouverte : Esta semana hemos leído dos capítulos.", "Bilan actuel : La novela ha cambiado mi manera de ver la escuela."], irregularTitle: "Participes irréguliers", irregular: ["hacer → hecho", "decir → dicho", "escribir → escrito", "ver → visto", "volver → vuelto", "abrir → abierto"], example: "Este año hemos estudiado varias obras españolas." },
      es: { title: "Pretérito perfecto compuesto", short: "El pasado relacionado con el presente", intro: "Se usa para acciones pasadas relacionadas con el presente o situadas en un periodo que aún no ha terminado.", formTitle: "Haber en presente + participio", table: { headers: ["Persona", "Auxiliar"], rows: [["yo", "he"], ["tú", "has"], ["él / ella / usted", "ha"], ["nosotros/as", "hemos"], ["vosotros/as", "habéis"], ["ellos/as / ustedes", "han"]] }, extra: "Participios regulares: -ar → -ado (hablar → hablado); -er/-ir → -ido (comer → comido, vivir → vivido).", uses: ["Periodo abierto: Esta semana hemos leído dos capítulos.", "Balance actual: La novela ha cambiado mi manera de ver la escuela."], irregularTitle: "Participios irregulares", irregular: ["hacer → hecho", "decir → dicho", "escribir → escrito", "ver → visto", "volver → vuelto", "abrir → abierto"], example: "Este año hemos estudiado varias obras españolas." }
    }
  },
  {
    id: "indefinido",
    category: "tense",
    icon: "🟠",
    content: {
      fr: { title: "Pretérito indefinido", short: "Passé simple espagnol", intro: "Pour une action achevée et située dans une période passée terminée; il fait avancer le récit.", formTitle: "Terminaisons régulières", table: { headers: ["Personne", "-AR", "-ER / -IR"], rows: [["yo", "-é", "-í"], ["tú", "-aste", "-iste"], ["él / ella / usted", "-ó", "-ió"], ["nosotros/as", "-amos", "-imos"], ["vosotros/as", "-asteis", "-isteis"], ["ellos/as / ustedes", "-aron", "-ieron"]] }, extra: "Attention aux accents : hablé / habló, comí / comió. Avec nosotros, certaines formes en -ar/-ir ressemblent au présent : hablamos.", uses: ["Action datée : En 1931 se proclamó la Segunda República.", "Suite d'événements : Llegó al pueblo, abrió la escuela y conoció a sus alumnos."], irregularTitle: "Radicaux irréguliers à connaître", irregular: ["ser / ir → fui, fuiste, fue…", "tener → tuv-", "estar → estuv-", "hacer → hic- (hizo à la 3e personne)", "decir → dij- (dijeron)", "poder → pud-"], example: "En 1931 se proclamó la República y comenzaron nuevas reformas." },
      es: { title: "Pretérito indefinido", short: "Acción pasada y terminada", intro: "Se usa para acciones terminadas y situadas en un periodo pasado cerrado; hace avanzar la narración.", formTitle: "Terminaciones regulares", table: { headers: ["Persona", "-AR", "-ER / -IR"], rows: [["yo", "-é", "-í"], ["tú", "-aste", "-iste"], ["él / ella / usted", "-ó", "-ió"], ["nosotros/as", "-amos", "-imos"], ["vosotros/as", "-asteis", "-isteis"], ["ellos/as / ustedes", "-aron", "-ieron"]] }, extra: "Cuidado con las tildes: hablé / habló, comí / comió. Con nosotros, algunas formas de -ar/-ir coinciden con el presente: hablamos.", uses: ["Acción fechada: En 1931 se proclamó la Segunda República.", "Secuencia: Llegó al pueblo, abrió la escuela y conoció a sus alumnos."], irregularTitle: "Raíces irregulares frecuentes", irregular: ["ser / ir → fui, fuiste, fue…", "tener → tuv-", "estar → estuv-", "hacer → hic- (hizo en tercera persona)", "decir → dij- (dijeron)", "poder → pud-"], example: "En 1931 se proclamó la República y comenzaron nuevas reformas." }
    }
  },
  {
    id: "imperfecto",
    category: "tense",
    icon: "🟢",
    content: {
      fr: { title: "Pretérito imperfecto", short: "Imparfait", intro: "Pour décrire le décor, une habitude passée ou une action en cours à l'arrière-plan.", formTitle: "Terminaisons régulières", table: { headers: ["Personne", "-AR", "-ER / -IR"], rows: [["yo", "-aba", "-ía"], ["tú", "-abas", "-ías"], ["él / ella / usted", "-aba", "-ía"], ["nosotros/as", "-ábamos", "-íamos"], ["vosotros/as", "-abais", "-íais"], ["ellos/as / ustedes", "-aban", "-ían"]] }, extra: "Seulement trois verbes sont irréguliers : ser → era ; ir → iba ; ver → veía.", uses: ["Description : El pueblo era pequeño y la escuela tenía pocos recursos.", "Habitude : Gabriela enseñaba a varios grupos.", "Action en cours : Mientras estudiaba, trabajaba en la escuela."], irregularTitle: "Formes irrégulières", irregular: ["ser → era, eras, era…", "ir → iba, ibas, iba…", "ver → veía, veías, veía…"], example: "Cuando era joven, Gabriela soñaba con enseñar." },
      es: { title: "Pretérito imperfecto", short: "Descripción y hábito en el pasado", intro: "Se usa para describir el escenario, expresar hábitos pasados o presentar una acción en desarrollo.", formTitle: "Terminaciones regulares", table: { headers: ["Persona", "-AR", "-ER / -IR"], rows: [["yo", "-aba", "-ía"], ["tú", "-abas", "-ías"], ["él / ella / usted", "-aba", "-ía"], ["nosotros/as", "-ábamos", "-íamos"], ["vosotros/as", "-abais", "-íais"], ["ellos/as / ustedes", "-aban", "-ían"]] }, extra: "Solo hay tres verbos irregulares: ser → era; ir → iba; ver → veía.", uses: ["Descripción: El pueblo era pequeño y la escuela tenía pocos recursos.", "Hábito: Gabriela enseñaba a varios grupos.", "Acción en curso: Mientras estudiaba, trabajaba en la escuela."], irregularTitle: "Formas irregulares", irregular: ["ser → era, eras, era…", "ir → iba, ibas, iba…", "ver → veía, veías, veía…"], example: "Cuando era joven, Gabriela soñaba con enseñar." }
    }
  },
  {
    id: "pluscuamperfecto",
    category: "tense",
    icon: "🟣",
    content: {
      fr: { title: "Pretérito pluscuamperfecto", short: "Plus-que-parfait", intro: "Pour parler d'une action déjà terminée avant un autre moment passé.", formTitle: "Imperfecto de haber + participe", table: { headers: ["Personne", "Auxiliaire"], rows: [["yo", "había"], ["tú", "habías"], ["él / ella / usted", "había"], ["nosotros/as", "habíamos"], ["vosotros/as", "habíais"], ["ellos/as / ustedes", "habían"]] }, extra: "Ajoute le participe passé invariable : había llegado, habían escrito.", uses: ["Antériorité : Cuando llegó, la clase ya había empezado.", "Explication d'un état passé : Nunca había visto una escuela así."], irregularTitle: "Participes irréguliers", irregular: ["hacer → hecho", "decir → dicho", "escribir → escrito", "ver → visto", "volver → vuelto"], example: "Antes de llegar al pueblo, Gabriela había trabajado en Guinea." },
      es: { title: "Pretérito pluscuamperfecto", short: "Una acción anterior a otra pasada", intro: "Se usa para hablar de una acción que ya había terminado antes de otro momento pasado.", formTitle: "Imperfecto de haber + participio", table: { headers: ["Persona", "Auxiliar"], rows: [["yo", "había"], ["tú", "habías"], ["él / ella / usted", "había"], ["nosotros/as", "habíamos"], ["vosotros/as", "habíais"], ["ellos/as / ustedes", "habían"]] }, extra: "Añade el participio, que no cambia: había llegado, habían escrito.", uses: ["Anterioridad: Cuando llegó, la clase ya había empezado.", "Explicación de un estado pasado: Nunca había visto una escuela así."], irregularTitle: "Participios irregulares", irregular: ["hacer → hecho", "decir → dicho", "escribir → escrito", "ver → visto", "volver → vuelto"], example: "Antes de llegar al pueblo, Gabriela había trabajado en Guinea." }
    }
  },
  {
    id: "futuro",
    category: "tense",
    icon: "🟡",
    content: {
      fr: { title: "Futuro simple", short: "Futur", intro: "Pour annoncer un fait à venir, exprimer une prévision ou formuler une supposition.", formTitle: "Infinitif + terminaisons", table: { headers: ["Personne", "Terminaison"], rows: [["yo", "-é"], ["tú", "-ás"], ["él / ella / usted", "-á"], ["nosotros/as", "-emos"], ["vosotros/as", "-éis"], ["ellos/as / ustedes", "-án"]] }, extra: "Les mêmes terminaisons s'ajoutent aux infinitifs en -ar, -er et -ir.", uses: ["Projet : En el futuro, estudiaré en España.", "Prévision : La educación seguirá siendo un tema central.", "Supposition : Serán las ocho."], irregularTitle: "Radicaux irréguliers fréquents", irregular: ["tener → tendr-", "hacer → har-", "poder → podr-", "decir → dir-", "salir → saldr-", "haber → habr-"], example: "En el futuro, las escuelas tendrán nuevos desafíos." },
      es: { title: "Futuro simple", short: "Planes, predicciones y suposiciones", intro: "Se usa para anunciar un hecho futuro, hacer una predicción o expresar una suposición.", formTitle: "Infinitivo + terminaciones", table: { headers: ["Persona", "Terminación"], rows: [["yo", "-é"], ["tú", "-ás"], ["él / ella / usted", "-á"], ["nosotros/as", "-emos"], ["vosotros/as", "-éis"], ["ellos/as / ustedes", "-án"]] }, extra: "Las mismas terminaciones se añaden a los infinitivos en -ar, -er e -ir.", uses: ["Plan: En el futuro, estudiaré en España.", "Predicción: La educación seguirá siendo un tema central.", "Suposición: Serán las ocho."], irregularTitle: "Raíces irregulares frecuentes", irregular: ["tener → tendr-", "hacer → har-", "poder → podr-", "decir → dir-", "salir → saldr-", "haber → habr-"], example: "En el futuro, las escuelas tendrán nuevos desafíos." }
    }
  },
  {
    id: "condicional",
    category: "tense",
    icon: "🩷",
    content: {
      fr: { title: "Condicional simple", short: "Conditionnel", intro: "Pour exprimer une hypothèse, un souhait, un conseil ou une demande polie.", formTitle: "Infinitif + terminaisons", table: { headers: ["Personne", "Terminaison"], rows: [["yo", "-ía"], ["tú", "-ías"], ["él / ella / usted", "-ía"], ["nosotros/as", "-íamos"], ["vosotros/as", "-íais"], ["ellos/as / ustedes", "-ían"]] }, extra: "Les mêmes radicaux irréguliers qu'au futur : tendría, haría, podría, diría…", uses: ["Hypothèse : Con más recursos, la escuela ofrecería más oportunidades.", "Conseil : Deberías justificar esta idea con un ejemplo.", "Politesse : ¿Podría repetir la pregunta?"], irregularTitle: "Radicaux irréguliers", irregular: ["tener → tendría", "hacer → haría", "poder → podría", "decir → diría", "salir → saldría"], example: "Con más tiempo, Gabriela seguiría estudiando." },
      es: { title: "Condicional simple", short: "Hipótesis, deseo y consejo", intro: "Se usa para expresar una hipótesis, un deseo, un consejo o una petición cortés.", formTitle: "Infinitivo + terminaciones", table: { headers: ["Persona", "Terminación"], rows: [["yo", "-ía"], ["tú", "-ías"], ["él / ella / usted", "-ía"], ["nosotros/as", "-íamos"], ["vosotros/as", "-íais"], ["ellos/as / ustedes", "-ían"]] }, extra: "Utiliza las mismas raíces irregulares que en futuro: tendría, haría, podría, diría…", uses: ["Hipótesis: Con más recursos, la escuela ofrecería más oportunidades.", "Consejo: Deberías justificar esta idea con un ejemplo.", "Cortesía: ¿Podría repetir la pregunta?"], irregularTitle: "Raíces irregulares", irregular: ["tener → tendría", "hacer → haría", "poder → podría", "decir → diría", "salir → saldría"], example: "Con más tiempo, Gabriela seguiría estudiando." }
    }
  },
  {
    id: "presente-subjuntivo",
    category: "tense",
    icon: "🟦",
    content: {
      fr: { title: "Presente de subjuntivo", short: "Présent du subjonctif", intro: "Après une expression de souhait, de doute, d'émotion ou de nécessité, quand le sujet change.", formTitle: "Formation à partir du « yo »", table: { headers: ["Personne", "-AR", "-ER / -IR"], rows: [["yo", "-e", "-a"], ["tú", "-es", "-as"], ["él / ella / usted", "-e", "-a"], ["nosotros/as", "-emos", "-amos"], ["vosotros/as", "-éis", "-áis"], ["ellos/as / ustedes", "-en", "-an"]] }, extra: "Prends la forme « yo » du présent, enlève -o et ajoute les terminaisons opposées : tengo → tenga; hablamos → hablemos.", uses: ["Souhait : Quiero que los alumnos participen.", "Nécessité : Es importante que la escuela sea accesible.", "Doute : No creo que esta medida resuelva todo."], irregularTitle: "Irréguliers essentiels", irregular: ["ser → sea", "estar → esté", "ir → vaya", "haber → haya", "saber → sepa", "dar → dé"], example: "Es necesario que cada estudiante tenga acceso a la educación." },
      es: { title: "Presente de subjuntivo", short: "Deseo, duda, emoción y necesidad", intro: "Se emplea tras expresiones de deseo, duda, emoción o necesidad cuando cambia el sujeto.", formTitle: "Formación a partir de «yo»", table: { headers: ["Persona", "-AR", "-ER / -IR"], rows: [["yo", "-e", "-a"], ["tú", "-es", "-as"], ["él / ella / usted", "-e", "-a"], ["nosotros/as", "-emos", "-amos"], ["vosotros/as", "-éis", "-áis"], ["ellos/as / ustedes", "-en", "-an"]] }, extra: "Parte de la forma «yo» del presente, quita -o y añade las terminaciones opuestas: tengo → tenga; hablamos → hablemos.", uses: ["Deseo: Quiero que los alumnos participen.", "Necesidad: Es importante que la escuela sea accesible.", "Duda: No creo que esta medida resuelva todo."], irregularTitle: "Irregulares esenciales", irregular: ["ser → sea", "estar → esté", "ir → vaya", "haber → haya", "saber → sepa", "dar → dé"], example: "Es necesario que cada estudiante tenga acceso a la educación." }
    }
  },
  {
    id: "imperfecto-subjuntivo",
    category: "tense",
    icon: "🟪",
    content: {
      fr: { title: "Imperfecto de subjuntivo", short: "Imparfait du subjonctif", intro: "Après une expression qui demande le subjonctif lorsque le verbe principal est au passé, ou pour une hypothèse.", formTitle: "3e personne du pluriel de l'indefinido + terminaison", table: { headers: ["Personne", "Forme en -RA"], rows: [["yo", "-ra"], ["tú", "-ras"], ["él / ella / usted", "-ra"], ["nosotros/as", "-ramos"], ["vosotros/as", "-rais"], ["ellos/as / ustedes", "-ran"]] }, extra: "Retire -ron de la 3e personne du pluriel : hablaron → hablara; tuvieron → tuviera. Attention à l'accent de nosotros : habláramos.", uses: ["Subjonctif dans le passé : Quería que sus alumnos aprendieran.", "Hypothèse : Si tuviera más tiempo, leería otro capítulo."], irregularTitle: "Repère la racine d'indefinido", irregular: ["tener → tuvieron → tuviera", "estar → estuvieron → estuviera", "hacer → hicieron → hiciera", "ser / ir → fueron → fuera", "decir → dijeron → dijera"], example: "La maestra quería que todos los niños pudieran estudiar." },
      es: { title: "Imperfecto de subjuntivo", short: "Deseo pasado e hipótesis", intro: "Aparece con expresiones que exigen subjuntivo cuando el verbo principal está en pasado, y en algunas hipótesis.", formTitle: "3.ª persona plural del indefinido + terminación", table: { headers: ["Persona", "Forma en -RA"], rows: [["yo", "-ra"], ["tú", "-ras"], ["él / ella / usted", "-ra"], ["nosotros/as", "-ramos"], ["vosotros/as", "-rais"], ["ellos/as / ustedes", "-ran"]] }, extra: "Quita -ron de la 3.ª persona plural: hablaron → hablara; tuvieron → tuviera. Atención a la tilde en nosotros: habláramos.", uses: ["Subjuntivo en pasado: Quería que sus alumnos aprendieran.", "Hipótesis: Si tuviera más tiempo, leería otro capítulo."], irregularTitle: "Identifica la raíz del indefinido", irregular: ["tener → tuvieron → tuviera", "estar → estuvieron → estuviera", "hacer → hicieron → hiciera", "ser / ir → fueron → fuera", "decir → dijeron → dijera"], example: "La maestra quería que todos los niños pudieran estudiar." }
    }
  },
  {
    id: "imperativo",
    category: "tense",
    icon: "🟧",
    content: {
      fr: { title: "Imperativo", short: "Donner un conseil ou une consigne", intro: "Pour donner un ordre, un conseil ou une consigne. Les formes affirmatives et négatives ne se construisent pas toujours de la même façon.", formTitle: "Formes régulières utiles", table: { headers: ["Personne", "hablar", "comer", "vivir"], rows: [["tú +", "habla", "come", "vive"], ["usted +", "hable", "coma", "viva"], ["nosotros/as +", "hablemos", "comamos", "vivamos"], ["vosotros/as +", "hablad", "comed", "vivid"], ["ustedes +", "hablen", "coman", "vivan"], ["tú −", "no hables", "no comas", "no vivas"]] }, extra: "Pour les formes négatives, utilise le présent du subjonctif : no hables, no coma, no vivamos. Les pronoms se placent après l'affirmatif (explícalo) et avant le négatif (no lo expliques).", uses: ["Consigne : Lee el documento con atención.", "Conseil : Compara los dos puntos de vista.", "Interdiction : No confundas el imperfecto con el indefinido."], irregularTitle: "Formes à mémoriser", irregular: ["decir → di", "hacer → haz", "ir → ve", "poner → pon", "salir → sal", "ser → sé", "tener → ten", "venir → ven"], example: "Explica tu idea, cita un ejemplo y no olvides concluir." },
      es: { title: "Imperativo", short: "Órdenes, consejos e instrucciones", intro: "Se usa para dar una orden, un consejo o una instrucción. Las formas afirmativas y negativas no siempre se construyen igual.", formTitle: "Formas regulares útiles", table: { headers: ["Persona", "hablar", "comer", "vivir"], rows: [["tú +", "habla", "come", "vive"], ["usted +", "hable", "coma", "viva"], ["nosotros/as +", "hablemos", "comamos", "vivamos"], ["vosotros/as +", "hablad", "comed", "vivid"], ["ustedes +", "hablen", "coman", "vivan"], ["tú −", "no hables", "no comas", "no vivas"]] }, extra: "Para las formas negativas, utiliza el presente de subjuntivo: no hables, no coma, no vivamos. Los pronombres van detrás del afirmativo (explícalo) y delante del negativo (no lo expliques).", uses: ["Instrucción: Lee el documento con atención.", "Consejo: Compara los dos puntos de vista.", "Prohibición: No confundas el imperfecto con el indefinido."], irregularTitle: "Formas que conviene memorizar", irregular: ["decir → di", "hacer → haz", "ir → ve", "poner → pon", "salir → sal", "ser → sé", "tener → ten", "venir → ven"], example: "Explica tu idea, cita un ejemplo y no olvides concluir." }
    }
  }
];

const translations = {
  fr: {
    skip: "Aller aux fiches", brandLabel: "Revision Bachi — accueil", navLabel: "Navigation principale", filterLabel: "Filtrer par matière", scrollExplore: "DÉFILE POUR EXPLORER",
    heroArtLabel: "Illustration d'un bureau de révision", statsLabel: "Contenu du site", artSheet: "FICHE Nº 04", artSubject: "HISTOIRE · TERMINALE",
    artNote: "Une démocratie qui se construit.", galleryLabelOne: "01 / TERRITOIRES", galleryTitleOne: "Séville, entre héritage et mouvement",
    galleryLabelTwo: "02 / GÉOGRAPHIE", galleryTitleTwo: "Lire un paysage", galleryLabelThree: "03 / MÉMOIRES", galleryTitleThree: "Les murs se souviennent",
    galleryAltOne: "Vue de la Plaza de España à Séville", galleryAltTwo: "Paysage rural espagnol au coucher du soleil", galleryAltThree: "Rue historique dans une ville espagnole",
    navSheets: "Les fiches", navGrammar: "Grammaire", navMethod: "La méthode", navExam: "Les épreuves", navWorks: "Les œuvres", navArchive: "Annales", navAbout: "À propos", start: "Commencer",
    heroEyebrow: "TON ESPACE DE RÉVISION BACHIBAC", heroPill: "TERMINALE · ÉDITION 2027", heroTitle: "Moins de stress.<br /><span>Plus de déclics.</span>",
    heroDescription: "Des fiches claires, des idées qui restent et un petit pas de plus chaque jour. On révise ensemble ?",
    exploreSheets: "Explorer les fiches", howItWorks: "Comment ça marche",
    heroProof: "<strong>Une notion à la fois.</strong><br />À ton rythme, dans les deux langues.",
    artLabelOne: "COMPRENDRE", artLabelTwo: "RÉVISER À TA FAÇON", heroBottom: "HISTOIRE · GÉOGRAPHIE · LITTÉRATURE ESPAGNOLE",
    statSheets: "fiches pour réviser", statSubjects: "matières essentielles", statLanguages: "un parcours bilingue", statNote: "Le progrès, pas la perfection.",
    sheetsEyebrow: "TA BOÎTE À OUTILS", sheetsTitle: "Les idées clés,<br /><span>sans le brouillard.</span>",
    sheetsIntro: "Choisis un thème, explore sa fiche, puis teste-toi. Pas besoin de tout retenir d'un coup.",
    gramEyebrow: "GRAMMAIRE SANS PANIQUE", gramTitle: "Les bons mots.<br /><span>Les bons temps.</span>",
    gramIntro: "Du vocabulaire utile et des fiches claires pour choisir et former les temps espagnols.",
    grammarFilterLabel: "Filtrer les fiches de grammaire", gramFilterAll: "Tout voir", gramFilterVocab: "Vocabulaire", gramFilterTenses: "Temps verbaux",
    gramWord: "Expression en espagnol", gramMeaning: "Sens / emploi", gramAlternatives: "Synonymes / termes proches", gramExample: "Exemple",
    gramUses: "Quand l'employer", gramFormation: "Formation", gramIrregulars: "Formes irrégulières",
    gramOpen: "Ouvrir la fiche", gramCategoryVocab: "VOCABULAIRE", gramCategoryTense: "TEMPS VERBAL",
    worksEyebrow: "LECTURES & ANALYSES", worksTitle: "Les œuvres,<br /><span>en profondeur.</span>",
    worksIntro: "Résumé, parcours de lecture, passages à analyser et repères sur les auteurs.",
    workNovel: "ROMAN", workText: "ŒUVRE AU PROGRAMME",
    workHistoriaSummary: "Le parcours de Gabriela, institutrice, dans une Espagne en pleine transformation.",
    workLinesSummary: "Une œuvre hybride sur les récits, la mémoire et le lien entre fiction et réalité.",
    workLinesAuthor: "Luis Landero", workOpen: "Ouvrir la fiche de lecture",
    workOpenHistoria: "Ouvrir la fiche de Historia de una maestra", workOpenLines: "Ouvrir la fiche de Entre líneas",
    worksNote: "Les œuvres au programme peuvent varier selon les classes et les années.",
    workBack: "Retour aux œuvres", workSummary: "Résumé", workAuthor: "L'autrice", workSource: "Référence universitaire",
    workReadingPath: "Parcours de lecture", workPassages: "Passages importants à analyser",
    workCharacters: "Personnages", workThemes: "Thèmes clés", workCitations: "Phrases-clés reformulées",
    workCitationNote: "Ces formulations résument des idées de l'œuvre, ce ne sont pas des citations exactes. Si tu dois citer le texte, choisis la phrase directement dans ton exemplaire.",
    workNeedSource: "J'identifie le bon texte avant de préparer la fiche.",
    workNeedSourceDetails: "Il existe plusieurs œuvres intitulées « Entre líneas ». Il me faut le nom de l'auteur (ou une photo du titre / de ta liste de lecture) pour rédiger le bon résumé, les passages et les repères.",
    filterAll: "Tout voir <span>24</span>", filterHistory: "Histoire <span>10</span>", filterGeography: "Géographie <span>09</span>", filterLiterature: "Littérature <span>05</span>",
    searchPlaceholder: "Chercher un thème…", noResults: "Aucune fiche ne correspond. Essaie un autre mot-clé.",
    progressStart: "Tu n'as pas encore commencé — choisis une fiche pour te lancer.",
    progressPartial: "fiches terminées — chaque petit pas compte.", progressDone: "Bravo ! Toutes les fiches sont terminées.",
    curriculumNote: "<strong>Un repère utile :</strong> les programmes d'histoire-géographie sont nationaux. En littérature, les œuvres étudiées peuvent varier selon les classes et les années ; ces fiches couvrent les grands repères et méthodes, pas une liste figée d'œuvres au programme.",
    methodEyebrow: "UNE MÉTHODE QUI TIENT LA ROUTE", methodTitle: "Comprendre.<br /><span>Se rappeler.</span><br />Réussir.",
    methodDescription: "Relis moins. Récupère l'information de mémoire, vérifie, puis reviens-y plus tard. C'est l'effort qui fait la différence.",
    tryMethod: "Tester la méthode", stepOneTitle: "Lis pour comprendre", stepOneBody: "Repère les dates, les notions et les liens de cause à effet. Pas de surlignage arc-en-ciel.",
    stepTwoTitle: "Cache et rappelle", stepTwoBody: "Retourne la carte et formule la réponse avec tes propres mots, à voix haute ou par écrit.",
    stepThreeTitle: "Reviens-y demain", stepThreeBody: "Une courte révision espacée vaut mieux qu'une longue nuit blanche. Tu construis des réflexes.",
    examEyebrow: "LE MODE EXAMEN, SANS PANIQUE", examTitle: "Tu sais plus<br /><span>que tu ne crois.</span>",
    examIntro: "Des méthodes pas-à-pas pour organiser tes idées et montrer ce que tu sais. Adapte toujours ta réponse au sujet et aux consignes de ton professeur.",
    examHistoryLabel: "HISTOIRE", examHistoryTitle: "Construire une composition",
    examHistoryIntro: "Une réponse organisée, avec une idée directrice et des repères précis.",
    examHistoryStepOneTitle: "Décode le sujet", examHistoryStepOne: "Repère le verbe, les dates, les lieux et les mots-clés.",
    examHistoryStepTwoTitle: "Pose ta question", examHistoryStepTwo: "Transforme le sujet en une problématique claire.",
    examHistoryStepThreeTitle: "Bâtis ton plan", examHistoryStepThree: "Classe tes idées en 2 ou 3 parties qui répondent au sujet.",
    examHistoryStepFourTitle: "Prouve chaque idée", examHistoryStepFour: "Ajoute dates, acteurs et exemples, puis explique leur intérêt.",
    examHistoryStepFiveTitle: "Conclue franchement", examHistoryStepFive: "Réponds à la problématique en quelques phrases.",
    examHistoryReminder: "✦ Repère → question → plan → preuves",
    examGeoLabel: "GÉOGRAPHIE", examGeoTitle: "Lire un document avec méthode",
    examGeoIntro: "Décris ce que tu observes, puis explique ce que ça révèle sur l’espace.",
    examGeoStepOneTitle: "Présente la source", examGeoStepOne: "Nature, date, auteur, échelle et territoire représenté.",
    examGeoStepTwoTitle: "Lis la légende ou les données", examGeoStepTwo: "Choisis un chiffre, un lieu ou un contraste précis à citer.",
    examGeoStepThreeTitle: "Fais ressortir l’organisation", examGeoStepThree: "Repère les centres, les axes, les marges et les évolutions.",
    examGeoStepFourTitle: "Explique avec le cours", examGeoStepFour: "Relie l’observation à une notion et à un exemple situé.",
    examGeoStepFiveTitle: "Garde du recul", examGeoStepFive: "Précise ce que le document montre — et ce qu’il ne montre pas.",
    examGeoReminder: "✦ Je vois… / Cela s’explique par…",
    examLitLabel: "LITTÉRATURE ESPAGNOLE", examLitTitle: "Analyser un texte, pas le résumer",
    examLitIntro: "Chaque interprétation s’appuie sur un détail du texte et explique son effet.",
    examLitStepOneTitle: "Situe l’extrait", examLitStepOne: "Repère l’œuvre, la voix, la situation et le contexte utile.",
    examLitStepTwoTitle: "Trouve l’enjeu", examLitStepTwo: "Demande-toi ce que le texte fait comprendre ou ressentir.",
    examLitStepThreeTitle: "Organise tes axes", examLitStepThree: "Construis 2 ou 3 idées qui font avancer ton interprétation.",
    examLitStepFourTitle: "Cite et analyse", examLitStepFour: "Courte citation, procédé repéré, effet expliqué : les trois vont ensemble.",
    examLitStepFiveTitle: "Relie au sens", examLitStepFive: "Montre comment les choix d’écriture servent l’idée principale.",
    examLitReminder: "✦ Idée + citation + interprétation",
    examEsLabel: "RÉDIGER EN ESPAGNOL", examEsTitle: "Fais entendre ta pensée",
    examEsIntro: "Une langue claire et des arguments bien reliés valent mieux que des phrases compliquées.",
    examEsStepOneTitle: "Réponds à la consigne", examEsStepOne: "Prends position ou annonce clairement l’idée que tu défends.",
    examEsStepTwoTitle: "Un paragraphe, une idée", examEsStepTwo: "Explique l’argument et appuie-le sur un exemple pertinent.",
    examEsStepThreeTitle: "Relie tes idées", examEsStepThree: "Utilise des connecteurs pour guider la lecture, sans les empiler.",
    examEsStepFourTitle: "Choisis des phrases sûres", examEsStepFour: "Vérifie les temps, les accords, les accents et les mots de liaison.",
    examEsStepFiveTitle: "Garde 5 minutes pour relire", examEsStepFive: "Corrige d’abord les erreurs que tu sais repérer facilement.",
    examEsReminder: "✦ Consigne → idée → exemple → relecture",
    examOralLabel: "EXPRESSION ORALE EN ESPAGNOL", examOralTitle: "Prendre la parole avec méthode",
    examOralIntro: "Structure ton intervention, appuie tes idées sur des exemples et parle sans lire un texte rédigé.",
    examOralStepOneTitle: "Clarifie le format", examOralStepOne: "Vérifie le sujet, la durée, le support et l'échange attendu.",
    examOralStepTwoTitle: "Prépare ta réponse", examOralStepTwo: "Choisis une idée directrice, deux ou trois étapes et des exemples.",
    examOralStepThreeTitle: "Lance clairement l'exposé", examOralStepThree: "Présente le thème, la question et le chemin que tu vas suivre.",
    examOralStepFourTitle: "Développe sans lire", examOralStepFour: "Utilise des notes brèves, des phrases claires et des transitions.",
    examOralStepFiveTitle: "Conclue et échange", examOralStepFive: "Réponds au sujet, écoute la question et reformule si besoin.",
    examOralReminder: "✦ sujet → idée → exemples → échange",
    examFootnote: "Petit rappel : les formats et consignes peuvent varier. Le sujet et les indications de ton professeur passent toujours en premier.",
    examOpen: "Voir le plan détaillé",
    coefficientEyebrow: "BACCALAURÉAT · SESSION",
    coefficientTitle: "Les coefficients en un coup d’œil",
    coefficientIntro: "Une vue claire de la répartition des coefficients du Bac général et des épreuves spécifiques Bachibac.",
    coefficientTotalLabel: "coefficients au total",
    coefficientBachibacLabel: "coefficients spécifiques Bachibac",
    coefficientBachibacCaption: "épreuves spécifiques",
    coefficientShareLabel: "du total",
    coefficientGroupTerminal: "Épreuves terminales",
    coefficientGroupContinuous: "Contrôle continu",
    coefficientGroupAnticipated: "Épreuve anticipée",
    coefficientNote: "Les sous-totaux sont recalculés à partir des coefficients détaillés. Vérifie les règles officielles de ta session.",
    contentLoadError: "Les ajouts éditables ne peuvent pas être chargés ici. Ouvre le site publié (maelleejreboul-hub.github.io/bachi) pour voir les dernières fiches et le graphique.",
    contentInvalidError: "Le fichier de contenus en ligne est invalide. Les fiches principales restent disponibles, mais les ajouts ne sont pas affichés.",
    practiceEyebrow: "S'ENTRAÎNER POUR DE VRAI", practiceTitle: "Annales &amp;<br /><span>bac blanc.</span>",
    practiceIntro: "Les sujets officiels sont clairement distingués des exercices originaux. Entraîne-toi sur les quatre formats, puis vérifie ton raisonnement.",
    archiveOfficialTitle: "Annales officielles", archiveOfficialText: "Sujets écrits de Bachibac publiés par l'Académie de Normandie : littérature et histoire-géographie, classés par session.",
    archiveOfficialLink: "Consulter les sujets officiels", archiveNotice: "Les formats, durées et consignes peuvent évoluer : vérifie toujours la session et les indications de ton professeur.",
    practiceTitleHistory: "Composition d'histoire", practiceTitleGeography: "Analyse de documents en géographie",
    practiceTitleLiterature: "Analyse littéraire en espagnol", practiceTitleWriting: "Expression écrite en espagnol",
    practiceCardHistory: "Sujet original · argumenter avec des repères historiques",
    practiceCardGeography: "Sujet original · analyser un jeu de données fictif",
    practiceCardLiterature: "Sujet original · commenter un court texte inédit",
    practiceCardWriting: "Sujet original · défendre un point de vue en espagnol",
    practiceOpen: "Ouvrir le sujet d'entraînement", trainingBack: "Retour aux annales et entraînements",
    trainingPrompt: "Consigne", trainingSupport: "Document / support", trainingQuestions: "Travail demandé",
    trainingCorrection: "Pistes de correction", trainingNote: "Sujet pédagogique original, non officiel. Adapte le temps et la longueur aux consignes données en classe.",
    galleryEyebrow: "UN PEU D'INSPIRATION", galleryTitle: "Des lieux, des voix,<br /><span>des histoires.</span>",
    galleryIntro: "L'histoire se lit aussi dans les paysages et les traces qu'on laisse derrière soi.",
    galleryCaption: "Observer, c'est déjà commencer à comprendre.",
    aboutEyebrow: "POUR LE PARCOURS BACHIBAC", aboutTitle: "Deux langues.<br /><span>Un même élan.</span>",
    aboutDescription: "Revision Bachi est un espace de révision pensé pour les élèves de Terminale Bachibac. Des repères accessibles pour naviguer entre les programmes français et espagnols, gagner en confiance et avancer à ton rythme.",
    aboutDisclaimer: "Un support de révision, pas un remplacement de tes cours : vérifie toujours les consignes et les œuvres données par ton professeur.",
    libraryLink: "Toutes les fiches détaillées", quizLibraryLink: "Tous les quiz", teacherGuide: "Guide enseignants",
    backToSheets: "À toi de jouer", footerLine: "Fait avec soin pour celles et ceux qui avancent entre deux cultures.", backTop: "Retour en haut ↑",
    subject: { history: "Histoire", geography: "Géographie", literature: "Littérature" },
    open: "Ouvrir la fiche", complete: "Marquer comme révisée", completed: "Révisée", completeAction: "Marquer comme révisée",
    detailBackSheet: "Retour aux fiches", detailBackMethod: "Retour aux épreuves", detailBackGrammar: "Retour à la grammaire",
    detailPurpose: "L'objectif", detailExplanation: "Pourquoi cette étape compte", detailFormulation: "Formulation possible",
    detailTemplate: "Le plan à retenir", detailReminder: "À adapter au sujet et aux consignes de ton professeur.",
    detailReview: "Marquer comme révisée", detailReviewed: "Fiche révisée",
    lead: "L'ESSENTIEL", facts: "REPÈRES À RETENIR", dates: "DATES & NOTIONS", takeaway: "À GARDER EN TÊTE",
    selfTest: "CARTE MÉMOIRE", flashcardDeck: "CARTES MÉMOIRE", flashcardCounter: "Carte", flashcardDatePrompt: "Que faut-il retenir de {date} ?", flashcardPrevious: "Précédente", flashcardNext: "Suivante",
    hideAnswer: "Masquer la réponse", revealAnswer: "Voir la réponse", close: "Fermer", question: "À toi : ",
    navQuiz: "Quiz", quizEyebrow: "PETITS QUIZ, GRANDS DÉCLICS", quizTitle: "Teste tes repères.<br /><span>À ton rythme.</span>",
    quizIntro: "Un quiz bilingue par matière, avec une correction immédiate pour comprendre tes erreurs.",
    quizStart: "Commencer le quiz", quizNext: "Question suivante", quizFinish: "Voir mon score", quizRetry: "Recommencer",
    quizQuestion: "Question", quizCorrect: "Bien joué !", quizIncorrect: "Pas tout à fait.", quizExplanation: "À retenir",
    quizScore: "Ton score", quizResult: "Quiz terminé", diagramsTitle: "SCHÉMAS DU COURS",
    diagramModeLabel: "Version du schéma", diagramBlank: "À compléter", diagramCorrected: "Corrigé",
    diagramBlankHint: "Essaie de compléter le schéma à partir de ton cours, puis affiche la correction.",
    diagramReviewHint: "Compare la correction avec ton cours et vérifie les notions que tu veux retenir.",
    diagramBlankLine: "________________", diagramBaseline: "Ligne de base / côte", diagramNauticalMiles: "milles nautiques",
    searchTitle: "Chercher parmi les fiches", menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu"
  },
  es: {
    skip: "Ir a las fichas", brandLabel: "Revision Bachi — inicio", navLabel: "Navegación principal", filterLabel: "Filtrar por materia", scrollExplore: "DESLIZA PARA EXPLORAR",
    heroArtLabel: "Ilustración de un escritorio de estudio", statsLabel: "Contenido del sitio", artSheet: "FICHA Nº 04", artSubject: "HISTORIA · TERMINALE",
    artNote: "Una democracia en construcción.", galleryLabelOne: "01 / TERRITORIOS", galleryTitleOne: "Sevilla, entre herencia y cambio",
    galleryLabelTwo: "02 / GEOGRAFÍA", galleryTitleTwo: "Leer un paisaje", galleryLabelThree: "03 / MEMORIA", galleryTitleThree: "Las paredes recuerdan",
    galleryAltOne: "Vista de la Plaza de España en Sevilla", galleryAltTwo: "Paisaje rural español al atardecer", galleryAltThree: "Calle histórica en una ciudad española",
    navSheets: "Las fichas", navGrammar: "Gramática", navMethod: "El método", navExam: "Los exámenes", navWorks: "Las obras", navArchive: "Exámenes pasados", navAbout: "Acerca de", start: "Empezar",
    heroEyebrow: "TU ESPACIO DE REPASO BACHIBAC", heroPill: "TERMINALE · EDICIÓN 2027", heroTitle: "Menos estrés.<br /><span>Más claridad.</span>",
    heroDescription: "Fichas claras, ideas que permanecen y un pequeño paso cada día. ¿Repasamos juntos?",
    exploreSheets: "Explorar las fichas", howItWorks: "Cómo funciona",
    heroProof: "<strong>Una idea a la vez.</strong><br />A tu ritmo, en las dos lenguas.",
    artLabelOne: "COMPRENDER", artLabelTwo: "REPASAR A TU MANERA", heroBottom: "HISTORIA · GEOGRAFÍA · LITERATURA ESPAÑOLA",
    statSheets: "fichas para repasar", statSubjects: "materias esenciales", statLanguages: "un recorrido bilingüe", statNote: "Progreso, no perfección.",
    sheetsEyebrow: "TU CAJA DE HERRAMIENTAS", sheetsTitle: "Las ideas clave,<br /><span>sin confusión.</span>",
    sheetsIntro: "Elige un tema, explora su ficha y ponte a prueba. No hace falta memorizarlo todo de golpe.",
    gramEyebrow: "GRAMÁTICA SIN PÁNICO", gramTitle: "Las palabras justas.<br /><span>Los tiempos clave.</span>",
    gramIntro: "Vocabulario útil y fichas claras para elegir y formar los tiempos verbales en español.",
    grammarFilterLabel: "Filtrar las fichas de gramática", gramFilterAll: "Ver todo", gramFilterVocab: "Vocabulario", gramFilterTenses: "Tiempos verbales",
    gramWord: "Expresión en español", gramMeaning: "Significado / uso", gramAlternatives: "Sinónimos / términos cercanos", gramExample: "Ejemplo",
    gramUses: "Cuándo usarlo", gramFormation: "Formación", gramIrregulars: "Formas irregulares",
    gramOpen: "Abrir la ficha", gramCategoryVocab: "VOCABULARIO", gramCategoryTense: "TIEMPO VERBAL",
    worksEyebrow: "LECTURAS Y ANÁLISIS", worksTitle: "Las obras,<br /><span>a fondo.</span>",
    worksIntro: "Resumen, recorrido de lectura, pasajes para analizar e información sobre los autores.",
    workNovel: "NOVELA", workText: "OBRA DEL PROGRAMA",
    workHistoriaSummary: "El recorrido de Gabriela, maestra, en una España en plena transformación.",
    workLinesSummary: "Una obra híbrida sobre los relatos, la memoria y el vínculo entre ficción y realidad.",
    workLinesAuthor: "Luis Landero", workOpen: "Abrir la ficha de lectura",
    workOpenHistoria: "Abrir la ficha de Historia de una maestra", workOpenLines: "Abrir la ficha de Entre líneas",
    worksNote: "Las obras del programa pueden variar según el centro y el curso.",
    workBack: "Volver a las obras", workSummary: "Resumen", workAuthor: "La autora", workSource: "Referencia académica",
    workReadingPath: "Recorrido de lectura", workPassages: "Pasajes importantes para analizar",
    workCharacters: "Personajes", workThemes: "Temas clave", workCitations: "Ideas clave reformuladas",
    workCitationNote: "Estas formulaciones resumen ideas de la obra; no son citas literales. Si necesitas citar el texto, elige la frase directamente en tu ejemplar.",
    workNeedSource: "Identifico el texto correcto antes de preparar la ficha.",
    workNeedSourceDetails: "Hay varias obras tituladas «Entre líneas». Necesito el nombre del autor (o una foto de la portada / de tu lista de lectura) para redactar el resumen y seleccionar los pasajes adecuados.",
    filterAll: "Ver todo <span>24</span>", filterHistory: "Historia <span>10</span>", filterGeography: "Geografía <span>09</span>", filterLiterature: "Literatura <span>05</span>",
    searchPlaceholder: "Buscar un tema…", noResults: "No hay fichas que coincidan. Prueba con otra palabra.",
    progressStart: "Todavía no has empezado — elige una ficha para comenzar.",
    progressPartial: "fichas completadas — cada pequeño paso cuenta.", progressDone: "¡Enhorabuena! Has terminado todas las fichas.",
    curriculumNote: "<strong>Una referencia útil:</strong> los programas de historia y geografía son nacionales. En literatura, las obras estudiadas pueden variar según el centro y el curso; estas fichas cubren los grandes referentes y métodos, no una lista fija de obras obligatorias.",
    methodEyebrow: "UN MÉTODO QUE FUNCIONA", methodTitle: "Comprender.<br /><span>Recordar.</span><br />Avanzar.",
    methodDescription: "Lee menos veces. Intenta recordar la información, compruébala y vuelve a ella más tarde. El esfuerzo marca la diferencia.",
    tryMethod: "Probar el método", stepOneTitle: "Lee para comprender", stepOneBody: "Identifica fechas, conceptos y relaciones de causa y efecto. No hace falta subrayarlo todo.",
    stepTwoTitle: "Tapa y recuerda", stepTwoBody: "Gira la tarjeta y formula la respuesta con tus propias palabras, en voz alta o por escrito.",
    stepThreeTitle: "Vuelve mañana", stepThreeBody: "Un repaso breve y espaciado es mejor que una noche en vela. Así construyes automatismos.",
    examEyebrow: "MODO EXAMEN, SIN PÁNICO", examTitle: "Sabes más<br /><span>de lo que crees.</span>",
    examIntro: "Métodos paso a paso para organizar tus ideas y demostrar lo que sabes. Adapta siempre la respuesta al enunciado y a las indicaciones de tu profesor.",
    examHistoryLabel: "HISTORIA", examHistoryTitle: "Construir una composición",
    examHistoryIntro: "Una respuesta organizada, con una idea directriz y referencias precisas.",
    examHistoryStepOneTitle: "Descifra el enunciado", examHistoryStepOne: "Identifica el verbo, las fechas, los lugares y las palabras clave.",
    examHistoryStepTwoTitle: "Formula la pregunta", examHistoryStepTwo: "Convierte el tema en una problemática clara.",
    examHistoryStepThreeTitle: "Prepara el plan", examHistoryStepThree: "Ordena tus ideas en 2 o 3 partes que respondan al tema.",
    examHistoryStepFourTitle: "Demuestra cada idea", examHistoryStepFour: "Añade fechas, actores y ejemplos; explica por qué son relevantes.",
    examHistoryStepFiveTitle: "Concluye con claridad", examHistoryStepFive: "Responde a la problemática en unas pocas frases.",
    examHistoryReminder: "✦ Referencias → pregunta → plan → pruebas",
    examGeoLabel: "GEOGRAFÍA", examGeoTitle: "Analizar un documento paso a paso",
    examGeoIntro: "Describe lo que observas y explica qué revela sobre el espacio.",
    examGeoStepOneTitle: "Presenta la fuente", examGeoStepOne: "Tipo, fecha, autor, escala y territorio representado.",
    examGeoStepTwoTitle: "Lee la leyenda o los datos", examGeoStepTwo: "Elige una cifra, un lugar o un contraste concreto para citar.",
    examGeoStepThreeTitle: "Reconoce la organización", examGeoStepThree: "Localiza centros, ejes, periferias y cambios.",
    examGeoStepFourTitle: "Explica con lo aprendido", examGeoStepFour: "Relaciona la observación con un concepto y un ejemplo situado.",
    examGeoStepFiveTitle: "Mantén la perspectiva", examGeoStepFive: "Aclara qué muestra el documento y qué no permite afirmar.",
    examGeoReminder: "✦ Observo… / Se explica por…",
    examLitLabel: "LITERATURA ESPAÑOLA", examLitTitle: "Analizar un texto, no resumirlo",
    examLitIntro: "Cada interpretación se apoya en un detalle del texto y explica su efecto.",
    examLitStepOneTitle: "Sitúa el fragmento", examLitStepOne: "Identifica la obra, la voz, la situación y el contexto necesario.",
    examLitStepTwoTitle: "Encuentra el tema central", examLitStepTwo: "Pregúntate qué hace comprender o sentir el texto.",
    examLitStepThreeTitle: "Organiza tus ideas", examLitStepThree: "Construye 2 o 3 ejes que desarrollen tu interpretación.",
    examLitStepFourTitle: "Cita y analiza", examLitStepFour: "Cita breve, recurso identificado y efecto explicado: van juntos.",
    examLitStepFiveTitle: "Conecta con el sentido", examLitStepFive: "Muestra cómo las decisiones de escritura sostienen la idea principal.",
    examLitReminder: "✦ Idea + cita + interpretación",
    examEsLabel: "ESCRIBIR EN ESPAÑOL", examEsTitle: "Haz que se entienda tu idea",
    examEsIntro: "Un lenguaje claro y argumentos bien conectados valen más que frases complicadas.",
    examEsStepOneTitle: "Responde a la consigna", examEsStepOne: "Expón tu postura o la idea que vas a defender.",
    examEsStepTwoTitle: "Un párrafo, una idea", examEsStepTwo: "Explica el argumento y apóyalo con un ejemplo pertinente.",
    examEsStepThreeTitle: "Conecta tus ideas", examEsStepThree: "Usa conectores para guiar la lectura, sin acumularlos.",
    examEsStepFourTitle: "Elige frases seguras", examEsStepFour: "Revisa tiempos verbales, concordancia, tildes y conectores.",
    examEsStepFiveTitle: "Reserva 5 minutos para revisar", examEsStepFive: "Corrige primero los errores que puedas detectar fácilmente.",
    examEsReminder: "✦ Consigna → idea → ejemplo → revisión",
    examOralLabel: "EXPRESIÓN ORAL EN ESPAÑOL", examOralTitle: "Hablar con método",
    examOralIntro: "Organiza tu intervención, apoya las ideas con ejemplos y habla sin leer un texto redactado.",
    examOralStepOneTitle: "Aclara el formato", examOralStepOne: "Comprueba el tema, el tiempo, el apoyo y si habrá intercambio.",
    examOralStepTwoTitle: "Prepara tu respuesta", examOralStepTwo: "Elige una idea principal, dos o tres partes y ejemplos.",
    examOralStepThreeTitle: "Abre con claridad", examOralStepThree: "Presenta el tema, la pregunta y el recorrido de tu exposición.",
    examOralStepFourTitle: "Desarrolla sin leer", examOralStepFour: "Usa notas breves, frases claras y transiciones.",
    examOralStepFiveTitle: "Concluye y dialoga", examOralStepFive: "Responde al tema, escucha la pregunta y reformúlala si hace falta.",
    examOralReminder: "✦ tema → idea → ejemplos → intercambio",
    examFootnote: "Recuerda: los formatos y las consignas pueden variar. El enunciado y las indicaciones de tu profesor son prioritarios.",
    examOpen: "Ver el plan detallado",
    coefficientEyebrow: "BACHILLERATO · CONVOCATORIA",
    coefficientTitle: "Los coeficientes de un vistazo",
    coefficientIntro: "Una visión clara del reparto de coeficientes del Bachillerato general y de las pruebas específicas del Bachibac.",
    coefficientTotalLabel: "coeficientes en total",
    coefficientBachibacLabel: "coeficientes específicos Bachibac",
    coefficientBachibacCaption: "pruebas específicas",
    coefficientShareLabel: "del total",
    coefficientGroupTerminal: "Pruebas finales",
    coefficientGroupContinuous: "Evaluación continua",
    coefficientGroupAnticipated: "Prueba anticipada",
    coefficientNote: "Los subtotales se recalculan a partir de los coeficientes detallados. Comprueba las normas oficiales de tu convocatoria.",
    contentLoadError: "No se pueden cargar aquí los contenidos editables. Abre el sitio publicado (maelleejreboul-hub.github.io/bachi) para ver las últimas fichas y el gráfico.",
    contentInvalidError: "El archivo de contenidos en línea no es válido. Las fichas principales siguen disponibles, pero no se muestran los añadidos.",
    practiceEyebrow: "PRACTICAR EN SERIO", practiceTitle: "Exámenes pasados &amp;<br /><span>simulacros.</span>",
    practiceIntro: "Los exámenes oficiales se distinguen claramente de los ejercicios originales. Practica los cuatro formatos y comprueba tu razonamiento.",
    archiveOfficialTitle: "Exámenes oficiales", archiveOfficialText: "Pruebas escritas de Bachibac publicadas por la Academia de Normandía: literatura e historia-geografía, organizadas por convocatoria.",
    archiveOfficialLink: "Consultar las pruebas oficiales", archiveNotice: "Los formatos, la duración y las consignas pueden cambiar: comprueba siempre la convocatoria y las indicaciones de tu profesor.",
    practiceTitleHistory: "Composición de historia", practiceTitleGeography: "Análisis de documentos geográficos",
    practiceTitleLiterature: "Análisis literario en español", practiceTitleWriting: "Expresión escrita en español",
    practiceCardHistory: "Tema original · argumentar con referencias históricas",
    practiceCardGeography: "Tema original · analizar datos ficticios",
    practiceCardLiterature: "Tema original · comentar un texto breve inédito",
    practiceCardWriting: "Tema original · defender una postura en español",
    practiceOpen: "Abrir el ejercicio de práctica", trainingBack: "Volver a exámenes pasados y simulacros",
    trainingPrompt: "Consigna", trainingSupport: "Documento / material", trainingQuestions: "Tareas", trainingCorrection: "Orientaciones para corregir",
    trainingNote: "Ejercicio pedagógico original, no oficial. Adapta el tiempo y la extensión a las indicaciones de clase.",
    galleryEyebrow: "UN POCO DE INSPIRACIÓN", galleryTitle: "Lugares, voces,<br /><span>historias.</span>",
    galleryIntro: "La historia también se lee en los paisajes y en las huellas que dejamos.",
    galleryCaption: "Observar ya es empezar a comprender.",
    aboutEyebrow: "PARA EL RECORRIDO BACHIBAC", aboutTitle: "Dos lenguas.<br /><span>Un mismo impulso.</span>",
    aboutDescription: "Revision Bachi es un espacio de repaso pensado para estudiantes de Terminale Bachibac. Referencias accesibles para moverse entre los programas francés y español, ganar confianza y avanzar a tu ritmo.",
    aboutDisclaimer: "Un apoyo para repasar, no un sustituto de tus clases: comprueba siempre las indicaciones y las obras que te haya dado tu profesor.",
    libraryLink: "Todas las fichas detalladas", quizLibraryLink: "Todos los quiz", teacherGuide: "Guía para docentes",
    backToSheets: "Ahora te toca", footerLine: "Hecho con cariño para quienes avanzan entre dos culturas.", backTop: "Volver arriba ↑",
    subject: { history: "Historia", geography: "Geografía", literature: "Literatura" },
    open: "Abrir la ficha", complete: "Marcar como repasada", completed: "Repasada", completeAction: "Marcar como repasada",
    detailBackSheet: "Volver a las fichas", detailBackMethod: "Volver a los exámenes", detailBackGrammar: "Volver a la gramática",
    detailPurpose: "El objetivo", detailExplanation: "Por qué importa este paso", detailFormulation: "Una formulación posible",
    detailTemplate: "El plan que conviene recordar", detailReminder: "Adapta el método al tema y a las indicaciones de tu profesor.",
    detailReview: "Marcar como repasada", detailReviewed: "Ficha repasada",
    lead: "LO ESENCIAL", facts: "IDEAS CLAVE", dates: "FECHAS Y CONCEPTOS", takeaway: "PARA RECORDAR",
    selfTest: "TARJETA DE MEMORIA", flashcardDeck: "TARJETAS DE MEMORIA", flashcardCounter: "Tarjeta", flashcardDatePrompt: "¿Qué hay que recordar sobre {date}?", flashcardPrevious: "Anterior", flashcardNext: "Siguiente",
    hideAnswer: "Ocultar la respuesta", revealAnswer: "Ver la respuesta", close: "Cerrar", question: "Te toca: ",
    navQuiz: "Quiz", quizEyebrow: "PEQUEÑOS QUIZ, GRANDES IDEAS", quizTitle: "Pon a prueba tus ideas.<br /><span>A tu ritmo.</span>",
    quizIntro: "Un quiz bilingüe por materia, con corrección inmediata para entender tus errores.",
    quizStart: "Empezar el quiz", quizNext: "Siguiente pregunta", quizFinish: "Ver mi puntuación", quizRetry: "Repetir",
    quizQuestion: "Pregunta", quizCorrect: "¡Muy bien!", quizIncorrect: "No exactamente.", quizExplanation: "Para recordar",
    quizScore: "Tu puntuación", quizResult: "Quiz terminado", diagramsTitle: "ESQUEMAS DEL CURSO",
    diagramModeLabel: "Versión del esquema", diagramBlank: "Para completar", diagramCorrected: "Corregido",
    diagramBlankHint: "Intenta completar el esquema con tus apuntes y después consulta la solución.",
    diagramReviewHint: "Compara la solución con tus apuntes y repasa los conceptos que quieras recordar.",
    diagramBlankLine: "________________", diagramBaseline: "Línea de base / costa", diagramNauticalMiles: "millas náuticas",
    searchTitle: "Buscar entre las fichas", menuOpen: "Abrir el menú", menuClose: "Cerrar el menú"
  }
};

const quizzes = [
  {
    id: "history",
    title: { fr: "Histoire", es: "Historia" },
    description: { fr: "Guerre froide, décolonisations et Espagne franquiste.", es: "Guerra Fría, descolonizaciones y España franquista." },
    questions: [
      {
        prompt: { fr: "Quel événement marque le début de la politique américaine d'endiguement en 1947 ?", es: "¿Qué acontecimiento marca el inicio de la política estadounidense de contención en 1947?" },
        choices: [
          { fr: "La création de l'ONU", es: "La creación de la ONU" },
          { fr: "La doctrine Truman", es: "La doctrina Truman" },
          { fr: "La conférence de Bandung", es: "La Conferencia de Bandung" },
          { fr: "La crise de Cuba", es: "La crisis de Cuba" }
        ],
        answer: 1,
        explanation: { fr: "La doctrine Truman promet une aide aux États menacés par le communisme ; elle formalise la politique américaine d'endiguement.", es: "La doctrina Truman promete ayuda a los Estados amenazados por el comunismo y formaliza la política estadounidense de contención." }
      },
      {
        prompt: { fr: "Pourquoi la crise de Cuba de 1962 est-elle un moment majeur de la guerre froide ?", es: "¿Por qué la crisis de Cuba de 1962 es un momento clave de la Guerra Fría?" },
        choices: [
          { fr: "Elle met fin à la division de l'Allemagne.", es: "Pone fin a la división de Alemania." },
          { fr: "Elle provoque l'indépendance de Cuba.", es: "Provoca la independencia de Cuba." },
          { fr: "Elle fait craindre un affrontement nucléaire direct entre les deux blocs.", es: "Hace temer un enfrentamiento nuclear directo entre los dos bloques." },
          { fr: "Elle crée l'OTAN.", es: "Crea la OTAN." }
        ],
        answer: 2,
        explanation: { fr: "Le déploiement de missiles soviétiques à Cuba entraîne une confrontation avec les États-Unis et fait craindre une guerre nucléaire.", es: "El despliegue de misiles soviéticos en Cuba provoca un enfrentamiento con Estados Unidos y hace temer una guerra nuclear." }
      },
      {
        prompt: { fr: "Que symbolise la conférence de Bandung de 1955 ?", es: "¿Qué simboliza la Conferencia de Bandung de 1955?" },
        choices: [
          { fr: "La création de l'Union européenne.", es: "La creación de la Unión Europea." },
          { fr: "L'affirmation des pays d'Asie et d'Afrique et leur volonté d'autonomie.", es: "La afirmación de los países de Asia y África y su voluntad de autonomía." },
          { fr: "La fin de la guerre civile espagnole.", es: "El final de la Guerra Civil española." },
          { fr: "La signature du traité de l'Atlantique Nord.", es: "La firma del Tratado del Atlántico Norte." }
        ],
        answer: 1,
        explanation: { fr: "Bandung rassemble des États nouvellement indépendants ou en lutte pour l'indépendance, qui veulent faire entendre une voix distincte des deux blocs.", es: "Bandung reúne a Estados recién independizados o en lucha por la independencia, que quieren hacer oír una voz distinta de los dos bloques." }
      },
      {
        prompt: { fr: "Quel est l'objectif principal du Plan de stabilisation espagnol de 1959 ?", es: "¿Cuál es el objetivo principal del Plan de Estabilización español de 1959?" },
        choices: [
          { fr: "Rétablir la monarchie parlementaire.", es: "Restablecer la monarquía parlamentaria." },
          { fr: "Mettre fin à la dictature franquiste.", es: "Poner fin a la dictadura franquista." },
          { fr: "Ouvrir et moderniser l'économie après l'autarcie.", es: "Abrir y modernizar la economía tras la autarquía." },
          { fr: "Rejoindre la Communauté économique européenne.", es: "Ingresar en la Comunidad Económica Europea." }
        ],
        answer: 2,
        explanation: { fr: "Le plan de 1959 amorce l'ouverture économique et contribue à la croissance, sans démocratiser le régime franquiste.", es: "El plan de 1959 inicia la apertura económica y contribuye al crecimiento, pero no democratiza el régimen franquista." }
      }
    ]
  },
  {
    id: "geography",
    title: { fr: "Géographie", es: "Geografía" },
    description: { fr: "Mers, océans, flux et espaces stratégiques.", es: "Mares, océanos, flujos y espacios estratégicos." },
    questions: [
      {
        prompt: { fr: "Que permet principalement une zone économique exclusive (ZEE) ?", es: "¿Qué permite principalmente una zona económica exclusiva (ZEE)?" },
        choices: [
          { fr: "Une souveraineté absolue sur toute mer traversée.", es: "Una soberanía absoluta sobre cualquier mar que se atraviese." },
          { fr: "Des droits d'exploitation des ressources jusqu'à 200 milles marins, selon le droit de la mer.", es: "Derechos de explotación de recursos hasta 200 millas náuticas, según el derecho del mar." },
          { fr: "L'interdiction de toute navigation étrangère.", es: "La prohibición de toda navegación extranjera." },
          { fr: "L'appropriation du fond des océans sans limite.", es: "La apropiación ilimitada del fondo oceánico." }
        ],
        answer: 1,
        explanation: { fr: "La ZEE peut s'étendre jusqu'à 200 milles marins. L'État côtier y dispose de droits souverains sur les ressources, mais la navigation reste libre.", es: "La ZEE puede extenderse hasta 200 millas náuticas. El Estado ribereño tiene derechos soberanos sobre los recursos, pero la navegación sigue siendo libre." }
      },
      {
        prompt: { fr: "Pourquoi les câbles sous-marins sont-ils essentiels à la mondialisation ?", es: "¿Por qué son esenciales los cables submarinos para la globalización?" },
        choices: [
          { fr: "Ils transportent l'essentiel des communications numériques intercontinentales.", es: "Transportan la mayor parte de las comunicaciones digitales intercontinentales." },
          { fr: "Ils remplacent les ports pour le commerce de marchandises.", es: "Sustituyen a los puertos para el comercio de mercancías." },
          { fr: "Ils servent uniquement à mesurer la profondeur des océans.", es: "Solo sirven para medir la profundidad de los océanos." },
          { fr: "Ils interdisent la circulation des navires.", es: "Impiden la circulación de los barcos." }
        ],
        answer: 0,
        explanation: { fr: "Les câbles sous-marins assurent la circulation d'une grande part des données et relient les principaux pôles de la mondialisation.", es: "Los cables submarinos transportan gran parte de los datos y conectan los principales centros de la globalización." }
      },
      {
        prompt: { fr: "Qu'est-ce qui rend le détroit de Malacca stratégique ?", es: "¿Qué hace estratégico al estrecho de Malaca?" },
        choices: [
          { fr: "Il relie directement l'Atlantique à la Méditerranée.", es: "Conecta directamente el Atlántico con el Mediterráneo." },
          { fr: "Il se trouve sur une route maritime majeure entre l'océan Indien et l'Asie orientale.", es: "Se encuentra en una gran ruta marítima entre el océano Índico y Asia oriental." },
          { fr: "Il est le seul passage entre l'Europe et l'Amérique.", es: "Es el único paso entre Europa y América." },
          { fr: "Il est entièrement situé dans la ZEE française.", es: "Está completamente situado en la ZEE francesa." }
        ],
        answer: 1,
        explanation: { fr: "Le détroit de Malacca est un passage resserré sur une route essentielle reliant l'océan Indien à l'Asie orientale ; son trafic dense en fait un point de vulnérabilité.", es: "El estrecho de Malaca es un paso angosto en una ruta esencial entre el océano Índico y Asia oriental; su intenso tráfico lo convierte en un punto vulnerable." }
      },
      {
        prompt: { fr: "Pourquoi la France est-elle une puissance maritime malgré la taille de son territoire européen ?", es: "¿Por qué Francia es una potencia marítima pese al tamaño de su territorio europeo?" },
        choices: [
          { fr: "Grâce notamment à ses territoires ultramarins, qui étendent sa présence dans plusieurs océans.", es: "En particular, gracias a sus territorios de ultramar, que extienden su presencia por varios océanos." },
          { fr: "Parce qu'elle contrôle toutes les routes maritimes mondiales.", es: "Porque controla todas las rutas marítimas del mundo." },
          { fr: "Parce qu'elle possède le plus grand nombre de navires commerciaux.", es: "Porque posee el mayor número de buques comerciales." },
          { fr: "Parce que ses frontières maritimes ne sont soumises à aucune règle.", es: "Porque sus fronteras marítimas no están sujetas a ninguna norma." }
        ],
        answer: 0,
        explanation: { fr: "Les territoires ultramarins donnent à la France des espaces maritimes dans plusieurs océans et contribuent à l'étendue de sa ZEE.", es: "Los territorios de ultramar dan a Francia espacios marítimos en varios océanos y contribuyen a la extensión de su ZEE." }
      }
    ]
  },
  {
    id: "literature",
    title: { fr: "Littérature", es: "Literatura" },
    description: { fr: "Courants littéraires et analyse de texte.", es: "Corrientes literarias y análisis de texto." },
    questions: [
      {
        prompt: { fr: "Quel trait caractérise souvent le roman picaresque, comme le Lazarillo de Tormes ?", es: "¿Qué rasgo suele caracterizar la novela picaresca, como el Lazarillo de Tormes?" },
        choices: [
          { fr: "Un héros noble qui raconte ses exploits à la troisième personne.", es: "Un héroe noble que cuenta sus hazañas en tercera persona." },
          { fr: "Un anti-héros d'origine modeste dont le récit révèle les injustices sociales.", es: "Un antihéroe de origen humilde cuyo relato revela las injusticias sociales." },
          { fr: "Une intrigue située uniquement dans un monde fantastique.", es: "Una trama situada únicamente en un mundo fantástico." },
          { fr: "Un récit sans narrateur ni personnages.", es: "Un relato sin narrador ni personajes." }
        ],
        answer: 1,
        explanation: { fr: "Le pícaro est un personnage de basse condition qui raconte souvent sa vie à la première personne ; son parcours met en lumière la société et ses hypocrisies.", es: "El pícaro es un personaje de condición humilde que suele contar su vida en primera persona; su trayectoria revela la sociedad y sus hipocresías." }
      },
      {
        prompt: { fr: "Quelle préoccupation est associée à la Génération de 98 en Espagne ?", es: "¿Qué preocupación se asocia a la Generación del 98 en España?" },
        choices: [
          { fr: "La réflexion sur la crise et l'identité de l'Espagne.", es: "La reflexión sobre la crisis y la identidad de España." },
          { fr: "La célébration de la conquête de l'espace.", es: "La celebración de la conquista del espacio." },
          { fr: "La défense exclusive du théâtre antique.", es: "La defensa exclusiva del teatro antiguo." },
          { fr: "Le rejet de toute réflexion politique.", es: "El rechazo de toda reflexión política." }
        ],
        answer: 0,
        explanation: { fr: "La crise de 1898 et la perte des dernières colonies nourrissent une réflexion littéraire et intellectuelle sur l'Espagne.", es: "La crisis de 1898 y la pérdida de las últimas colonias alimentan una reflexión literaria e intelectual sobre España." }
      },
      {
        prompt: { fr: "Dans le réalisme magique, comment le merveilleux est-il souvent présenté ?", es: "En el realismo mágico, ¿cómo suele presentarse lo maravilloso?" },
        choices: [
          { fr: "Comme un élément extraordinaire intégré au quotidien et raconté sans étonnement.", es: "Como un elemento extraordinario integrado en la vida cotidiana y narrado sin asombro." },
          { fr: "Comme une erreur à supprimer du récit.", es: "Como un error que debe eliminarse del relato." },
          { fr: "Comme un événement expliqué uniquement par la science.", es: "Como un acontecimiento explicado únicamente por la ciencia." },
          { fr: "Comme une scène obligatoirement située dans le futur.", es: "Como una escena situada obligatoriamente en el futuro." }
        ],
        answer: 0,
        explanation: { fr: "Le réalisme magique mêle réel et merveilleux ; les événements extraordinaires sont intégrés au monde raconté comme s'ils étaient ordinaires.", es: "El realismo mágico mezcla realidad y maravilla; los acontecimientos extraordinarios se integran en el mundo narrado como si fueran cotidianos." }
      },
      {
        prompt: { fr: "Comment utiliser efficacement une citation dans un commentaire littéraire ?", es: "¿Cómo se utiliza eficazmente una cita en un comentario literario?" },
        choices: [
          { fr: "La recopier sans commentaire pour laisser le lecteur décider.", es: "Copiarla sin comentario para que el lector decida." },
          { fr: "La relier à une interprétation et expliquer l'effet d'un choix d'écriture.", es: "Relacionarla con una interpretación y explicar el efecto de una elección de escritura." },
          { fr: "Remplacer toute l'analyse par une longue citation.", es: "Sustituir todo el análisis por una cita larga." },
          { fr: "La modifier pour qu'elle corresponde mieux à l'idée.", es: "Modificarla para que encaje mejor con la idea." }
        ],
        answer: 1,
        explanation: { fr: "Une citation sert de preuve : introduis-la, analyse un mot ou un procédé précis, puis relie son effet à ton interprétation.", es: "Una cita sirve como prueba: introdúcela, analiza una palabra o un recurso concreto y relaciona su efecto con tu interpretación." }
      }
    ]
  },
  {
    id: "works",
    title: { fr: "Les œuvres", es: "Las obras" },
    description: { fr: "Repères sur Historia de una maestra et Entre líneas.", es: "Claves de Historia de una maestra y Entre líneas." },
    questions: [
      {
        prompt: { fr: "Qui a écrit Historia de una maestra ?", es: "¿Quién escribió Historia de una maestra?" },
        choices: [
          { fr: "Carmen Martín Gaite", es: "Carmen Martín Gaite" },
          { fr: "Josefina Aldecoa", es: "Josefina Aldecoa" },
          { fr: "Almudena Grandes", es: "Almudena Grandes" },
          { fr: "Rosa Montero", es: "Rosa Montero" }
        ],
        answer: 1,
        explanation: { fr: "Historia de una maestra est un roman de Josefina Aldecoa, publié en 1990.", es: "Historia de una maestra es una novela de Josefina Aldecoa, publicada en 1990." }
      },
      {
        prompt: { fr: "Quel est le métier de Gabriela, personnage central de Historia de una maestra ?", es: "¿Cuál es la profesión de Gabriela, personaje central de Historia de una maestra?" },
        choices: [
          { fr: "Médecin dans un hôpital de Madrid", es: "Médica en un hospital de Madrid" },
          { fr: "Enseignante", es: "Maestra" },
          { fr: "Journaliste à Barcelone", es: "Periodista en Barcelona" },
          { fr: "Avocate à Séville", es: "Abogada en Sevilla" }
        ],
        answer: 1,
        explanation: { fr: "Gabriela est institutrice. Son parcours permet de réfléchir à l'école, à la transmission et aux transformations politiques de l'Espagne.", es: "Gabriela es maestra. Su trayectoria permite reflexionar sobre la escuela, la transmisión y las transformaciones políticas de España." }
      },
      {
        prompt: { fr: "Qui est l'auteur de Entre líneas: el cuento o la vida ?", es: "¿Quién es el autor de Entre líneas: el cuento o la vida?" },
        choices: [
          { fr: "Luis Landero", es: "Luis Landero" },
          { fr: "Javier Marías", es: "Javier Marías" },
          { fr: "Antonio Muñoz Molina", es: "Antonio Muñoz Molina" },
          { fr: "Josefina Aldecoa", es: "Josefina Aldecoa" }
        ],
        answer: 0,
        explanation: { fr: "Entre líneas: el cuento o la vida est une œuvre de Luis Landero qui mêle récit et réflexion sur la littérature.", es: "Entre líneas: el cuento o la vida es una obra de Luis Landero que mezcla relato y reflexión sobre la literatura." }
      },
      {
        prompt: { fr: "Quel est le rôle de Manuel Pérez Aguado dans Entre líneas ?", es: "¿Qué papel desempeña Manuel Pérez Aguado en Entre líneas?" },
        choices: [
          { fr: "C'est un professeur de littérature, lecteur et écrivain qui sert de fil conducteur.", es: "Es un profesor de literatura, lector y escritor que sirve de hilo conductor." },
          { fr: "C'est le narrateur historique de la guerre civile.", es: "Es el narrador histórico de la Guerra Civil." },
          { fr: "C'est un roi fictif qui raconte son règne.", es: "Es un rey ficticio que cuenta su reinado." },
          { fr: "C'est le pseudonyme de Gabriela.", es: "Es el seudónimo de Gabriela." }
        ],
        answer: 0,
        explanation: { fr: "Manuel articule plusieurs réflexions sur la lecture, l'enseignement, l'écriture et la transmission des récits.", es: "Manuel articula varias reflexiones sobre la lectura, la enseñanza, la escritura y la transmisión de relatos." }
      }
    ]
  },
  {
    id: "grammar",
    title: { fr: "Grammaire", es: "Gramática" },
    description: { fr: "Temps, conjugaison et emploi des modes.", es: "Tiempos, conjugación y uso de los modos." },
    questions: [
      {
        prompt: { fr: "Quelle est la forme de « hablar » au présent, à la première personne du singulier ?", es: "¿Cuál es la forma de « hablar » en presente, primera persona del singular?" },
        choices: [
          { fr: "habla", es: "habla" },
          { fr: "hablé", es: "hablé" },
          { fr: "hablo", es: "hablo" },
          { fr: "hablaré", es: "hablaré" }
        ],
        answer: 2,
        explanation: { fr: "Au présent de l'indicatif, les verbes réguliers en -ar prennent -o à la première personne : yo hablo.", es: "En presente de indicativo, los verbos regulares en -ar toman -o en la primera persona: yo hablo." }
      },
      {
        prompt: { fr: "Comment se forme le pretérito perfecto compuesto ?", es: "¿Cómo se forma el pretérito perfecto compuesto?" },
        choices: [
          { fr: "Présent de haber + participe passé", es: "Presente de haber + participio" },
          { fr: "Imparfait de ser + infinitif", es: "Imperfecto de ser + infinitivo" },
          { fr: "Présent de estar + gérondif", es: "Presente de estar + gerundio" },
          { fr: "Indefinido + infinitif", es: "Indefinido + infinitivo" }
        ],
        answer: 0,
        explanation: { fr: "On emploie haber au présent suivi du participe : he hablado, has comido, han vivido.", es: "Se usa haber en presente seguido del participio: he hablado, has comido, han vivido." }
      },
      {
        prompt: { fr: "Quelle phrase emploie correctement le pretérito indefinido pour une action achevée ?", es: "¿Qué frase emplea correctamente el pretérito indefinido para una acción terminada?" },
        choices: [
          { fr: "Ayer estudié dos horas.", es: "Ayer estudié dos horas." },
          { fr: "Ayer he estudiado dos horas.", es: "Ayer he estudiado dos horas." },
          { fr: "Ayer estudiaba ahora.", es: "Ayer estudiaba ahora." },
          { fr: "Ayer estudiaré dos horas.", es: "Ayer estudiaré dos horas." }
        ],
        answer: 0,
        explanation: { fr: "Ayer situe l'action dans une période passée et terminée ; l'indefinido convient : estudié.", es: "Ayer sitúa la acción en un periodo pasado y terminado; corresponde el indefinido: estudié." }
      },
      {
        prompt: { fr: "Quel mode complète normalement « Es importante que… » pour exprimer une appréciation ?", es: "¿Qué modo suele completar « Es importante que… » para expresar una valoración?" },
        choices: [
          { fr: "L'infinitif uniquement", es: "Únicamente el infinitivo" },
          { fr: "Le subjonctif", es: "El subjuntivo" },
          { fr: "Le futur simple", es: "El futuro simple" },
          { fr: "Le participe passé seul", es: "El participio solo" }
        ],
        answer: 1,
        explanation: { fr: "Une appréciation suivie de que appelle généralement le subjonctif : Es importante que estudies.", es: "Una valoración seguida de que suele llevar subjuntivo: Es importante que estudies." }
      }
    ]
  }
];

function createQuizQuestion(prompt, choices, answer, explanation) {
  return {
    prompt,
    choices: choices.map(([fr, es]) => ({ fr, es })),
    answer,
    explanation
  };
}

const additionalQuizQuestions = {
  history: [
    createQuizQuestion(
      { fr: "Quel événement symbolise souvent la fin de la Guerre froide en Europe ?", es: "¿Qué acontecimiento suele simbolizar el final de la Guerra Fría en Europa?" },
      [["La construction du mur de Berlin en 1961.", "La construcción del muro de Berlín en 1961."], ["La chute du mur de Berlin en 1989.", "La caída del muro de Berlín en 1989."], ["La conférence de Yalta en 1945.", "La Conferencia de Yalta en 1945."], ["La révolution cubaine en 1959.", "La Revolución cubana en 1959."]],
      1,
      { fr: "La chute du mur en 1989 symbolise l'effondrement des régimes communistes d'Europe de l'Est et la fin prochaine de la division du continent.", es: "La caída del muro en 1989 simboliza el derrumbe de los regímenes comunistas de Europa del Este y el próximo final de la división del continente." }
    ),
    createQuizQuestion(
      { fr: "Quel changement politique la mort de Franco, en 1975, rend-elle possible ?", es: "¿Qué cambio político hace posible la muerte de Franco en 1975?" },
      [["Le début de la transition vers la démocratie.", "El inicio de la transición hacia la democracia."], ["L'entrée immédiate de l'Espagne dans l'Union européenne.", "La entrada inmediata de España en la Unión Europea."], ["La fin de la monarchie en Espagne.", "El final de la monarquía en España."], ["La création de la Seconde République.", "La creación de la Segunda República."]],
      0,
      { fr: "La mort du dictateur ouvre la transition démocratique ; celle-ci se construit ensuite par étapes et ne se confond pas avec un retour instantané à la démocratie.", es: "La muerte del dictador abre la transición democrática, que se desarrolla después por etapas y no supone una vuelta instantánea a la democracia." }
    ),
    createQuizQuestion(
      { fr: "Quelle revendication est centrale dans les mouvements de décolonisation ?", es: "¿Qué reivindicación es central en los movimientos de descolonización?" },
      [["Le maintien du pouvoir colonial.", "El mantenimiento del poder colonial."], ["L'indépendance et la souveraineté des peuples colonisés.", "La independencia y la soberanía de los pueblos colonizados."], ["La suppression de toutes les frontières.", "La supresión de todas las fronteras."], ["L'obligation de rejoindre l'un des deux blocs.", "La obligación de incorporarse a uno de los dos bloques."]],
      1,
      { fr: "Les mouvements anticoloniaux revendiquent principalement l'indépendance et le droit des peuples à disposer d'eux-mêmes.", es: "Los movimientos anticoloniales reivindican principalmente la independencia y el derecho de los pueblos a decidir su futuro." }
    ),
    createQuizQuestion(
      { fr: "Quelle caractéristique définit le régime de Franco ?", es: "¿Qué característica define el régimen de Franco?" },
      [["Une démocratie parlementaire pluraliste.", "Una democracia parlamentaria pluralista."], ["Une dictature autoritaire qui limite les libertés politiques.", "Una dictadura autoritaria que limita las libertades políticas."], ["Une monarchie sans chef de gouvernement.", "Una monarquía sin jefe de gobierno."], ["Un régime fédéral élu par les régions.", "Un régimen federal elegido por las regiones."]],
      1,
      { fr: "Le franquisme est une dictature autoritaire : le pluralisme politique est interdit et les libertés sont fortement limitées.", es: "El franquismo es una dictadura autoritaria: prohíbe el pluralismo político y limita gravemente las libertades." }
    )
  ],
  geography: [
    createQuizQuestion(
      { fr: "Comment un grand port participe-t-il à la mondialisation ?", es: "¿Cómo participa un gran puerto en la globalización?" },
      [["En reliant les routes maritimes aux réseaux terrestres et aux espaces qu'il dessert.", "Conectando las rutas marítimas con las redes terrestres y los territorios a los que sirve."], ["En supprimant les échanges entre continents.", "Suprimiendo los intercambios entre continentes."], ["En remplaçant les câbles sous-marins.", "Sustituyendo los cables submarinos."], ["En contrôlant seul toutes les marchandises mondiales.", "Controlando por sí solo todas las mercancías mundiales."]],
      0,
      { fr: "Les ports articulent les lignes maritimes, la logistique et les réseaux terrestres qui relient les marchandises aux régions de production et de consommation.", es: "Los puertos articulan las rutas marítimas, la logística y las redes terrestres que conectan las mercancías con las regiones productoras y consumidoras." }
    ),
    createQuizQuestion(
      { fr: "Pourquoi les détroits et les canaux sont-ils des points de vulnérabilité ?", es: "¿Por qué los estrechos y los canales son puntos vulnerables?" },
      [["Parce qu'ils concentrent une partie des flux sur des passages étroits.", "Porque concentran parte de los flujos en pasos estrechos."], ["Parce qu'ils sont tous fermés à la navigation.", "Porque todos están cerrados a la navegación."], ["Parce qu'ils ne relient aucun port.", "Porque no conectan ningún puerto."], ["Parce qu'ils se trouvent uniquement dans les eaux françaises.", "Porque solo se encuentran en aguas francesas."]],
      0,
      { fr: "La concentration du trafic dans un passage étroit rend les routes dépendantes de son fonctionnement et les expose aux blocages ou aux tensions.", es: "La concentración del tráfico en un paso estrecho hace que las rutas dependan de su funcionamiento y las expone a bloqueos o tensiones." }
    ),
    createQuizQuestion(
      { fr: "Quelle liberté les autres États conservent-ils notamment dans une ZEE ?", es: "¿Qué libertad conservan, entre otras, los demás Estados en una ZEE?" },
      [["La liberté de navigation, selon le droit de la mer.", "La libertad de navegación, según el derecho del mar."], ["Le droit d'exploiter librement toutes les ressources.", "El derecho a explotar libremente todos los recursos."], ["La souveraineté sur les ports côtiers.", "La soberanía sobre los puertos costeros."], ["Le pouvoir d'interdire tout survol.", "La potestad de prohibir todo sobrevuelo."]],
      0,
      { fr: "Dans la ZEE, l'État côtier possède des droits souverains sur les ressources, tandis que les autres États conservent notamment la liberté de navigation et de survol.", es: "En la ZEE, el Estado ribereño tiene derechos soberanos sobre los recursos, mientras los demás Estados conservan, entre otras, la libertad de navegación y sobrevuelo." }
    ),
    createQuizQuestion(
      { fr: "Pourquoi l'exploitation des ressources marines est-elle inégalement répartie ?", es: "¿Por qué la explotación de los recursos marinos se reparte de forma desigual?" },
      [["Elle dépend souvent de capitaux, de technologies et de savoir-faire coûteux.", "A menudo depende de capital, tecnología y conocimientos especializados costosos."], ["Tous les États possèdent exactement les mêmes moyens.", "Todos los Estados disponen exactamente de los mismos medios."], ["Le droit de la mer interdit toute activité économique.", "El derecho del mar prohíbe toda actividad económica."], ["Les ressources se trouvent uniquement près des côtes européennes.", "Los recursos solo se encuentran cerca de las costas europeas."]],
      0,
      { fr: "Les moyens financiers et techniques nécessaires à l'exploitation ne sont pas répartis également entre les États et les entreprises.", es: "Los medios financieros y técnicos necesarios para la explotación no se distribuyen por igual entre los Estados y las empresas." }
    )
  ],
  literature: [
    createQuizQuestion(
      { fr: "Pourquoi faut-il distinguer le narrateur de l'auteur ?", es: "¿Por qué hay que distinguir al narrador del autor?" },
      [["Le narrateur est une voix construite dans le texte ; l'auteur est la personne qui l'écrit.", "El narrador es una voz construida en el texto; el autor es la persona que lo escribe."], ["Le narrateur et l'auteur sont toujours la même personne.", "El narrador y el autor siempre son la misma persona."], ["L'auteur n'a aucun rôle dans la création du texte.", "El autor no interviene en la creación del texto."], ["Le narrateur existe uniquement au théâtre.", "El narrador solo existe en el teatro."]],
      0,
      { fr: "Le narrateur est une instance du récit. Même lorsqu'il parle à la première personne, il ne se confond pas automatiquement avec l'auteur réel.", es: "El narrador es una instancia del relato. Aunque hable en primera persona, no se identifica automáticamente con el autor real." }
    ),
    createQuizQuestion(
      { fr: "Que faut-il faire après avoir repéré une métaphore dans un texte ?", es: "¿Qué conviene hacer después de localizar una metáfora en un texto?" },
      [["Expliquer l'image et l'effet qu'elle produit dans le passage.", "Explicar la imagen y el efecto que produce en el pasaje."], ["La nommer sans commenter.", "Nombrarla sin comentarla."], ["La remplacer par une autre expression.", "Sustituirla por otra expresión."], ["Résumer toute l'œuvre sans revenir au texte.", "Resumir toda la obra sin volver al texto."]],
      0,
      { fr: "L'analyse relie le procédé à une interprétation : explique ce que l'image suggère et comment elle oriente la lecture.", es: "El análisis relaciona el recurso con una interpretación: explica qué sugiere la imagen y cómo orienta la lectura." }
    ),
    createQuizQuestion(
      { fr: "À quel domaine associe-t-on souvent la Génération de 27 ?", es: "¿Con qué ámbito se asocia a menudo la Generación del 27?" },
      [["À un groupe de poètes espagnols du début du XXe siècle.", "A un grupo de poetas españoles de comienzos del siglo XX."], ["À un mouvement de peintres du Moyen Âge.", "A un movimiento de pintores medievales."], ["À une école de philosophes de l'Antiquité.", "A una escuela de filósofos de la Antigüedad."], ["À un courant de cinéma né au XXIe siècle.", "A una corriente cinematográfica nacida en el siglo XXI."]],
      0,
      { fr: "La Génération de 27 réunit notamment des poètes espagnols qui renouvellent la création littéraire au XXe siècle.", es: "La Generación del 27 reúne, entre otros, a poetas españoles que renuevan la creación literaria del siglo XX." }
    ),
    createQuizQuestion(
      { fr: "Que permet d'analyser le point de vue choisi dans un récit ?", es: "¿Qué permite analizar el punto de vista elegido en un relato?" },
      [["La quantité et la nature des informations données au lecteur.", "La cantidad y el tipo de información que recibe el lector."], ["Uniquement la longueur des chapitres.", "Únicamente la extensión de los capítulos."], ["La biographie complète de l'auteur.", "La biografía completa del autor."], ["Seulement le nombre de personnages.", "Solo el número de personajes."]],
      0,
      { fr: "Le point de vue règle l'accès aux pensées, aux événements et aux informations ; il influence donc la compréhension du récit.", es: "El punto de vista regula el acceso a pensamientos, acontecimientos e información; por eso influye en la comprensión del relato." }
    )
  ],
  works: [
    createQuizQuestion(
      { fr: "Quel enjeu les écoles rurales font-elles apparaître dans Historia de una maestra ?", es: "¿Qué problema muestran las escuelas rurales en Historia de una maestra?" },
      [["Les inégalités d'accès à l'éducation et aux ressources.", "Las desigualdades en el acceso a la educación y a los recursos."], ["La disparition de toute vie familiale.", "La desaparición de toda vida familiar."], ["La maîtrise des routes maritimes.", "El control de las rutas marítimas."], ["Le refus de tout apprentissage.", "El rechazo de todo aprendizaje."]],
      0,
      { fr: "Les conditions des écoles et des élèves révèlent des inégalités sociales et matérielles qui limitent l'accès au savoir.", es: "Las condiciones de las escuelas y del alumnado revelan desigualdades sociales y materiales que limitan el acceso al saber." }
    ),
    createQuizQuestion(
      { fr: "Comment le parcours de Gabriela relie-t-il histoire personnelle et histoire collective ?", es: "¿Cómo relaciona el recorrido de Gabriela la historia personal con la colectiva?" },
      [["Ses choix et son métier sont confrontés aux transformations de l'Espagne.", "Sus decisiones y su profesión se enfrentan a las transformaciones de España."], ["Elle raconte uniquement l'histoire d'un royaume imaginaire.", "Cuenta únicamente la historia de un reino imaginario."], ["Elle n'interagit jamais avec les événements de son époque.", "Nunca interactúa con los acontecimientos de su época."], ["Le récit se déroule entièrement dans le futur.", "El relato transcurre por completo en el futuro."]],
      0,
      { fr: "La vie de Gabriela permet de saisir les transformations politiques et sociales à travers l'expérience concrète d'une femme.", es: "La vida de Gabriela permite comprender los cambios políticos y sociales a través de la experiencia concreta de una mujer." }
    ),
    createQuizQuestion(
      { fr: "Quelle forme caractérise Entre líneas: el cuento o la vida ?", es: "¿Qué forma caracteriza Entre líneas: el cuento o la vida?" },
      [["Une œuvre hybride mêlant récit et réflexion sur la littérature.", "Una obra híbrida que combina relato y reflexión sobre la literatura."], ["Un manuel de grammaire sans récit.", "Un manual de gramática sin relato."], ["Une chronique uniquement militaire.", "Una crónica exclusivamente militar."], ["Un recueil de lois historiques.", "Una colección de leyes históricas."]],
      0,
      { fr: "L'œuvre mêle plusieurs formes de récit et de réflexion pour interroger la manière dont les histoires façonnent notre rapport au réel.", es: "La obra mezcla distintas formas de relato y reflexión para explorar cómo las historias influyen en nuestra relación con lo real." }
    ),
    createQuizQuestion(
      { fr: "Quel thème relie plusieurs épisodes d'Entre líneas ?", es: "¿Qué tema conecta varios episodios de Entre líneas?" },
      [["La transmission des récits par la famille, l'école et la culture.", "La transmisión de relatos mediante la familia, la escuela y la cultura."], ["La conquête de nouveaux territoires maritimes.", "La conquista de nuevos territorios marítimos."], ["La formation d'une armée impériale.", "La formación de un ejército imperial."], ["L'abandon de toute lecture et de toute écriture.", "El abandono de toda lectura y escritura."]],
      0,
      { fr: "L'œuvre insiste sur la façon dont les histoires passent d'une génération à l'autre et nourrissent la culture.", es: "La obra destaca cómo las historias pasan de una generación a otra y alimentan la cultura." }
    )
  ],
  grammar: [
    createQuizQuestion(
      { fr: "Quand emploie-t-on souvent l'imparfait espagnol (imperfecto) ?", es: "¿Cuándo se suele usar el imperfecto español?" },
      [["Pour décrire une situation ou une habitude dans le passé.", "Para describir una situación o una costumbre del pasado."], ["Uniquement pour une action future.", "Únicamente para una acción futura."], ["Pour donner un ordre direct.", "Para dar una orden directa."], ["Uniquement pour une action achevée à un moment précis.", "Únicamente para una acción terminada en un momento preciso."]],
      0,
      { fr: "L'imparfait sert notamment aux descriptions, aux habitudes et aux actions en cours dans le passé.", es: "El imperfecto sirve, entre otros usos, para descripciones, hábitos y acciones en desarrollo en el pasado." }
    ),
    createQuizQuestion(
      { fr: "Quelle forme convient dans « Cuando era niña, Gabriela ___ en un pueblo » ?", es: "¿Qué forma completa « Cuando era niña, Gabriela ___ en un pueblo »?" },
      [["vivió", "vivió"], ["vivía", "vivía"], ["vivirá", "vivirá"], ["ha vivido", "ha vivido"]],
      1,
      { fr: "« Cuando era niña » installe un cadre passé ; « vivía » décrit ici une situation durable.", es: "« Cuando era niña » sitúa la frase en el pasado; « vivía » describe aquí una situación duradera." }
    ),
    createQuizQuestion(
      { fr: "Quelle phrase utilise correctement le subjonctif après « quiero que » ?", es: "¿Qué frase usa correctamente el subjuntivo después de « quiero que »?" },
      [["Quiero que vienes mañana.", "Quiero que vienes mañana."], ["Quiero que vengas mañana.", "Quiero que vengas mañana."], ["Quiero que venir mañana.", "Quiero que venir mañana."], ["Quiero que viniste mañana.", "Quiero que viniste mañana."]],
      1,
      { fr: "L'expression d'une volonté suivie de « que » appelle le subjonctif : « vengas ».", es: "La expresión de una voluntad seguida de « que » requiere subjuntivo: « vengas »." }
    ),
    createQuizQuestion(
      { fr: "Quelle distinction générale aide à choisir entre « ser » et « estar » ?", es: "¿Qué distinción general ayuda a elegir entre « ser » y « estar »?" },
      [["« Ser » exprime souvent l'identité ou une caractéristique ; « estar » un état ou une localisation.", "« Ser » expresa a menudo identidad o característica; « estar », estado o ubicación."], ["« Ser » s'utilise uniquement au passé.", "« Ser » se usa únicamente en pasado."], ["« Estar » remplace toujours le verbe « haber ».", "« Estar » sustituye siempre al verbo « haber »."], ["Les deux verbes sont interchangeables dans tous les cas.", "Los dos verbos son intercambiables en todos los casos."]],
      0,
      { fr: "C'est un repère général utile, même si certains adjectifs changent de sens selon le verbe employé.", es: "Es una referencia general útil, aunque algunos adjetivos cambian de sentido según el verbo empleado." }
    )
  ]
};

for (const quiz of quizzes) {
  quiz.questions.push(...additionalQuizQuestions[quiz.id]);
}

const examMethods = [
  {
    id: "history-composition",
    details: {
      fr: {
        label: "Histoire",
        title: "Construire une composition",
        intro: "Une composition répond à une question historique avec un raisonnement organisé, des repères exacts et des exemples expliqués. Le plan sert ton argument : il ne remplace pas la réflexion.",
        purpose: "Répondre précisément au sujet, du début à la fin, sans réciter le cours hors contexte.",
        steps: [
          {
            title: "1. Décoder le sujet",
            explanation: "Repère le verbe de consigne, les bornes chronologiques, les lieux et les notions. Reformule le sujet en une phrase simple et écarte ce qui n'est pas demandé.",
            formulation: "« Le sujet porte sur [thème], dans [espace], entre [dates]. Il s'agit d'expliquer / de comparer… »"
          },
          {
            title: "2. Formuler une problématique et bâtir le plan",
            explanation: "Transforme le sujet en une question qui appelle une réponse nuancée. Regroupe tes connaissances en deux ou trois grandes idées qui répondent progressivement à cette question.",
            formulation: "Problématique : « On peut donc se demander comment / dans quelle mesure… » Plan : « Nous verrons d'abord…, puis…, enfin… »"
          },
          {
            title: "3. Rédiger l'introduction",
            explanation: "Amène le sujet avec un repère utile, définis les termes importants, précise les limites, pose la problématique et annonce le plan. Évite les accroches vagues ou les citations inventées.",
            formulation: "« De [repère de contexte] à [repère final], [thème] évolue profondément. On peut alors se demander… Pour y répondre, nous étudierons…, puis… »"
          },
          {
            title: "4. Développer chaque partie",
            explanation: "Construis chaque paragraphe autour d'une idée. Explique-la, apporte une preuve précise (date, acteur, exemple), puis dis ce que cette preuve démontre. Utilise des transitions pour faire avancer le raisonnement.",
            formulation: "« D'abord, … En effet, … Par exemple, … Cet élément montre que… »"
          },
          {
            title: "5. Conclure et vérifier",
            explanation: "Réponds clairement à la problématique en reprenant les résultats essentiels. Une ouverture est facultative : n'en ajoute une que si elle prolonge réellement le sujet. Vérifie ensuite les dates, les noms et la cohérence du plan.",
            formulation: "« Ainsi, … La période étudiée montre donc que… »"
          }
        ],
        templateTitle: "Le fil conducteur",
        template: ["Introduction : contexte, termes, problématique, annonce du plan", "I. Première réponse argumentée + preuve expliquée", "II. Deuxième réponse argumentée + preuve expliquée", "III. Nuance ou évolution (si le sujet le justifie)", "Conclusion : réponse directe à la problématique"],
        note: "Adapte le nombre de parties et le niveau de détail au sujet, au temps disponible et aux consignes de ton professeur."
      },
      es: {
        label: "Historia",
        title: "Construir una composición",
        intro: "Una composición responde a una pregunta histórica con un razonamiento ordenado, referencias exactas y ejemplos explicados. El plan organiza el argumento: no sustituye la reflexión.",
        purpose: "Responder con precisión al tema de principio a fin, sin recitar el curso fuera de contexto.",
        steps: [
          {
            title: "1. Descifrar el tema",
            explanation: "Identifica el verbo de la consigna, los límites cronológicos, los lugares y los conceptos. Reformula el tema con palabras sencillas y descarta lo que no se pide.",
            formulation: "« El tema trata de [tema], en [espacio], entre [fechas]. Se trata de explicar / comparar… »"
          },
          {
            title: "2. Formular la problemática y el plan",
            explanation: "Convierte el tema en una pregunta que permita una respuesta matizada. Agrupa tus conocimientos en dos o tres ideas principales que respondan progresivamente a esa pregunta.",
            formulation: "Problemática: « Por eso, podemos preguntarnos cómo / hasta qué punto… » Plan: « Primero veremos…, después…, y por último… »"
          },
          {
            title: "3. Redactar la introducción",
            explanation: "Presenta el tema con una referencia útil, define los términos importantes, delimita el tema, formula la problemática y anuncia el plan. Evita las introducciones vagas o las citas inventadas.",
            formulation: "« Entre [referencia inicial] y [referencia final], [tema] evoluciona profundamente. Cabe preguntarse… Para responder, estudiaremos…, y después… »"
          },
          {
            title: "4. Desarrollar cada parte",
            explanation: "Construye cada párrafo alrededor de una idea. Explícala, aporta una prueba precisa (fecha, actor o ejemplo) y explica qué demuestra. Usa transiciones para hacer avanzar el razonamiento.",
            formulation: "« En primer lugar, … En efecto, … Por ejemplo, … Esto demuestra que… »"
          },
          {
            title: "5. Concluir y revisar",
            explanation: "Responde claramente a la problemática y resume los resultados esenciales. Una apertura es opcional: añádela solo si prolonga realmente el tema. Después, comprueba fechas, nombres y coherencia del plan.",
            formulation: "« Así, … El periodo estudiado demuestra, por tanto, que… »"
          }
        ],
        templateTitle: "El hilo conductor",
        template: ["Introducción: contexto, términos, problemática y plan", "I. Primera respuesta argumentada + prueba explicada", "II. Segunda respuesta argumentada + prueba explicada", "III. Matiz o evolución (si el tema lo justifica)", "Conclusión: respuesta directa a la problemática"],
        note: "Adapta el número de partes y el nivel de detalle al tema, al tiempo disponible y a las indicaciones de tu profesor."
      }
    }
  },
  {
    id: "geography-documents",
    details: {
      fr: {
        label: "Géographie",
        title: "Analyser un document géographique",
        intro: "Une analyse ne consiste ni à recopier la légende ni à décrire sans expliquer. Il faut sélectionner des indices précis, les situer et les relier aux notions du cours.",
        purpose: "Passer de ce que le document montre à ce que cela révèle sur l'organisation d'un territoire.",
        steps: [
          {
            title: "1. Présenter le document",
            explanation: "Identifie sa nature (carte, graphique, texte, photographie), son auteur ou sa source, sa date, son échelle et le territoire étudié. Ces informations cadrent ce que tu peux en déduire.",
            formulation: "« Ce document est [nature], réalisé / publié par [source] en [date]. Il représente [territoire] à l'échelle de… »"
          },
          {
            title: "2. Observer et choisir des indices",
            explanation: "Lis le titre, la légende, les unités et les données. Sélectionne quelques éléments qui répondent à la question : un chiffre, un contraste, un axe, un lieu ou une évolution. Cite-les sans inventer de précision.",
            formulation: "« On observe que… » · « La légende met en évidence… » · « Le chiffre de [valeur] montre… »"
          },
          {
            title: "3. Situer et décrire les dynamiques",
            explanation: "Localise les espaces concernés et repère les centres, les périphéries, les interfaces, les flux ou les contrastes. Compare seulement des éléments comparables et utilise les unités du document.",
            formulation: "« Cette concentration se situe principalement à… » · « À l'inverse, … apparaît moins connecté / moins dense. »"
          },
          {
            title: "4. Expliquer avec le cours",
            explanation: "Relie chaque observation à une notion et à un mécanisme : accessibilité, métropolisation, mondialisation, aménagement ou inégalités. Le cours explique l'indice ; il ne doit pas remplacer l'analyse du document.",
            formulation: "« Cette organisation s'explique par… » · « Cela illustre la notion de… car… »"
          },
          {
            title: "5. Organiser la réponse et nuancer",
            explanation: "Rédige des paragraphes qui associent observation, preuve et explication. Termine en rappelant ce que le document permet de conclure et ses limites (date, échelle, données absentes).",
            formulation: "« Le document montre donc… Toutefois, il ne permet pas de mesurer / d'expliquer… »"
          }
        ],
        templateTitle: "La phrase géographique efficace",
        template: ["J'observe : un fait précis du document", "Je situe : lieu, échelle ou contraste", "Je cite : chiffre, élément de légende ou exemple", "J'explique : notion du cours + mécanisme", "Je nuance : limite de la source ou conclusion"],
        note: "Suis d'abord la consigne : certains sujets demandent de confronter plusieurs documents ou d'ajouter un croquis."
      },
      es: {
        label: "Geografía",
        title: "Analizar un documento geográfico",
        intro: "Analizar no consiste en copiar la leyenda ni en describir sin explicar. Hay que seleccionar indicios precisos, localizarlos y relacionarlos con los conceptos del curso.",
        purpose: "Pasar de lo que muestra el documento a lo que revela sobre la organización de un territorio.",
        steps: [
          {
            title: "1. Presentar el documento",
            explanation: "Identifica su tipo (mapa, gráfico, texto, fotografía), autor o fuente, fecha, escala y territorio estudiado. Estos datos delimitan lo que puedes deducir.",
            formulation: "« Este documento es [tipo], realizado / publicado por [fuente] en [fecha]. Representa [territorio] a escala… »"
          },
          {
            title: "2. Observar y elegir indicios",
            explanation: "Lee el título, la leyenda, las unidades y los datos. Elige elementos que respondan a la pregunta: una cifra, un contraste, un eje, un lugar o un cambio. Cítalos sin inventar información.",
            formulation: "« Se observa que… » · « La leyenda destaca… » · « El dato de [valor] muestra… »"
          },
          {
            title: "3. Localizar y describir las dinámicas",
            explanation: "Localiza los espacios y reconoce centros, periferias, interfaces, flujos o contrastes. Compara solo elementos comparables y utiliza las unidades del documento.",
            formulation: "« Esta concentración se sitúa principalmente en… » · « En cambio, … aparece menos conectado / menos densamente poblado. »"
          },
          {
            title: "4. Explicar con lo aprendido",
            explanation: "Relaciona cada observación con un concepto y un mecanismo: accesibilidad, metropolización, globalización, ordenación o desigualdad. El curso explica el indicio, pero no sustituye el análisis.",
            formulation: "« Esta organización se explica por… » · « Esto ilustra el concepto de… porque… »"
          },
          {
            title: "5. Organizar la respuesta y matizar",
            explanation: "Redacta párrafos que unan observación, prueba y explicación. Termina indicando qué permite concluir el documento y cuáles son sus límites (fecha, escala o datos ausentes).",
            formulation: "« El documento muestra, por tanto,… Sin embargo, no permite medir / explicar… »"
          }
        ],
        templateTitle: "La frase geográfica eficaz",
        template: ["Observo: un dato preciso del documento", "Localizo: lugar, escala o contraste", "Cito: cifra, elemento de la leyenda o ejemplo", "Explico: concepto del curso + mecanismo", "Matizo: límite de la fuente o conclusión"],
        note: "Sigue primero la consigna: algunos ejercicios piden comparar varios documentos o añadir un croquis."
      }
    }
  },
  {
    id: "literature-analysis",
    details: {
      fr: {
        label: "Littérature espagnole",
        title: "Analyser un texte littéraire",
        intro: "Une analyse littéraire défend une interprétation du texte. Le contexte aide à lire, mais chaque idée doit s'appuyer sur des mots, une forme ou un effet réellement présents dans l'extrait.",
        purpose: "Montrer comment l'écriture produit du sens, plutôt que raconter le texte ou réciter une biographie.",
        steps: [
          {
            title: "1. Situer l'extrait sans le résumer",
            explanation: "Repère la voix, la situation et les éléments de contexte que tu connais avec certitude. Résume uniquement ce qui est indispensable pour comprendre l'enjeu.",
            formulation: "« En este fragmento, [voz / personaje] se enfrenta a… » (Dans cet extrait, la voix / le personnage est confronté à…)"
          },
          {
            title: "2. Formuler une question de lecture",
            explanation: "Cherche une tension, une évolution ou un effet dominant. La question doit porter sur la manière dont le texte construit son sens, pas seulement sur son sujet.",
            formulation: "« ¿Cómo presenta el texto…? » · « ¿De qué manera la voz narrativa…? »"
          },
          {
            title: "3. Organiser deux ou trois axes",
            explanation: "Regroupe tes observations en idées complémentaires qui répondent à la question. Chaque axe doit pouvoir être formulé comme une affirmation et s'appuyer sur plusieurs indices.",
            formulation: "« Primero, el texto…; después, la voz…; por último, … » (D'abord…, ensuite…, enfin…)"
          },
          {
            title: "4. Analyser les citations",
            explanation: "Choisis une citation courte, nomme le procédé observable (image, répétition, temps verbal, point de vue, rythme…) et explique son effet dans ce passage. Ne laisse jamais une citation sans commentaire.",
            formulation: "« La expresión “…” sugiere…; la repetición de… intensifica… » (L'expression suggère… ; la répétition renforce…)"
          },
          {
            title: "5. Conclure sur l'interprétation",
            explanation: "Réponds à la question de lecture en reliant les axes. Ouvre éventuellement sur l'œuvre ou son contexte seulement si tu peux établir un lien précis.",
            formulation: "« En conjunto, estos recursos muestran que… » (Dans l'ensemble, ces procédés montrent que…)"
          }
        ],
        templateTitle: "La chaîne d'analyse",
        template: ["Idée interprétative", "Citation brève et exacte", "Procédé repéré dans le texte", "Effet produit sur le lecteur / le sens", "Lien avec la question de lecture"],
        note: "Les formulations espagnoles sont des amorces : adapte-les au texte, au genre et aux attentes de ton professeur."
      },
      es: {
        label: "Literatura española",
        title: "Analizar un texto literario",
        intro: "Un análisis literario defiende una interpretación del texto. El contexto ayuda a leer, pero cada idea debe apoyarse en palabras, formas o efectos que estén realmente presentes en el fragmento.",
        purpose: "Mostrar cómo la escritura produce sentido, en vez de contar el texto o repetir una biografía.",
        steps: [
          {
            title: "1. Situar el fragmento sin resumirlo",
            explanation: "Identifica la voz, la situación y los datos de contexto que conoces con seguridad. Resume solo lo imprescindible para comprender el tema central.",
            formulation: "« En este fragmento, [voz / personaje] se enfrenta a… »"
          },
          {
            title: "2. Formular una pregunta de lectura",
            explanation: "Busca una tensión, un cambio o un efecto dominante. La pregunta debe centrarse en cómo el texto construye sentido, no solo en el tema.",
            formulation: "« ¿Cómo presenta el texto…? » · « ¿De qué manera la voz narrativa…? »"
          },
          {
            title: "3. Organizar dos o tres ejes",
            explanation: "Agrupa tus observaciones en ideas complementarias que respondan a la pregunta. Cada eje debe poder formularse como una afirmación y apoyarse en varios indicios.",
            formulation: "« Primero, el texto…; después, la voz…; por último, … »"
          },
          {
            title: "4. Analizar las citas",
            explanation: "Elige una cita breve, identifica el recurso observable (imagen, repetición, tiempo verbal, punto de vista, ritmo…) y explica su efecto en el fragmento. No dejes ninguna cita sin comentario.",
            formulation: "« La expresión “…” sugiere…; la repetición de… intensifica… »"
          },
          {
            title: "5. Concluir sobre la interpretación",
            explanation: "Responde a la pregunta de lectura relacionando los ejes. Añade una relación con la obra o el contexto solo si puedes justificarla con precisión.",
            formulation: "« En conjunto, estos recursos muestran que… »"
          }
        ],
        templateTitle: "La cadena de análisis",
        template: ["Idea interpretativa", "Cita breve y exacta", "Recurso identificado en el texto", "Efecto sobre el lector / el sentido", "Relación con la pregunta de lectura"],
        note: "Estas formulaciones son comienzos posibles: adáptalos al texto, al género y a las indicaciones de tu profesor."
      }
    }
  },
  {
    id: "spanish-writing",
    details: {
      fr: {
        label: "Expression écrite en espagnol",
        title: "Rédiger une réponse argumentée",
        intro: "Une réponse efficace reste lisible et répond à la consigne. Une idée claire, bien expliquée et illustrée vaut mieux qu'une phrase compliquée ou un vocabulaire risqué.",
        purpose: "Défendre une réponse personnelle et organisée dans un espagnol clair, en respectant le sujet.",
        steps: [
          {
            title: "1. Comprendre la consigne et choisir une réponse",
            explanation: "Repère le thème, le type de texte demandé, le destinataire et le verbe de consigne. Décide ce que tu veux défendre avant de rédiger.",
            formulation: "« En mi opinión, … » · « Estoy de acuerdo / no estoy de acuerdo porque… »"
          },
          {
            title: "2. Préparer un mini-plan",
            explanation: "Note une idée principale, deux arguments et un exemple pour chacun. Prévois une courte introduction et une conclusion qui répond à la question.",
            formulation: "« Primero voy a explicar…; además…; por último… »"
          },
          {
            title: "3. Construire des paragraphes efficaces",
            explanation: "Un paragraphe développe une idée : annonce-la, explique-la, puis illustre-la. Relie explicitement l'exemple à l'argument au lieu de simplement l'énumérer.",
            formulation: "« Una razón importante es… Esto se debe a que… Por ejemplo… Este ejemplo demuestra que… »"
          },
          {
            title: "4. Relier les idées et choisir une langue sûre",
            explanation: "Utilise quelques connecteurs précis (sin embargo, por eso, además, aunque). Privilégie des phrases que tu sais construire et vérifie les temps, les accords et les accents.",
            formulation: "« Por un lado…; por otro lado… » · « Sin embargo… » · « Por eso… »"
          },
          {
            title: "5. Conclure et relire",
            explanation: "Réponds clairement à la consigne sans ajouter un argument nouveau. Garde quelques minutes pour vérifier les verbes, les accords, les accents et la ponctuation.",
            formulation: "« En conclusión, … Por estas razones, considero que… »"
          }
        ],
        templateTitle: "Le paragraphe argumenté",
        template: ["Idée : répondre à la question", "Explication : pourquoi cette idée tient", "Exemple : fait ou situation précise", "Lien : ce que l'exemple démontre", "Conclusion : réponse synthétique à la consigne"],
        note: "Les consignes peuvent demander un format précis (article, lettre, opinion…) : respecte d'abord le genre demandé."
      },
      es: {
        label: "Expresión escrita en español",
        title: "Redactar una respuesta argumentada",
        intro: "Una respuesta eficaz es clara y responde a la consigna. Una idea bien explicada e ilustrada vale más que una frase complicada o un vocabulario arriesgado.",
        purpose: "Defender una respuesta personal y ordenada en un español claro, respetando el tema.",
        steps: [
          {
            title: "1. Comprender la consigna y elegir una postura",
            explanation: "Identifica el tema, el tipo de texto, el destinatario y el verbo de la consigna. Decide qué idea vas a defender antes de escribir.",
            formulation: "« En mi opinión, … » · « Estoy de acuerdo / no estoy de acuerdo porque… »"
          },
          {
            title: "2. Preparar un pequeño plan",
            explanation: "Anota una idea principal, dos argumentos y un ejemplo para cada uno. Prepara una breve introducción y una conclusión que responda a la pregunta.",
            formulation: "« Primero voy a explicar…; además…; por último… »"
          },
          {
            title: "3. Construir párrafos eficaces",
            explanation: "Cada párrafo desarrolla una idea: preséntala, explíquela y luego ilústrala. Relaciona explícitamente el ejemplo con el argumento, sin limitarte a enumerarlo.",
            formulation: "« Una razón importante es… Esto se debe a que… Por ejemplo… Este ejemplo demuestra que… »"
          },
          {
            title: "4. Conectar ideas y elegir un lenguaje seguro",
            explanation: "Utiliza algunos conectores precisos (sin embargo, por eso, además, aunque). Elige frases que sepas construir y revisa tiempos, concordancia y tildes.",
            formulation: "« Por un lado…; por otro lado… » · « Sin embargo… » · « Por eso… »"
          },
          {
            title: "5. Concluir y revisar",
            explanation: "Responde claramente a la consigna sin añadir un argumento nuevo. Reserva unos minutos para revisar verbos, concordancia, tildes y puntuación.",
            formulation: "« En conclusión, … Por estas razones, considero que… »"
          }
        ],
        templateTitle: "El párrafo argumentativo",
        template: ["Idea: responder a la pregunta", "Explicación: por qué se sostiene", "Ejemplo: hecho o situación concreta", "Relación: qué demuestra el ejemplo", "Conclusión: respuesta sintética a la consigna"],
        note: "La consigna puede pedir un formato concreto (artículo, carta, opinión…): respeta primero el género solicitado."
      }
    }
  },
  {
    id: "oral-presentation",
    details: {
      fr: {
        label: "Expression orale en espagnol",
        title: "Présenter et défendre ses idées à l'oral",
        intro: "Une prise de parole claire est construite, audible et adaptée à la consigne. Prépare un fil conducteur plutôt qu'un texte à lire.",
        purpose: "Faire comprendre une réflexion personnelle avec des repères précis, en restant en contact avec le public.",
        steps: [
          {
            title: "1. Clarifier la consigne et le format",
            explanation: "Repère la question, le type d'intervention, le temps disponible, le support autorisé et l'échange éventuellement prévu. Le format exact dépend de l'épreuve et des consignes de ton professeur.",
            formulation: "« La pregunta que voy a responder es… »"
          },
          {
            title: "2. Préparer un fil conducteur",
            explanation: "Formule une idée directrice, puis choisis deux ou trois étapes et un exemple précis pour chacune. Note des mots-clés, pas des phrases complètes : tu pourras parler sans lire.",
            formulation: "« Mi idea principal es…; para explicarla, primero…, después… »"
          },
          {
            title: "3. Ouvrir et annoncer le parcours",
            explanation: "Présente le thème et la question dès le début. Donne juste le contexte nécessaire et annonce les étapes de ta présentation.",
            formulation: "« Buenos días / buenas tardes. Hoy voy a hablar de…; me centraré en… y responderé a la pregunta… »"
          },
          {
            title: "4. Développer en restant audible",
            explanation: "Une idée par étape : affirme, explique, illustre, puis relie l'exemple à la question. Articule, ralentis sur les mots importants, regarde le public et utilise les notes comme repères.",
            formulation: "« En primer lugar…; por ejemplo… Esto demuestra que… » · « Además… » · « Sin embargo… »"
          },
          {
            title: "5. Conclure et répondre aux questions",
            explanation: "Réponds explicitement à la question et résume l'idée essentielle. Écoute jusqu'au bout ; si une question n'est pas claire, demande une précision. Si tu ignores un détail, dis-le honnêtement et raisonne à partir de ce que tu sais.",
            formulation: "« En conclusión… » · « ¿Podría repetir o precisar la pregunta? » · « No recuerdo el dato exacto, pero… »"
          }
        ],
        templateTitle: "Une trame souple",
        template: ["Ouverture : thème, contexte utile et question", "Idée directrice + annonce de deux ou trois étapes", "Développement : une idée, une preuve ou un exemple par étape", "Conclusion : réponse directe et bilan", "Échange : écouter, reformuler si besoin, répondre avec précision"],
        note: "Adapte la durée, le support et la place des questions au format réellement demandé par ton lycée et ton professeur."
      },
      es: {
        label: "Expresión oral en español",
        title: "Presentar y defender ideas oralmente",
        intro: "Una intervención clara tiene una estructura, se oye bien y responde a la consigna. Prepara un hilo conductor, no un texto para leer.",
        purpose: "Transmitir una reflexión personal con referencias precisas y mantener el contacto con el público.",
        steps: [
          {
            title: "1. Comprender la consigna y el formato",
            explanation: "Identifica la pregunta, el tipo de intervención, el tiempo disponible, el apoyo permitido y si habrá un intercambio. El formato concreto depende de la prueba y de las indicaciones del profesor.",
            formulation: "« La pregunta que voy a responder es… »"
          },
          {
            title: "2. Preparar un hilo conductor",
            explanation: "Formula una idea principal y elige dos o tres partes, con un ejemplo preciso para cada una. Anota palabras clave, no frases completas: así podrás hablar sin leer.",
            formulation: "« Mi idea principal es…; para explicarla, primero…, después… »"
          },
          {
            title: "3. Abrir y anunciar el recorrido",
            explanation: "Presenta el tema y la pregunta desde el principio. Añade solo el contexto necesario y anuncia las etapas de tu exposición.",
            formulation: "« Buenos días / buenas tardes. Hoy voy a hablar de…; me centraré en… y responderé a la pregunta… »"
          },
          {
            title: "4. Desarrollar con claridad y contacto",
            explanation: "Una idea por parte: afírmala, explícala, ilústrala y relaciónala con la pregunta. Vocaliza, reduce la velocidad en las ideas clave, mira al público y usa tus notas como guía.",
            formulation: "« En primer lugar…; por ejemplo… Esto demuestra que… » · « Además… » · « Sin embargo… »"
          },
          {
            title: "5. Concluir y responder preguntas",
            explanation: "Responde claramente a la pregunta y resume la idea esencial. Escucha hasta el final; si no entiendes una pregunta, pide una aclaración. Si desconoces un dato, dilo con sinceridad y razona a partir de lo que sí sabes.",
            formulation: "« En conclusión… » · « ¿Podría repetir o precisar la pregunta? » · « No recuerdo el dato exacto, pero… »"
          }
        ],
        templateTitle: "Una estructura flexible",
        template: ["Apertura: tema, contexto necesario y pregunta", "Idea principal + anuncio de dos o tres partes", "Desarrollo: una idea, una prueba o un ejemplo por parte", "Conclusión: respuesta directa y balance", "Intercambio: escuchar, reformular si hace falta y responder con precisión"],
        note: "Adapta el tiempo, el apoyo y el espacio para preguntas al formato que indique tu centro y tu profesor."
      }
    }
  }
];

const practiceTasks = [
  {
    id: "history-composition",
    category: "history",
    summary: { fr: "Sujet original · argumenter avec des repères historiques", es: "Tema original · argumentar con referencias históricas" },
    details: {
      fr: {
        title: "L'Espagne de la Seconde République à la démocratie",
        label: "Composition d'histoire · sujet d'entraînement",
        prompt: "Dans quelle mesure la démocratisation de l'Espagne, de 1931 au début des années 1980, est-elle marquée par des ruptures et des continuités ?",
        support: ["Délimite le sujet de la proclamation de la Seconde République à la consolidation démocratique du début des années 1980.", "Mobilise des repères précis : guerre civile (1936-1939), dictature franquiste, mort de Franco (1975), Constitution (1978), tentative de coup d'État (1981) et alternance (1982).", "Ce sujet est original et n'est pas une annale officielle."],
        tasks: ["Définis les termes et les bornes chronologiques ; formule une problématique.", "Construis un plan organisé en deux ou trois parties.", "Rédige une introduction, un paragraphe argumenté et une conclusion en reliant chaque exemple à ton idée."],
        correction: ["Une première partie peut analyser les réformes et les tensions de la République, puis la rupture de la guerre civile.", "Une deuxième partie peut montrer les caractéristiques et les transformations du franquisme, sans confondre croissance économique et démocratisation.", "Une dernière partie peut expliquer la transition négociée et la consolidation institutionnelle ; appuie chaque étape sur des dates et des acteurs exacts.", "La réponse doit nuancer l'idée de continuité : l'expérience démocratique est interrompue par la dictature, mais les conflits mémoriels et les débats territoriaux se prolongent."],
        note: "Sujet pédagogique original, non officiel. Adapte le temps et la longueur aux consignes données en classe."
      },
      es: {
        title: "España desde la Segunda República hasta la democracia",
        label: "Composición de historia · ejercicio de práctica",
        prompt: "¿En qué medida la democratización de España, desde 1931 hasta comienzos de los años ochenta, estuvo marcada por rupturas y continuidades?",
        support: ["Delimita el tema desde la proclamación de la Segunda República hasta la consolidación democrática de comienzos de los años ochenta.", "Utiliza referencias precisas: Guerra Civil (1936-1939), dictadura franquista, muerte de Franco (1975), Constitución (1978), intento de golpe de Estado (1981) y alternancia (1982).", "Este tema es original y no es un examen oficial anterior."],
        tasks: ["Define los términos y los límites cronológicos; formula una problemática.", "Construye un plan organizado en dos o tres partes.", "Redacta una introducción, un párrafo argumentado y una conclusión relacionando cada ejemplo con tu idea."],
        correction: ["Una primera parte puede analizar las reformas y tensiones de la República y después la ruptura de la Guerra Civil.", "Una segunda parte puede explicar las características y transformaciones del franquismo, sin confundir crecimiento económico con democratización.", "Una última parte puede explicar la transición negociada y la consolidación institucional; apoya cada etapa con fechas y actores precisos.", "Matiza la idea de continuidad: la dictadura interrumpe la experiencia democrática, pero los conflictos de memoria y los debates territoriales continúan."],
        note: "Ejercicio pedagógico original, no oficial. Adapta el tiempo y la extensión a las indicaciones de clase."
      }
    }
  },
  {
    id: "geography-documents",
    category: "geography",
    summary: { fr: "Sujet original · analyser un jeu de données fictif", es: "Tema original · analizar datos ficticios" },
    details: {
      fr: {
        title: "Une métropole et ses mobilités quotidiennes",
        label: "Analyse de documents en géographie · sujet d'entraînement",
        prompt: "À partir des données ci-dessous et de tes connaissances, explique comment les mobilités révèlent l'organisation et les inégalités d'une aire métropolitaine.",
        support: ["Données fictives créées uniquement pour cet exercice : elles ne décrivent aucune ville réelle.", "Centre métropolitain : 62 % des emplois du territoire et 38 % des habitants ; 71 % des actifs entrants utilisent les transports collectifs.", "Couronne périurbaine : 24 % des emplois et 42 % des habitants ; 64 % des actifs utilisent principalement la voiture.", "Les temps de trajet médians indiqués dans ce jeu fictif sont de 28 minutes depuis le centre et 51 minutes depuis la couronne périurbaine."],
        tasks: ["Présente la nature et la limite du support : données synthétiques, sans source réelle.", "Compare au moins deux chiffres et situe les contrastes entre centre et couronne.", "Explique ces écarts avec les notions de métropolisation, périurbanisation et accessibilité.", "Conclue en proposant un enjeu d'aménagement, sans prétendre que les données prouvent une solution unique."],
        correction: ["Le centre concentre davantage d'emplois que d'habitants ; la couronne périurbaine présente la situation inverse.", "Les modes de transport et les temps de trajet suggèrent une dépendance automobile plus forte et des déplacements plus longs en périphérie.", "Relie les observations à la répartition des logements et des emplois, puis nuance : un tableau synthétique ne renseigne ni sur les revenus ni sur les différences entre individus.", "Un enjeu possible est de renforcer les alternatives de transport et la connexion entre quartiers résidentiels et pôles d'emploi."],
        note: "Les chiffres sont explicitement fictifs : ne les cite pas comme des statistiques réelles. Exercice pédagogique original, non officiel."
      },
      es: {
        title: "Una metrópoli y sus desplazamientos cotidianos",
        label: "Análisis de documentos geográficos · ejercicio de práctica",
        prompt: "A partir de los datos siguientes y de tus conocimientos, explica cómo la movilidad revela la organización y las desigualdades de un área metropolitana.",
        support: ["Datos ficticios creados únicamente para este ejercicio: no describen ninguna ciudad real.", "Centro metropolitano: 62 % de los empleos del territorio y 38 % de la población; el 71 % de los trabajadores que llegan utiliza transporte público.", "Corona periurbana: 24 % de los empleos y 42 % de la población; el 64 % de los trabajadores utiliza principalmente el coche.", "Los tiempos medianos de desplazamiento de este conjunto ficticio son de 28 minutos desde el centro y 51 minutos desde la corona periurbana."],
        tasks: ["Presenta el tipo y el límite del material: datos sintéticos, sin fuente real.", "Compara al menos dos cifras y localiza los contrastes entre centro y corona.", "Explica estas diferencias con los conceptos de metropolización, periurbanización y accesibilidad.", "Concluye con un reto de ordenación, sin afirmar que los datos demuestran una única solución."],
        correction: ["El centro concentra más empleos que población; en la corona periurbana ocurre lo contrario.", "Los medios de transporte y los tiempos sugieren una mayor dependencia del coche y desplazamientos más largos en la periferia.", "Relaciona las observaciones con la distribución de viviendas y empleos y matiza: una tabla sintética no informa sobre ingresos ni diferencias individuales.", "Un reto posible es reforzar alternativas de transporte y conexiones entre barrios residenciales y centros de empleo."],
        note: "Las cifras son explícitamente ficticias: no las cites como estadísticas reales. Ejercicio pedagógico original, no oficial."
      }
    }
  },
  {
    id: "literature-analysis",
    category: "literature",
    summary: { fr: "Sujet original · commenter un court texte inédit", es: "Tema original · comentar un texto breve inédito" },
    details: {
      fr: {
        title: "L'école, la mémoire et le silence",
        label: "Analyse littéraire en espagnol · sujet d'entraînement",
        prompt: "Comment ce court texte construit-il le souvenir d'une école et fait-il entendre une absence ?",
        support: ["Texte original, écrit pour cet exercice :", "« Cuando volvimos al pueblo, la escuela seguía allí, pequeña y blanca. En la pared quedaba la marca más clara de un retrato retirado. Mi abuela abrió la puerta, pero no entró. Dijo que algunas voces todavía esperaban en el aula. Yo solo oí el viento pasar entre los pupitres vacíos. »"],
        tasks: ["Situe la voix narrative et repère les oppositions qui structurent le passage.", "Propose une problématique et deux axes d'analyse.", "Appuie chaque idée sur un mot ou une citation brève du texte, puis explique l'effet produit."],
        correction: ["La première personne et le retour au village inscrivent le passage dans un souvenir ; le regard de l'enfant ne sait pas tout, ce qui entretient une part de mystère.", "La salle « pequeña y blanca » contraste avec la trace du portrait retiré et les pupitres vides : l'absence devient visible.", "La grand-mère refuse d'entrer tandis que le narrateur entend seulement le vent ; cette différence de perception suggère une mémoire douloureuse sans l'expliciter.", "Évite d'affirmer un contexte historique précis : le texte ne donne ni date ni événement identifié. Toute hypothèse doit rester appuyée sur ses indices."],
        note: "Le passage est un texte inédit rédigé pour l'entraînement, pas un extrait d'œuvre publiée ni une annale officielle."
      },
      es: {
        title: "La escuela, la memoria y el silencio",
        label: "Análisis literario en español · ejercicio de práctica",
        prompt: "¿Cómo construye este breve texto el recuerdo de una escuela y expresa una ausencia?",
        support: ["Texto original escrito para este ejercicio:", "«Cuando volvimos al pueblo, la escuela seguía allí, pequeña y blanca. En la pared quedaba la marca más clara de un retrato retirado. Mi abuela abrió la puerta, pero no entró. Dijo que algunas voces todavía esperaban en el aula. Yo solo oí el viento pasar entre los pupitres vacíos.»"],
        tasks: ["Sitúa la voz narrativa e identifica las oposiciones que estructuran el fragmento.", "Propón una pregunta de lectura y dos ejes de análisis.", "Apoya cada idea en una palabra o cita breve y explica el efecto producido."],
        correction: ["La primera persona y el regreso al pueblo sitúan el fragmento en un recuerdo; la mirada infantil no lo sabe todo y mantiene cierto misterio.", "El aula «pequeña y blanca» contrasta con la marca del retrato retirado y los pupitres vacíos: la ausencia se vuelve visible.", "La abuela se niega a entrar mientras el narrador solo oye el viento; la diferencia de percepción sugiere una memoria dolorosa sin explicitarla.", "Evita afirmar un contexto histórico preciso: el texto no da una fecha ni identifica un acontecimiento. Toda hipótesis debe apoyarse en indicios."],
        note: "El fragmento es un texto inédito creado para practicar; no procede de una obra publicada ni de un examen oficial."
      }
    }
  },
  {
    id: "spanish-writing",
    category: "spanish",
    summary: { fr: "Sujet original · défendre un point de vue en espagnol", es: "Tema original · defender una postura en español" },
    details: {
      fr: {
        title: "La mémoire a-t-elle sa place à l'école ?",
        label: "Expression écrite en espagnol · sujet d'entraînement",
        prompt: "Redacta en espagnol un texte argumentatif répondant à la question : « ¿Debe la escuela enseñar la memoria de las dictaduras y de los conflictos del pasado? »",
        support: ["Format d'entraînement : article d'opinion pour le journal du lycée.", "Présente clairement ton point de vue, développe deux arguments et donne au moins un exemple concret.", "Utilise un registre adapté, des connecteurs variés et une conclusion qui répond à la question."],
        tasks: ["Prépare une thèse et deux arguments complémentaires.", "Rédige une introduction courte, deux paragraphes et une conclusion en espagnol.", "Relis les temps verbaux, les accords, les accents et la cohérence des connecteurs."],
        correction: ["Une réponse pertinente peut défendre l'enseignement de la mémoire pour comprendre les droits, la démocratie et les expériences des victimes.", "Nuance les risques : simplification, désaccord sur les récits ou manque de temps ; propose de croiser les sources et les points de vue.", "Un paragraphe efficace présente une idée, l'explique, l'illustre et relie l'exemple à la thèse.", "Évalue la réponse sur le respect du genre, la progression argumentative, la précision des exemples et la correction de l'espagnol — pas sur une opinion imposée."],
        note: "Sujet pédagogique original, non officiel. Le contenu et la longueur doivent suivre les consignes données par ton professeur."
      },
      es: {
        title: "¿Tiene la memoria un lugar en la escuela?",
        label: "Expresión escrita en español · ejercicio de práctica",
        prompt: "Redacta un texto argumentativo que responda a la pregunta: «¿Debe la escuela enseñar la memoria de las dictaduras y de los conflictos del pasado?»",
        support: ["Formato de práctica: artículo de opinión para el periódico del instituto.", "Expón claramente tu postura, desarrolla dos argumentos y aporta al menos un ejemplo concreto.", "Utiliza un registro adecuado, conectores variados y una conclusión que responda a la pregunta."],
        tasks: ["Prepara una tesis y dos argumentos complementarios.", "Escribe una breve introducción, dos párrafos y una conclusión en español.", "Revisa los tiempos verbales, la concordancia, las tildes y la coherencia de los conectores."],
        correction: ["Una respuesta pertinente puede defender la enseñanza de la memoria para comprender los derechos, la democracia y las experiencias de las víctimas.", "Matiza los riesgos: simplificación, desacuerdo entre relatos o falta de tiempo; propone contrastar fuentes y puntos de vista.", "Un párrafo eficaz presenta una idea, la explica, la ilustra y relaciona el ejemplo con la tesis.", "Evalúa el respeto del género, la progresión argumentativa, la precisión de los ejemplos y la corrección del español, no una opinión impuesta."],
        note: "Ejercicio pedagógico original, no oficial. El contenido y la extensión deben seguir las indicaciones de tu profesor."
      }
    }
  }
];

const literaryWorks = [
  {
    id: "historia-de-una-maestra",
    details: {
      fr: {
        title: "Historia de una maestra",
        author: "Josefina Aldecoa (1926–2011)",
        authorBio: "Écrivaine et pédagogue espagnole, née Josefina Rodríguez Álvarez à La Robla (León). Son expérience de l'enseignement nourrit une œuvre attentive à l'école, à la mémoire et aux transformations sociales.",
        summary: "À travers le regard de Gabriela, institutrice, le roman suit une vocation et plusieurs étapes de vie au fil des bouleversements de l'Espagne du XXe siècle. Les écoles rurales, les inégalités d'accès au savoir, l'expérience en Guinée espagnole et les espoirs de la Seconde République composent un récit où l'histoire collective rejoint l'histoire d'une femme. Le livre fait de l'éducation un enjeu de liberté, sans réduire ses personnages à de simples symboles.",
        readingPath: [
          { title: "1. La vocation de Gabriela", summary: "Repère ce qui attire Gabriela vers l'enseignement. Observe comment le récit associe le métier à l'autonomie, au savoir et à la possibilité d'agir." },
          { title: "2. Les premières écoles", summary: "Les conditions matérielles et sociales des villages montrent les limites auxquelles se heurte l'instruction. Compare les attentes de l'institutrice avec les réalités quotidiennes des élèves." },
          { title: "3. Départ, rencontres et vie familiale", summary: "Les déplacements élargissent le regard de Gabriela sur les inégalités et sur son propre rôle. Suis l'évolution de ses choix et de ses relations, sans confondre récit personnel et chronique historique." },
          { title: "4. Espoirs républicains et rupture", summary: "Les projets de réforme et les tensions politiques transforment le cadre de vie des personnages. Analyse comment le récit fait sentir la fragilité des espoirs et la violence de la rupture." }
        ],
        themes: ["Éducation et émancipation", "École rurale et inégalités", "Condition des femmes", "Mémoire individuelle et histoire collective", "Espoir politique et violence"],
        keyIdeas: [
          "Enseigner peut ouvrir des chemins vers l'autonomie, mais l'accès au savoir reste inégal.",
          "Le parcours de Gabriela relie les choix personnels aux transformations politiques de l'Espagne.",
          "Les espoirs de réforme se heurtent à la fragilité des institutions et à la violence politique.",
          "Le regard d'une femme donne une dimension intime à l'histoire collective."
        ],
        passages: [
          { title: "Le choix de devenir institutrice", cue: "Repère une phrase où Gabriela formule son rapport au métier ou au savoir. Analyse le vocabulaire du désir, du devoir ou de la liberté." },
          { title: "Une classe confrontée au manque de moyens", cue: "Choisis un détail concret sur l'école ou les élèves. Explique comment il rend visible une inégalité sociale." },
          { title: "L'expérience hors de la péninsule", cue: "Retrouve un passage qui modifie le regard de Gabriela sur le monde. Distingue son expérience personnelle du contexte colonial." },
          { title: "La rupture politique", cue: "Relève un passage où les nouvelles politiques ou les tensions entrent dans la vie quotidienne. Observe le changement de ton et de rythme." }
        ],
        charactersTitle: "Personnages à suivre",
        characters: ["Gabriela : institutrice et voix qui relie l'expérience personnelle aux changements historiques.", "Ezequiel : proche de Gabriela dont les choix et les convictions éclairent les tensions de l'époque.", "Juana : fille de Gabriela, qui inscrit le récit dans une nouvelle génération."]
      },
      es: {
        title: "Historia de una maestra",
        author: "Josefina Aldecoa (1926–2011)",
        authorBio: "Escritora y pedagoga española, nacida como Josefina Rodríguez Álvarez en La Robla (León). Su experiencia educativa inspira una obra atenta a la escuela, la memoria y los cambios sociales.",
        summary: "A través de la mirada de Gabriela, maestra, la novela recorre una vocación y varias etapas vitales durante las transformaciones de la España del siglo XX. Las escuelas rurales, las desigualdades educativas, la experiencia en la Guinea española y las esperanzas de la Segunda República forman un relato donde la historia colectiva se cruza con la de una mujer. La educación aparece como una posibilidad de libertad, sin convertir a los personajes en simples símbolos.",
        readingPath: [
          { title: "1. La vocación de Gabriela", summary: "Observa qué atrae a Gabriela hacia la enseñanza. Fíjate en cómo el oficio se relaciona con la autonomía, el conocimiento y la posibilidad de actuar." },
          { title: "2. Las primeras escuelas", summary: "Las condiciones materiales y sociales de los pueblos muestran los límites de la educación. Compara las expectativas de la maestra con la vida cotidiana del alumnado." },
          { title: "3. Viajes, encuentros y vida familiar", summary: "Los desplazamientos amplían la mirada de Gabriela sobre las desigualdades y sobre su propio papel. Sigue sus decisiones y relaciones sin confundir la experiencia personal con la crónica histórica." },
          { title: "4. Esperanzas republicanas y ruptura", summary: "Los proyectos de reforma y las tensiones políticas transforman la vida de los personajes. Analiza cómo el relato muestra la fragilidad de las esperanzas y la violencia de la ruptura." }
        ],
        themes: ["Educación y emancipación", "Escuela rural y desigualdad", "Condición de la mujer", "Memoria individual e historia colectiva", "Esperanza política y violencia"],
        keyIdeas: [
          "Enseñar puede abrir caminos hacia la autonomía, pero el acceso al saber sigue siendo desigual.",
          "El recorrido de Gabriela une las decisiones personales con los cambios políticos de España.",
          "Las esperanzas de reforma chocan con la fragilidad institucional y la violencia política.",
          "La mirada de una mujer da una dimensión íntima a la historia colectiva."
        ],
        passages: [
          { title: "La decisión de ser maestra", cue: "Busca una frase en la que Gabriela exprese su relación con el oficio o el conocimiento. Analiza el vocabulario del deseo, el deber o la libertad." },
          { title: "Un aula con pocos recursos", cue: "Elige un detalle concreto sobre la escuela o el alumnado. Explica cómo hace visible una desigualdad social." },
          { title: "La experiencia fuera de la península", cue: "Localiza un pasaje que cambie la mirada de Gabriela sobre el mundo. Distingue su experiencia personal del contexto colonial." },
          { title: "La ruptura política", cue: "Encuentra un pasaje donde las nuevas políticas o las tensiones entren en la vida cotidiana. Observa el cambio de tono y ritmo." }
        ],
        charactersTitle: "Personajes principales",
        characters: ["Gabriela: maestra y voz que conecta la experiencia personal con los cambios históricos.", "Ezequiel: persona cercana a Gabriela; sus decisiones e ideas reflejan tensiones de la época.", "Juana: hija de Gabriela, que incorpora al relato una nueva generación."]
      }
    }
  },
  {
    id: "entre-lineas",
    sourceUrl: "https://crisol.parisnanterre.fr/index.php/crisol/es/article/view/840",
    sourceTitle: "El cuento y la vida: Entre líneas: el cuento o la vida de Luis Landero — CRISOL, Universidad Paris Nanterre",
    details: {
      fr: {
        title: "Entre líneas: el cuento o la vida",
        category: "RÉCIT HYBRIDE",
        author: "Luis Landero",
        authorBio: "Écrivain espagnol, Luis Landero s'est fait connaître avec son premier roman, Juegos de la edad tardía (1989). La narration, les récits populaires et le rapport entre fiction et réalité traversent son œuvre.",
        summary: "Cette œuvre n'est pas un roman linéaire : elle mêle essai, récit de fiction et réflexion autobiographique pour interroger notre besoin de raconter. Manuel Pérez Aguado, professeur de littérature, lecteur et écrivain, sert de fil conducteur à une réflexion sur la façon dont les histoires façonnent notre perception du réel. Avec un ton à la fois humoristique et pédagogique, le livre met en valeur la tradition orale, l'école et la transmission de la culture humaniste.",
        readingPath: [
          { title: "1. Manuel et ses origines", summary: "Repère les souvenirs d'enfance et les récits populaires qui nourrissent l'imaginaire de Manuel. Observe le contraste entre tradition orale, culture scolaire et modernité." },
          { title: "2. Le lecteur, le professeur et l'écrivain", summary: "Suis les différentes facettes de Manuel. Demande-toi comment l'expérience de la lecture et de l'enseignement éclaire la vocation d'écrire." },
          { title: "3. Deux voix entre fiction et vie", summary: "Observe l'alternance entre le récit à la troisième personne consacré à Manuel et les interventions à la première personne. La voix qui évoque l'auteur ne se confond pas automatiquement avec l'auteur réel." },
          { title: "4. Transmettre les histoires", summary: "Relie la réflexion sur les récits à la place de l'école et de la culture humaniste. La scène finale de l'enfant et de la vieille femme sous un évonyme condense l'idée de transmission." }
        ],
        themes: ["Raconter et comprendre le réel", "Fiction, autobiographie et mémoire", "Tradition orale et culture écrite", "École et transmission", "Le métier exigeant d'écrivain", "Culture humaniste face à la modernité audiovisuelle"],
        keyIdeas: [
          "Les histoires entendues dans l'enfance aident à interpréter la vie et à imaginer d'autres mondes.",
          "Lire, enseigner et écrire sont présentés comme différentes façons de faire vivre les récits.",
          "L'alternance des voix invite à distinguer le narrateur, le personnage et l'auteur réel.",
          "Transmettre des histoires relie les générations et entretient un dialogue avec la culture."
        ],
        passages: [
          { title: "Les souvenirs du village", cue: "Retrouve un passage sur l'enfance de Manuel et les histoires entendues. Analyse comment la mémoire populaire devient une matière littéraire." },
          { title: "Manuel lecteur ou professeur", cue: "Choisis une scène liée à la lecture, à l'enseignement ou à l'écriture. Observe le ton humoristique et ce qu'il révèle de la vocation." },
          { title: "Les réflexions sur le récit", cue: "Repère un passage où les voix narratives ou les commentaires questionnent les frontières entre fiction et réalité. N'assimile pas directement le narrateur à Landero." },
          { title: "L'image finale de transmission", cue: "Examine la scène finale de l'enfant et de la vieille femme sous l'évonyme. Explique comment cette image résume la transmission d'une histoire." }
        ],
        charactersTitle: "Figures à suivre",
        characters: ["Manuel Pérez Aguado : professeur de littérature, lecteur et écrivain ; « Manolito » pour ses amis et « don Manuel » en classe.", "La voix à la première personne : elle fait écho à Landero et intervient en contrepoint ; distingue la voix narrative de l'auteur biographique.", "L'enfant et la vieille femme : figures anonymes de l'image finale, associées à la transmission des récits."]
      },
      es: {
        title: "Entre líneas: el cuento o la vida",
        category: "OBRA HÍBRIDA",
        author: "Luis Landero",
        authorBio: "Escritor español, Luis Landero se dio a conocer con su primera novela, Juegos de la edad tardía (1989). La narración, los relatos populares y la relación entre ficción y realidad atraviesan su obra.",
        summary: "Esta obra no es una novela lineal: combina ensayo, relato de ficción y reflexión autobiográfica para explorar nuestra necesidad de contar. Manuel Pérez Aguado, profesor de literatura, lector y escritor, sirve de hilo conductor para pensar cómo los relatos moldean nuestra percepción de lo real. Con un tono humorístico y pedagógico, el libro destaca la tradición oral, la escuela y la transmisión de la cultura humanística.",
        readingPath: [
          { title: "1. Manuel y sus orígenes", summary: "Localiza los recuerdos de infancia y los relatos populares que alimentan la imaginación de Manuel. Observa el contraste entre tradición oral, cultura escolar y modernidad." },
          { title: "2. El lector, el profesor y el escritor", summary: "Sigue las distintas facetas de Manuel. Pregúntate cómo la experiencia de la lectura y la enseñanza ilumina la vocación de escribir." },
          { title: "3. Dos voces entre ficción y vida", summary: "Observa la alternancia entre el relato en tercera persona sobre Manuel y las intervenciones en primera persona. La voz que evoca al autor no se identifica automáticamente con el autor real." },
          { title: "4. Transmitir los relatos", summary: "Relaciona la reflexión sobre los relatos con el papel de la escuela y la cultura humanística. La escena final del niño y la anciana bajo un evónimo condensa la idea de transmisión." }
        ],
        themes: ["Contar y comprender lo real", "Ficción, autobiografía y memoria", "Tradición oral y cultura escrita", "Escuela y transmisión", "El exigente oficio de escribir", "Cultura humanística frente a la modernidad audiovisual"],
        keyIdeas: [
          "Las historias escuchadas en la infancia ayudan a interpretar la vida e imaginar otros mundos.",
          "Leer, enseñar y escribir aparecen como distintas formas de dar vida a los relatos.",
          "La alternancia de voces invita a distinguir entre narrador, personaje y autor real.",
          "Transmitir historias une generaciones y mantiene vivo el diálogo con la cultura."
        ],
        passages: [
          { title: "Los recuerdos del pueblo", cue: "Busca un pasaje sobre la infancia de Manuel y las historias que escucha. Analiza cómo la memoria popular se convierte en materia literaria." },
          { title: "Manuel lector o profesor", cue: "Elige una escena relacionada con la lectura, la enseñanza o la escritura. Observa el tono humorístico y lo que revela sobre la vocación." },
          { title: "Las reflexiones sobre el relato", cue: "Localiza un pasaje donde las voces narrativas o los comentarios cuestionen los límites entre ficción y realidad. No identifiques automáticamente al narrador con Landero." },
          { title: "La imagen final de transmisión", cue: "Examina la escena final del niño y la anciana bajo el evónimo. Explica cómo esa imagen resume la transmisión de un relato." }
        ],
        charactersTitle: "Figuras principales",
        characters: ["Manuel Pérez Aguado: profesor de literatura, lector y escritor; «Manolito» para sus amigos y «don Manuel» en clase.", "La voz en primera persona: dialoga con Landero y aparece en contrapunto; distingue la voz narrativa del autor biográfico.", "El niño y la anciana: figuras anónimas de la imagen final, asociadas a la transmisión de los relatos."]
      }
    }
  }
];

const grid = document.querySelector("#sheets-grid");
const grammarGrid = document.querySelector("#grammar-grid");
const practiceGrid = document.querySelector("#practice-grid");
const quizGrid = document.querySelector("#quiz-grid");
const searchInput = document.querySelector("#search-input");
const detailView = document.querySelector("#detail-view");
const detailContent = document.querySelector("#detail-content");
const overviewSections = [...document.querySelectorAll("main > section:not(#detail-view)")];
let revealObserver = null;
let activeFlashcardSheetId = "";
let activeFlashcardIndex = 0;
let flashcardRevealed = false;
const quizStates = new Map();
const QUIZ_QUESTIONS_PER_SESSION = 5;
const QUIZ_PERFORMANCE_STORAGE_KEY = "revision-bachi-quiz-performance";
const quizPerformance = loadQuizPerformance();
const diagramModes = new Map();
const completedSheets = new Set(loadArray("revision-bachi-completed"));
const savedLanguage = localStorage.getItem("revision-bachi-language");
let language = savedLanguage === "es" ? "es" : "fr";
let activeFilter = "all";
let activeGrammarFilter = "all";
let coefficientData = null;
let contentLoadErrorKey = "";

function loadArray(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data.filter((item) => typeof item === "string") : [];
  } catch (error) {
    console.warn(`Could not read saved setting "${key}".`, error);
    return [];
  }
}

function loadQuizPerformance() {
  try {
    const data = JSON.parse(localStorage.getItem(QUIZ_PERFORMANCE_STORAGE_KEY) || "{}");
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      console.warn("Saved quiz performance data had an invalid format.");
      return new Map();
    }

    return new Map(Object.entries(data)
      .filter(([, stats]) => stats && Number.isFinite(stats.mistakes) && Number.isFinite(stats.correctAnswers))
      .map(([key, stats]) => [key, {
        mistakes: Math.max(0, Math.min(4, Math.floor(stats.mistakes))),
        correctAnswers: Math.max(0, Math.min(10, Math.floor(stats.correctAnswers)))
      }]));
  } catch (error) {
    console.warn("Could not read saved quiz performance data.", error);
    return new Map();
  }
}

function saveQuizPerformance() {
  const data = {};
  quizPerformance.forEach((stats, key) => { data[key] = stats; });
  try {
    localStorage.setItem(QUIZ_PERFORMANCE_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Could not save quiz performance data.", error);
  }
}

function recordQuizAnswer(quizId, questionIndex, isCorrect) {
  const key = `${quizId}:${questionIndex}`;
  const previous = quizPerformance.get(key) || { mistakes: 0, correctAnswers: 0 };
  quizPerformance.set(key, {
    mistakes: isCorrect ? Math.max(0, previous.mistakes - 1) : Math.min(4, previous.mistakes + 1),
    correctAnswers: isCorrect ? Math.min(10, previous.correctAnswers + 1) : 0
  });
  saveQuizPerformance();
}

function getQuizQuestionWeight(quizId, questionIndex) {
  const stats = quizPerformance.get(`${quizId}:${questionIndex}`) || { mistakes: 0, correctAnswers: 0 };
  return Math.max(0.25, (1 + stats.mistakes * 2) / (1 + stats.correctAnswers * 0.35));
}

function chooseQuizQuestion(quiz, previousQuestionIndex = -1, masteredQuestionIndices = []) {
  const mastered = new Set(masteredQuestionIndices);
  const candidates = quiz.questions
    .map((question, index) => index)
    .filter((index) => index !== previousQuestionIndex && !mastered.has(index));
  if (!candidates.length) throw new Error(`Quiz "${quiz.id}" has no eligible questions.`);

  const weightedCandidates = candidates.map((index) => ({ index, weight: getQuizQuestionWeight(quiz.id, index) }));
  const totalWeight = weightedCandidates.reduce((total, item) => total + item.weight, 0);
  let threshold = Math.random() * totalWeight;
  for (const item of weightedCandidates) {
    threshold -= item.weight;
    if (threshold < 0) return item.index;
  }
  return weightedCandidates[weightedCandidates.length - 1].index;
}

// A quiz with fewer questions than a full session asks each of them once.
function quizSessionLength(quiz) {
  return Math.min(QUIZ_QUESTIONS_PER_SESSION, quiz.questions.length);
}

function createQuizSession(quiz) {
  return {
    started: true,
    index: 0,
    score: 0,
    answered: false,
    complete: false,
    currentQuestionIndex: chooseQuizQuestion(quiz),
    masteredQuestionIndices: []
  };
}

function text(value) {
  return value[language];
}

function t(key) {
  return key.split(".").reduce((value, part) => value && value[part], translations[language]);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem("revision-bachi-language", language);
  document.documentElement.lang = language;
  document.querySelector("#language-label").textContent = language.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) element.placeholder = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (translations[language][key]) element.setAttribute("aria-label", translations[language][key]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (translations[language][key]) element.alt = translations[language][key];
  });
  document.querySelectorAll("[data-lang-href]").forEach((element) => {
    element.href = element.dataset.langHref.replace("{lang}", language);
  });
  document.querySelector("#language-switch").setAttribute("aria-label", language === "fr" ? "Cambiar idioma a español" : "Changer la langue en français");
  document.querySelector("#menu-toggle").setAttribute("aria-label", t("menuOpen"));
  renderAll();
  if (contentLoadErrorKey) {
    document.querySelector("#content-load-error").textContent = t(contentLoadErrorKey);
  }
}

// Each section renders on its own, so a problem in one (for instance a
// malformed content entry) cannot stop the others from switching language.
function renderAll() {
  [renderSheets, renderGrammarCards, renderPracticeCards, renderQuizzes, renderProgress, renderCoefficients, renderRoute].forEach((render) => {
    try {
      render();
    } catch (error) {
      console.error(`Revision Bachi: ${render.name} failed.`, error);
    }
  });
}

function getSearchText(sheet) {
  return [
    sheet.title.fr, sheet.title.es, sheet.subtitle.fr, sheet.subtitle.es,
    sheet.lead.fr, sheet.lead.es, ...sheet.tags.fr, ...sheet.tags.es,
    ...sheet.facts.fr, ...sheet.facts.es,
    ...(sheet.extraFacts ? [...sheet.extraFacts.fr, ...sheet.extraFacts.es] : [])
  ].join(" ").toLocaleLowerCase();
}

function renderSheets() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = sheets.filter((sheet) => {
    return (activeFilter === "subjects" || sheet.subject === activeFilter) &&
      (!query || getSearchText(sheet).includes(query));
  });

  grid.innerHTML = filtered.map((sheet, index) => {
    const isComplete = completedSheets.has(sheet.id);
    const sheetNumber = String(sheets.indexOf(sheet) + 1).padStart(2, "0");
    const tags = text(sheet.tags).map((tag) => `<span class="card-tag">${escapeHtml(tag)}</span>`).join("");
    return `<article class="sheet-card${isComplete ? " is-complete" : ""}" data-subject="${sheet.subject}" style="--reveal-delay:${Math.min(index * 45, 315)}ms">
      <div class="card-top"><span class="subject-label">${escapeHtml(t(`subject.${sheet.subject}`))}</span><span class="card-number">${sheetNumber} / ${sheets.length}</span></div>
      <h3>${escapeHtml(text(sheet.title))}</h3>
      <p class="card-subtitle">${escapeHtml(text(sheet.subtitle))}</p>
      <button class="card-complete${isComplete ? " is-complete" : ""}" data-complete="${sheet.id}" type="button" aria-label="${isComplete ? t("completed") : t("complete")}">
        <span class="checkmark">${isComplete ? "✓" : ""}</span>${isComplete ? t("completed") : t("complete")}
      </button>
      <div class="card-footer"><div class="card-tags">${tags}</div><span class="open-sheet" aria-hidden="true">↗</span></div>
      <button class="sheet-card-open" data-open="${sheet.id}" type="button" aria-label="${t("open")}: ${escapeHtml(text(sheet.title))}"></button>
    </article>`;
  }).join("");
  const filterCounts = {
    all: sheets.length,
    history: sheets.filter((sheet) => sheet.subject === "history").length,
    geography: sheets.filter((sheet) => sheet.subject === "geography").length,
    literature: sheets.filter((sheet) => sheet.subject === "literature").length
  };
  document.querySelectorAll(".filter-chip").forEach((button) => {
    const count = filterCounts[button.dataset.filter];
    const countLabel = button.querySelector("span");
    if (countLabel && Number.isInteger(count)) countLabel.textContent = String(count);
  });
  document.querySelector("#stat-sheet-count").textContent = String(sheets.length);
  document.querySelector("#no-results").hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
  observeScrollReveals(grid);
}

function renderGrammarCards() {
  const filtered = grammarSheets.filter((sheet) => activeGrammarFilter === "all" || sheet.category === activeGrammarFilter);
  grammarGrid.innerHTML = filtered.map((sheet, index) => {
    const details = text(sheet.content);
    return `<article class="grammar-card grammar-card-${sheet.category}" style="--reveal-delay:${Math.min(index * 45, 315)}ms">
      <div class="grammar-card-top"><span class="grammar-icon" aria-hidden="true">${sheet.icon}</span><span class="grammar-category">${t(sheet.category === "vocabulary" ? "gramCategoryVocab" : "gramCategoryTense")}</span></div>
      <h3>${escapeHtml(details.title)}</h3>
      <p>${escapeHtml(details.short)}</p>
      <span class="grammar-card-cta" aria-hidden="true">${t("gramOpen")} <span>↗</span></span>
      <button class="grammar-card-open" data-grammar="${sheet.id}" type="button" aria-label="${t("gramOpen")}: ${escapeHtml(details.title)}"></button>
    </article>`;
  }).join("");
  observeScrollReveals(grammarGrid);
}

function renderPracticeCards() {
  practiceGrid.innerHTML = practiceTasks.map((task, index) => {
    const details = task.details[language];
    return `<article class="practice-card practice-card-${task.category}" style="--reveal-delay:${Math.min(index * 55, 220)}ms">
      <span class="practice-card-label">${escapeHtml(details.label)}</span>
      <h3>${escapeHtml(details.title)}</h3>
      <p>${escapeHtml(task.summary[language])}</p>
      <span class="practice-card-cta">${t("practiceOpen")} <span aria-hidden="true">↗</span></span>
      <button class="practice-card-open" data-training="${task.id}" type="button" aria-label="${t("practiceOpen")}: ${escapeHtml(details.title)}"></button>
    </article>`;
  }).join("");
  observeScrollReveals(practiceGrid);
}

function renderQuizzes() {
  quizGrid.innerHTML = quizzes.map((quiz, index) => {
    const state = quizStates.get(quiz.id) || { started: false, index: 0, score: 0, answered: false, complete: false };
    const sessionLength = quizSessionLength(quiz);
    const description = quiz.description[language];
    const header = `<div class="quiz-card-heading"><span class="quiz-index">${String(index + 1).padStart(2, "0")}</span><div><h3>${escapeHtml(quiz.title[language])}</h3>${description ? `<p>${escapeHtml(description)}</p>` : ""}</div></div>`;

    if (!state.started) {
      return `<article class="quiz-card" data-quiz-id="${quiz.id}" style="--reveal-delay:${index * 65}ms">
        ${header}
        <div class="quiz-card-footer"><span>${sessionLength} ${language === "fr" ? "question" : "pregunta"}${sessionLength > 1 ? "s" : ""}</span><button class="quiz-action" type="button" data-quiz-start="${quiz.id}">${t("quizStart")} <span aria-hidden="true">↗</span></button></div>
      </article>`;
    }

    if (state.complete) {
      return `<article class="quiz-card quiz-card-result" data-quiz-id="${quiz.id}" style="--reveal-delay:${index * 65}ms" aria-live="polite">
        ${header}
        <div class="quiz-result"><span class="quiz-result-label">${t("quizResult")}</span><strong>${state.score}<span> / ${sessionLength}</span></strong><p>${t("quizScore")}</p></div>
        <button class="quiz-action" type="button" data-quiz-retry="${quiz.id}">${t("quizRetry")} <span aria-hidden="true">↻</span></button>
      </article>`;
    }

    const question = quiz.questions[state.currentQuestionIndex];
    return `<article class="quiz-card quiz-card-active" data-quiz-id="${quiz.id}" style="--reveal-delay:${index * 65}ms" aria-live="polite">
      ${header}
      <div class="quiz-progress-copy"><span>${t("quizQuestion")} ${state.index + 1} / ${sessionLength}</span><span>${state.score} ${language === "fr" ? "point(s)" : "punto(s)"}</span></div>
      <div class="quiz-progress-track"><span style="width:${((state.index + 1) / sessionLength) * 100}%"></span></div>
      <p class="quiz-prompt">${escapeHtml(question.prompt[language])}</p>
      <div class="quiz-choices">${question.choices.map((choice, choiceIndex) => {
        const isCorrect = state.answered && choiceIndex === question.answer;
        const isIncorrect = state.answered && state.selectedChoice === choiceIndex && !isCorrect;
        const stateClass = isCorrect ? " is-correct" : isIncorrect ? " is-incorrect" : "";
        return `<button class="quiz-choice${stateClass}" type="button" data-quiz-choice="${choiceIndex}" aria-pressed="${state.selectedChoice === choiceIndex}" ${state.answered ? "disabled" : ""}><span class="quiz-choice-letter">${String.fromCharCode(65 + choiceIndex)}</span><span>${escapeHtml(choice[language])}</span></button>`;
      }).join("")}</div>
      ${state.answered ? `<p class="quiz-feedback ${state.selectedChoice === question.answer ? "is-correct" : "is-incorrect"}" role="status"><strong>${state.selectedChoice === question.answer ? t("quizCorrect") : t("quizIncorrect")}</strong>${question.explanation[language] ? ` <span>${t("quizExplanation")} : ${escapeHtml(question.explanation[language])}</span>` : ""}</p>
      <button class="quiz-action quiz-next" type="button" data-quiz-next="${quiz.id}">${state.index === sessionLength - 1 ? t("quizFinish") : t("quizNext")} <span aria-hidden="true">→</span></button>` : ""}
    </article>`;
  }).join("");
  observeScrollReveals(quizGrid);
}

function observeScrollReveals(scope = document) {
  if (!revealObserver) return;
  scope.querySelectorAll(".quick-stats, .sheets-section, .gram-section, .works-section, .quiz-section, .method-section, .exam-section, .gallery-section, .about-section, .sheet-card, .grammar-card, .work-card, .quiz-card, .exam-card, .practice-card, .archive-card").forEach((element, index) => {
    if (element.classList.contains("scroll-reveal")) return;
    element.classList.add("scroll-reveal");
    if (element.matches(".exam-card")) element.style.setProperty("--reveal-delay", `${index * 70}ms`);
    revealObserver.observe(element);
  });
}

function renderProgress() {
  const done = completedSheets.size;
  const total = sheets.length;
  document.querySelector("#progress-fill").style.width = `${(done / total) * 100}%`;
  document.querySelector("#progress-count").textContent = `${done} / ${total}`;
  const copy = done === 0 ? t("progressStart") : done === total ? t("progressDone") : `${done} / ${total} ${t("progressPartial")}`;
  document.querySelector("#progress-text").textContent = copy;
}

const coefficientPalette = ["#2456a6", "#438bd1", "#de4656", "#e88919", "#f0bf37", "#66a64b", "#22a59a", "#7d5da8", "#db76a2", "#68b9cf", "#4db9ad", "#a99bc7", "#9299a3"];

function renderCoefficients() {
  const host = document.querySelector("#coefficient-content");
  const sessionLabel = document.querySelector("#coefficient-session");
  if (!host || !sessionLabel || !coefficientData) return;

  const total = coefficientData.items.reduce((sum, item) => sum + item.value, 0);
  const bachibacItems = coefficientData.items.filter((item) => item.bachibacSpecific);
  const bachibacTotal = bachibacItems.reduce((sum, item) => sum + item.value, 0);
  const bachibacShare = (bachibacTotal / total * 100).toLocaleString(language === "fr" ? "fr-FR" : "es-ES", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  });
  const groups = [
    { id: "terminal", label: t("coefficientGroupTerminal") },
    { id: "continuous", label: t("coefficientGroupContinuous") },
    { id: "anticipated", label: t("coefficientGroupAnticipated") }
  ];
  const maxValue = Math.max(...coefficientData.items.map((item) => item.value));
  let position = 0;
  const donutStops = coefficientData.items.map((item, index) => {
    const start = position;
    position += item.value / total * 100;
    return `${coefficientPalette[index % coefficientPalette.length]} ${start}% ${position}%`;
  });

  sessionLabel.textContent = `${language === "fr" ? "Session" : "Convocatoria"} ${coefficientData.session}`;
  host.innerHTML = `
    <div class="coefficient-overview">
      <div class="coefficient-donut" role="img" aria-label="${escapeHtml(String(total))} ${escapeHtml(t("coefficientTotalLabel"))}" style="--coefficient-donut:conic-gradient(${donutStops.join(",")})">
        <div class="coefficient-donut-center"><strong>${total}</strong><span>${escapeHtml(t("coefficientTotalLabel"))}</span></div>
      </div>
      <div class="coefficient-highlights">
        <article class="coefficient-highlight">
          <span>${escapeHtml(t("coefficientBachibacLabel"))}</span>
          <strong>${bachibacTotal}</strong>
          <small>${bachibacItems.length} ${escapeHtml(t("coefficientBachibacCaption"))}</small>
        </article>
        <article class="coefficient-highlight coefficient-highlight-share">
          <span>${escapeHtml(t("coefficientShareLabel"))}</span>
          <strong>${escapeHtml(bachibacShare)}%</strong>
          <small>${escapeHtml(t("coefficientBachibacLabel"))}</small>
        </article>
      </div>
    </div>
    <div class="coefficient-groups">${groups.map((group) => {
      const items = coefficientData.items.filter((item) => item.group === group.id);
      const groupTotal = items.reduce((sum, item) => sum + item.value, 0);
      return `<section class="coefficient-group coefficient-group-${group.id}" aria-label="${escapeHtml(group.label)}">
        <div class="coefficient-group-heading"><h4>${escapeHtml(group.label)}</h4><strong>${groupTotal}</strong></div>
        <ul>${items.map((item) => {
          const itemIndex = coefficientData.items.indexOf(item);
          const color = coefficientPalette[itemIndex % coefficientPalette.length];
          return `<li class="coefficient-item${item.bachibacSpecific ? " is-bachibac" : ""}">
            <div class="coefficient-item-copy"><span>${escapeHtml(item.title[language])}${item.bachibacSpecific ? `<i aria-label="${escapeHtml(t("coefficientBachibacCaption"))}">✦</i>` : ""}</span>
              <span class="coefficient-meter" aria-hidden="true"><span style="width:${item.value / maxValue * 100}%;--item-color:${color}"></span></span>
            </div>
            <strong>${item.value}</strong>
          </li>`;
        }).join("")}</ul>
      </section>`;
    }).join("")}</div>`;
}

function requireLocalizedText(value, label) {
  if (!value || typeof value !== "object" || typeof value.fr !== "string" || typeof value.es !== "string" ||
      !value.fr.trim() || !value.es.trim()) {
    throw new Error(`Missing French or Spanish text for ${label}.`);
  }
  return { fr: value.fr.trim(), es: value.es.trim() };
}

function requireLocalizedList(value, label, allowEmpty) {
  if (!value || typeof value !== "object" || !Array.isArray(value.fr) || !Array.isArray(value.es) ||
      (!allowEmpty && (!value.fr.length || !value.es.length)) ||
      !value.fr.every((item) => typeof item === "string" && item.trim()) ||
      !value.es.every((item) => typeof item === "string" && item.trim())) {
    throw new Error(`Missing or invalid French or Spanish list for ${label}.`);
  }
  return { fr: value.fr.map((item) => item.trim()), es: value.es.map((item) => item.trim()) };
}

function normalizeDates(value, label) {
  if (!Array.isArray(value)) throw new Error(`Invalid dates for ${label}.`);
  return value.map((item, index) => {
    if (!item || typeof item !== "object" || typeof item.date !== "string" || !item.date.trim()) {
      throw new Error(`Missing date ${index + 1} for ${label}.`);
    }
    return {
      date: item.date.trim(),
      fr: requireLocalizedText({ fr: item.fr, es: item.es }, `${label} date ${index + 1}`).fr,
      es: item.es.trim()
    };
  });
}

function validateEditableContent(data) {
  if (!data || typeof data !== "object" || !Array.isArray(data.coefficients) ||
      !Array.isArray(data.addedSheets) || !Array.isArray(data.sheetAdditions) ||
      typeof data.session !== "string" || !data.session.trim()) {
    throw new Error("The editable content file does not match the expected structure.");
  }

  const validGroups = new Set(["terminal", "continuous", "anticipated"]);
  const items = data.coefficients.map((item, index) => {
    if (!item || !validGroups.has(item.group) || !Number.isSafeInteger(item.value) || item.value <= 0 ||
        typeof item.bachibacSpecific !== "boolean") {
      throw new Error(`Invalid coefficient entry ${index + 1}.`);
    }
    return {
      group: item.group,
      title: requireLocalizedText(item.title, `coefficient ${index + 1}`),
      value: item.value,
      bachibacSpecific: item.bachibacSpecific
    };
  });
  if (!items.length || [...validGroups].some((group) => !items.some((item) => item.group === group))) {
    throw new Error("The coefficient list must contain all three exam groups.");
  }

  const knownIds = new Set(sheets.map((sheet) => sheet.id));
  const addedSheets = data.addedSheets.map((item, index) => {
    const label = `added sheet ${index + 1}`;
    if (!item || typeof item !== "object" || typeof item.id !== "string" ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id) ||
        knownIds.has(item.id) ||
        !["history", "geography", "literature"].includes(item.subject)) {
      throw new Error(`Invalid or duplicate ID or subject for ${label}.`);
    }
    knownIds.add(item.id);
    return {
      id: item.id,
      subject: item.subject,
      title: requireLocalizedText(item.title, `${label} title`),
      subtitle: requireLocalizedText(item.subtitle, `${label} subtitle`),
      tags: requireLocalizedList(item.tags, `${label} tags`, true),
      lead: requireLocalizedText(item.lead, `${label} introduction`),
      facts: requireLocalizedList(item.facts, `${label} facts`, false),
      dates: normalizeDates(item.dates || [], label),
      takeaway: requireLocalizedText(item.takeaway, `${label} summary`),
      question: requireLocalizedText(item.question, `${label} flashcard question`),
      answer: requireLocalizedText(item.answer, `${label} flashcard answer`)
    };
  });

  const sheetAdditions = data.sheetAdditions.map((item, index) => {
    const label = `sheet addition ${index + 1}`;
    if (!item || typeof item !== "object" || typeof item.sheetId !== "string" || !knownIds.has(item.sheetId)) {
      throw new Error(`Unknown sheet ID for ${label}.`);
    }
    const extraFacts = item.extraFacts || { fr: [], es: [] };
    return {
      sheetId: item.sheetId,
      extraFacts: requireLocalizedList(extraFacts, `${label} ideas`, true),
      dates: normalizeDates(item.dates || [], label)
    };
  });

  return { session: data.session.trim(), items, addedSheets, sheetAdditions };
}

// Content added in content/*.json arrives in several shapes: the shape of the
// built-in data above, a nested bilingual shape ({ title: { fr, es } } inside
// "content", quiz answers as { options: [{ text, correct }] }) and the flat,
// one-language shape written by the admin form. The normalize*Entry functions
// turn an entry into exactly the shape the render functions read, or return
// null when it cannot be shown, so one incomplete entry never breaks the page.
const CONTENT_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isContentId(id) {
  return typeof id === "string" && CONTENT_ID_PATTERN.test(id);
}

// A plain string (admin form) is shown in both languages: better than a blank
// title on the other language's page.
function localized(value) {
  if (typeof value === "string") return { fr: value.trim(), es: value.trim() };
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const fr = typeof value.fr === "string" ? value.fr.trim() : "";
    const es = typeof value.es === "string" ? value.es.trim() : "";
    return { fr: fr || es, es: es || fr };
  }
  return { fr: "", es: "" };
}

function stringList(value) {
  return (Array.isArray(value) ? value : [])
    .filter((item) => typeof item === "string" && item.trim())
    .map((item) => item.trim());
}

function localizedList(value) {
  if (Array.isArray(value)) {
    const list = stringList(value);
    return { fr: list, es: [...list] };
  }
  if (value && typeof value === "object") {
    const fr = stringList(value.fr);
    const es = stringList(value.es);
    return { fr: fr.length ? fr : es, es: es.length ? es : fr };
  }
  return { fr: [], es: [] };
}

function objectList(value, keys) {
  return (Array.isArray(value) ? value : [])
    .filter((item) => item && typeof item === "object")
    .map((item) => Object.fromEntries(keys.map((key) => [key, typeof item[key] === "string" ? item[key] : ""])));
}

function normalizeSheetEntry(raw) {
  if (!raw || !isContentId(raw.id) || !["history", "geography", "literature"].includes(raw.subject)) return null;
  const title = localized(raw.title);
  if (!title.fr) return null;
  const sheet = {
    id: raw.id,
    subject: raw.subject,
    number: typeof raw.number === "string" ? raw.number : "",
    title,
    subtitle: localized(raw.subtitle),
    tags: localizedList(raw.tags),
    lead: localized(raw.lead),
    facts: localizedList(raw.facts),
    dates: (Array.isArray(raw.dates) ? raw.dates : [])
      .filter((item) => item && typeof item.date === "string" && item.date.trim())
      .map((item) => ({ date: item.date.trim(), ...localized({ fr: item.fr, es: item.es }) }))
      .filter((item) => item.fr),
    takeaway: localized(raw.takeaway),
    question: localized(raw.question),
    answer: localized(raw.answer)
  };
  if (raw.extraFacts) sheet.extraFacts = localizedList(raw.extraFacts);
  return sheet;
}

function normalizeGrammarDetails(raw, lang) {
  // Built-in shape: content.fr and content.es each hold one language.
  // Otherwise the fields are bilingual, inside "content" or at the top level.
  const perLanguage = raw.content && raw.content.fr && typeof raw.content.fr === "object";
  const source = perLanguage ? raw.content[lang] || raw.content.fr : raw.content || raw;
  const pick = (value) => localized(value)[lang];
  const details = { title: pick(source.title), short: pick(source.short), intro: pick(source.intro) };
  if (!details.title) return null;

  if (raw.category === "vocabulary") {
    details.groups = (Array.isArray(source.groups) ? source.groups : []).map((group) => ({
      title: pick(group && group.title),
      items: (group && Array.isArray(group.items) ? group.items : []).map((item) => {
        const fields = Array.isArray(item) ? item
          : item && typeof item === "object"
            ? [item.term, pick(item.meaning), item.example, Array.isArray(item.alternatives) ? item.alternatives.join(", ") : item.alternatives]
            : [];
        return [0, 1, 2, 3].map((index) => typeof fields[index] === "string" ? fields[index] : "");
      }).filter((item) => item[0])
    })).filter((group) => group.items.length);
    return details;
  }

  // A verb-tense sheet needs its uses and conjugation table, in the built-in shape.
  const table = source.table;
  if (!Array.isArray(source.uses) || !table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return null;
  return {
    ...source,
    ...details,
    example: pick(source.example),
    formTitle: pick(source.formTitle),
    extra: pick(source.extra),
    irregularTitle: pick(source.irregularTitle),
    irregular: stringList(source.irregular)
  };
}

function normalizeGrammarEntry(raw) {
  if (!raw || !isContentId(raw.id) || !["vocabulary", "tense"].includes(raw.category)) return null;
  const content = {};
  for (const lang of ["fr", "es"]) {
    content[lang] = normalizeGrammarDetails(raw, lang);
    if (!content[lang]) return null;
  }
  const icon = typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "📚";
  return { id: raw.id, category: raw.category, icon, content };
}

function normalizeWorkEntry(raw) {
  if (!raw || !isContentId(raw.id)) return null;
  const details = {};
  for (const lang of ["fr", "es"]) {
    const source = raw.details && typeof raw.details === "object"
      ? raw.details[lang] || raw.details.fr || raw.details.es || {}
      : raw;
    const pick = (value, fallback) => localized(value)[lang] || localized(fallback)[lang];
    const title = pick(source.title, raw.title);
    if (!title) return null;
    details[lang] = {
      title,
      author: pick(source.author, raw.author),
      category: pick(source.category),
      summary: pick(source.summary, raw.summary),
      authorBio: pick(source.authorBio),
      charactersTitle: pick(source.charactersTitle) || (lang === "fr" ? "Personnages" : "Personajes"),
      characters: stringList(source.characters),
      themes: stringList(source.themes),
      keyIdeas: stringList(source.keyIdeas),
      readingPath: objectList(source.readingPath, ["title", "summary"]),
      passages: objectList(source.passages, ["title", "cue"])
    };
  }
  return { id: raw.id, details };
}

function normalizeQuizQuestion(raw) {
  if (!raw || typeof raw !== "object") return null;
  const prompt = localized(raw.prompt !== undefined ? raw.prompt : raw.question);
  let choices;
  let answer;
  if (Array.isArray(raw.choices)) {
    choices = raw.choices.map(localized);
    answer = raw.answer;
  } else if (Array.isArray(raw.options)) {
    choices = raw.options.map((option) => localized(option && typeof option === "object" ? option.text : option));
    const correct = raw.options.flatMap((option, index) => (option && option.correct === true ? [index] : []));
    answer = correct.length === 1 ? correct[0] : -1;
  } else {
    return null;
  }
  if (!prompt.fr || choices.length < 2 || choices.some((choice) => !choice.fr) ||
      !Number.isInteger(answer) || answer < 0 || answer >= choices.length) {
    return null;
  }
  return { prompt, choices, answer, explanation: localized(raw.explanation) };
}

function normalizeQuizEntry(raw) {
  if (!raw || !isContentId(raw.id)) return null;
  const title = localized(raw.title);
  if (!title.fr) return null;
  const rawQuestions = Array.isArray(raw.questions) ? raw.questions : [];
  const questions = rawQuestions.map(normalizeQuizQuestion).filter(Boolean);
  if (questions.length < rawQuestions.length) {
    console.warn(`Revision Bachi: ${rawQuestions.length - questions.length} question(s) of quiz "${raw.id}" are incomplete (a prompt, at least two answers and exactly one correct answer are needed) and are not shown.`);
  }
  if (!questions.length) return null;
  return { id: raw.id, title, description: localized(raw.description), questions };
}

const EDITABLE_CONTENT_FILES = [
  { file: "sheets.json", key: "sheets", target: sheets, normalize: normalizeSheetEntry },
  { file: "grammar.json", key: "sheets", target: grammarSheets, normalize: normalizeGrammarEntry },
  { file: "works.json", key: "works", target: literaryWorks, normalize: normalizeWorkEntry },
  { file: "quizzes.json", key: "quizzes", target: quizzes, normalize: normalizeQuizEntry }
];

function addContentEntries({ file, key, target, normalize }, data) {
  if (!data || !Array.isArray(data[key])) throw new Error(`content/${file} has no "${key}" list.`);
  const knownIds = new Set(target.map((entry) => entry.id));
  data[key].forEach((raw, index) => {
    const entry = normalize(raw);
    if (!entry) {
      console.warn(`Revision Bachi: entry ${index + 1} of content/${file} is incomplete and is not shown.`, raw);
      return;
    }
    if (knownIds.has(entry.id)) {
      console.warn(`Revision Bachi: "${entry.id}" in content/${file} already exists on the site; the built-in version is kept.`);
      return;
    }
    knownIds.add(entry.id);
    target.push(entry);
  });
}

function applySiteContent(data) {
  const content = validateEditableContent(data);
  const allSheets = [...sheets, ...content.addedSheets];
  content.sheetAdditions.forEach((addition) => {
    const sheet = allSheets.find((item) => item.id === addition.sheetId);
    const existingFacts = sheet.extraFacts || { fr: [], es: [] };
    sheet.extraFacts = {
      fr: [...existingFacts.fr, ...addition.extraFacts.fr],
      es: [...existingFacts.es, ...addition.extraFacts.es]
    };
    sheet.dates.push(...addition.dates);
  });
  sheets.push(...content.addedSheets);
  coefficientData = { session: content.session, items: content.items };
}

async function fetchContentFile(file) {
  const response = await fetch(`./content/${file}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`content/${file}: request failed with status ${response.status}.`);
  return response.json();
}

async function loadEditableContent() {
  const status = document.querySelector("#content-load-error");
  if (window.location.protocol === "file:") {
    contentLoadErrorKey = "contentLoadError";
    status.hidden = false;
    status.textContent = t(contentLoadErrorKey);
    return;
  }

  const sources = [
    { file: "site-content.json", apply: applySiteContent },
    ...EDITABLE_CONTENT_FILES.map((source) => ({ file: source.file, apply: (data) => addContentEntries(source, data) }))
  ];
  // Download in parallel, then apply in a fixed order: site-content.json can add
  // sheets, and sheets.json must see them to skip duplicates. Each file is applied
  // on its own, so one broken file does not hide the others.
  const downloads = await Promise.allSettled(sources.map((source) => fetchContentFile(source.file)));
  let failed = false;
  sources.forEach((source, index) => {
    try {
      if (downloads[index].status === "rejected") throw downloads[index].reason;
      if (downloads[index].value !== null) source.apply(downloads[index].value);
    } catch (error) {
      failed = true;
      console.error(`Could not load editable Revision Bachi content from content/${source.file}.`, error);
    }
  });

  contentLoadErrorKey = failed ? "contentInvalidError" : "";
  status.hidden = !failed;
  status.textContent = failed ? t(contentLoadErrorKey) : "";
  renderAll();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function getSheetFlashcards(sheet) {
  return [
    ...(text(sheet.question) ? [{ question: text(sheet.question), answer: text(sheet.answer) }] : []),
    ...sheet.dates.map((item) => ({
      question: t("flashcardDatePrompt").replace("{date}", item.date),
      answer: item[language]
    }))
  ];
}

function renderFlashcard(sheet) {
  if (activeFlashcardSheetId !== sheet.id) {
    activeFlashcardSheetId = sheet.id;
    activeFlashcardIndex = 0;
    flashcardRevealed = false;
  }
  const host = document.querySelector("#detail-flashcard-host");
  if (!host) return;
  const cards = getSheetFlashcards(sheet);
  const current = cards[activeFlashcardIndex];
  if (!current) {
    host.innerHTML = "";
    return;
  }
  host.innerHTML = `<div class="detail-flashcard${flashcardRevealed ? "" : " is-hidden"}" id="detail-flashcard">
      <span class="detail-label">${t("flashcardCounter")} ${activeFlashcardIndex + 1} / ${cards.length}</span>
      <p>${escapeHtml(current.question)}</p>
      <p class="detail-flash-answer" aria-hidden="${!flashcardRevealed}">${escapeHtml(current.answer)}</p>
    </div>
    <div class="flashcard-navigation">
      <button class="detail-flash-toggle flashcard-nav-button" type="button" data-flashcard-action="previous" ${activeFlashcardIndex === 0 ? "disabled" : ""}>← ${t("flashcardPrevious")}</button>
      <button class="detail-flash-toggle flashcard-reveal-button" type="button" data-flashcard-action="reveal">${flashcardRevealed ? t("hideAnswer") : t("revealAnswer")}</button>
      <button class="detail-flash-toggle flashcard-nav-button" type="button" data-flashcard-action="next" ${activeFlashcardIndex === cards.length - 1 ? "disabled" : ""}>${t("flashcardNext")} →</button>
    </div>`;
}

function renderDiagramAnswer(value, mode) {
  const isCorrected = mode === "corrected";
  return `<span class="diagram-answer" aria-hidden="${!isCorrected}">${escapeHtml(text(value))}</span><span class="diagram-placeholder" aria-hidden="${isCorrected}">${t("diagramBlankLine")}</span>`;
}

function renderDiagramGraphic(diagram, mode) {
  if (diagram.type === "flow") {
    return `<div class="diagram-flow-board">
      <div class="diagram-flow-center"><span aria-hidden="true">≋</span><strong>${escapeHtml(text(diagram.hub))}</strong></div>
      <div class="diagram-flow-nodes">${diagram.nodes.map((node, index) => `
        <article class="diagram-flow-node diagram-flow-node-${index + 1}">
          <span class="diagram-node-number">${String(index + 1).padStart(2, "0")}</span>
          <h4>${escapeHtml(text(node.label))}</h4>
          <p>${renderDiagramAnswer(node.answer, mode)}</p>
        </article>`).join("")}</div>
    </div>`;
  }

  if (diagram.type === "zones") {
    return `<div class="diagram-zones-board">
      <div class="diagram-baseline"><span>${t("diagramBaseline")}</span><i></i></div>
      <div class="diagram-ruler" aria-label="${t("diagramNauticalMiles")}">
        <span>0</span><span>12</span><span>24</span><span>200+</span><small>${t("diagramNauticalMiles")}</small>
      </div>
      <div class="diagram-zone-grid">${diagram.zones.map((zone, index) => `
        <article class="diagram-zone-card diagram-zone-card-${index + 1}">
          <span class="diagram-zone-range">${escapeHtml(text(zone.range))}</span>
          <h4>${renderDiagramAnswer(zone.label, mode)}</h4>
          <p>${renderDiagramAnswer(zone.answer, mode)}</p>
        </article>`).join("")}</div>
      ${diagram.note ? `<p class="diagram-scale-note">${escapeHtml(text(diagram.note))}</p>` : ""}
    </div>`;
  }

  if (diagram.type === "routes") {
    return `<div class="diagram-routes-board">
      <div class="diagram-route-list">${diagram.routes.map((route, routeIndex) => `
        <article class="diagram-route-card">
          <h4><span class="diagram-node-number">${String(routeIndex + 1).padStart(2, "0")}</span>${escapeHtml(text(route.label))}</h4>
          <ol class="diagram-route-stops">${route.nodes.map((node, nodeIndex) => `
            <li><span class="diagram-route-stop-number">${nodeIndex + 1}</span><span class="diagram-route-stop-label">${renderDiagramAnswer(node, mode)}</span></li>
          `).join("")}</ol>
        </article>`).join("")}</div>
      <p class="diagram-route-issue"><strong>${escapeHtml(text(diagram.issueLabel))} :</strong> ${escapeHtml(text(diagram.issue))}</p>
    </div>`;
  }

  throw new Error(`Unknown study diagram type "${diagram.type}".`);
}

function renderStudyDiagram(diagram) {
  const mode = diagramModes.get(diagram.id) || "blank";
  return `<figure class="detail-diagram study-diagram" data-diagram-id="${escapeHtml(diagram.id)}" data-mode="${mode}">
    <div class="study-diagram-heading">
      <figcaption class="study-diagram-title">${escapeHtml(text(diagram.title))}</figcaption>
      <div class="diagram-mode-controls" role="group" aria-label="${t("diagramModeLabel")}">
        <button type="button" class="diagram-mode-button${mode === "blank" ? " is-active" : ""}" data-diagram-id="${escapeHtml(diagram.id)}" data-diagram-mode="blank" aria-pressed="${mode === "blank"}">${t("diagramBlank")}</button>
        <button type="button" class="diagram-mode-button${mode === "corrected" ? " is-active" : ""}" data-diagram-id="${escapeHtml(diagram.id)}" data-diagram-mode="corrected" aria-pressed="${mode === "corrected"}">${t("diagramCorrected")}</button>
      </div>
    </div>
    <p class="diagram-prompt">${escapeHtml(text(diagram.prompt))}</p>
    <div class="diagram-graphic">${renderDiagramGraphic(diagram, mode)}</div>
    <p class="diagram-help">${mode === "blank" ? t("diagramBlankHint") : t("diagramReviewHint")}</p>
  </figure>`;
}

function renderSheetDetail(sheet) {
  const isComplete = completedSheets.has(sheet.id);
  const sheetNumber = String(sheets.indexOf(sheet) + 1).padStart(2, "0");
  const facts = [...text(sheet.facts)];
  if (sheet.extraFacts) facts.splice(4, 0, ...text(sheet.extraFacts));
  detailContent.innerHTML = `
    <a class="detail-back" href="#fiches">← ${t("detailBackSheet")}</a>
    <header class="detail-hero detail-subject-${sheet.subject}">
      <div class="detail-kicker"><span>${escapeHtml(t(`subject.${sheet.subject}`))}</span><span>${sheetNumber} / ${sheets.length}</span></div>
      <h1 id="detail-title">${escapeHtml(text(sheet.title))}</h1>
      <p class="detail-subtitle">${escapeHtml(text(sheet.subtitle))}</p>
      <p class="detail-lead">${escapeHtml(text(sheet.lead))}</p>
      <button class="detail-complete${isComplete ? " is-complete" : ""}" data-detail-complete="${sheet.id}" type="button">
        ${isComplete ? "✓ " + t("detailReviewed") : t("detailReview")}
      </button>
    </header>
    <div class="detail-columns">
      <section class="detail-panel">
        <h2>${t("facts")}</h2>
        <div class="detail-facts">${facts.map((fact, index) => `
          <article class="detail-fact"><span>${String(index + 1).padStart(2, "0")}</span><p>${escapeHtml(fact)}</p></article>
        `).join("")}</div>
      </section>
      <aside class="detail-aside">
        <section class="detail-panel detail-dates">
          <h2>${t("dates")}</h2>
          <ol>${sheet.dates.map((item) => `<li><strong>${escapeHtml(item.date)}</strong><span>${escapeHtml(item[language])}</span></li>`).join("")}</ol>
        </section>
        <section class="detail-takeaway"><span class="detail-label">${t("takeaway")}</span><p>${escapeHtml(text(sheet.takeaway))}</p></section>
        <section class="detail-panel detail-recall">
          <h2>${t("flashcardDeck")}</h2>
          <div id="detail-flashcard-host"></div>
        </section>
        <div class="detail-tags">${text(sheet.tags).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      </aside>
    </div>
    ${sheet.diagrams && sheet.diagrams.length ? `<section class="detail-diagrams">
      <h2>${t("diagramsTitle")}</h2>
      <div class="detail-diagram-grid">${sheet.diagrams.map(renderStudyDiagram).join("")}</div>
    </section>` : ""}`;
  renderFlashcard(sheet);
}

function renderMethodDetail(method) {
  const details = method.details.es;
  detailContent.innerHTML = `
    <a class="detail-back" href="#epreuves">← Volver a los exámenes</a>
    <header class="detail-hero detail-method-hero">
      <div class="detail-kicker"><span>${escapeHtml(details.label)}</span><span>TERMINALE BACHIBAC</span></div>
      <h1 id="detail-title">${escapeHtml(details.title)}</h1>
      <p class="detail-lead">${escapeHtml(details.intro)}</p>
      <div class="detail-purpose"><span class="detail-label">Objetivo</span><p>${escapeHtml(details.purpose)}</p></div>
    </header>
    <section class="method-plan">
      <h2>Explicación paso a paso</h2>
      <div class="method-plan-steps">${details.steps.map((step) => `
        <article class="method-plan-step">
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.explanation)}</p>
          <div class="method-formulation"><span class="detail-label">Formulación posible</span><p>${escapeHtml(step.formulation)}</p></div>
        </article>
      `).join("")}</div>
    </section>
    <section class="method-template">
      <h2>Esquema para recordar</h2>
      <ol>${details.template.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    </section>
    <p class="detail-note"><span aria-hidden="true">✦</span>${escapeHtml(details.note)}</p>`;
}

function renderTrainingDetail(task) {
  const details = task.details[language];
  detailContent.innerHTML = `
    <a class="detail-back" href="#annales">← ${t("trainingBack")}</a>
    <header class="detail-hero detail-training-hero detail-training-${task.category}">
      <div class="detail-kicker"><span>${escapeHtml(details.label)}</span><span>${escapeHtml(t("practiceOpen"))}</span></div>
      <h1 id="detail-title">${escapeHtml(details.title)}</h1>
      <p class="detail-lead">${escapeHtml(details.prompt)}</p>
    </header>
    <div class="training-detail-grid">
      <section class="training-panel">
        <h2>${t("trainingSupport")}</h2>
        <ul>${details.support.map((item, index) => task.category === "literature" && index === 1
          ? `<li class="training-original-text"><blockquote lang="es">${escapeHtml(item)}</blockquote></li>`
          : `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section class="training-panel">
        <h2>${t("trainingQuestions")}</h2>
        <ol>${details.tasks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
      </section>
      <section class="training-panel training-correction">
        <h2>${t("trainingCorrection")}</h2>
        <ul>${details.correction.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
    </div>
    <p class="detail-note"><span aria-hidden="true">✦</span>${escapeHtml(details.note)}</p>`;
}

function renderGrammarDetail(sheet) {
  const details = text(sheet.content);
  const backLabel = t("detailBackGrammar");
  const category = t(sheet.category === "vocabulary" ? "gramCategoryVocab" : "gramCategoryTense");
  const content = sheet.category === "vocabulary"
    ? `<div class="vocabulary-groups">${details.groups.map((group) => `
        <section class="grammar-detail-section vocabulary-group">
          <h2>${escapeHtml(group.title)}</h2>
          <div class="vocabulary-entries">${group.items.map(([term, meaning, example, alternatives]) => `
            <article class="vocabulary-entry">
              <h3 lang="es">${escapeHtml(term)}</h3>
              <p>${escapeHtml(meaning)}</p>
              ${alternatives ? `<p class="vocabulary-alternatives" lang="es"><strong>${t("gramAlternatives")}:</strong> ${escapeHtml(alternatives)}</p>` : ""}
              <blockquote lang="es">${escapeHtml(example)}</blockquote>
            </article>
          `).join("")}</div>
        </section>
      `).join("")}</div>`
    : `<div class="tense-detail-layout">
        <section class="grammar-detail-section tense-uses">
          <h2>${t("gramUses")}</h2>
          <ul>${details.uses.map((use) => `<li>${escapeHtml(use)}</li>`).join("")}</ul>
          <div class="tense-example"><span class="detail-label">${t("gramExample")}</span><p lang="es">${escapeHtml(details.example)}</p></div>
        </section>
        <section class="grammar-detail-section tense-formation">
          <h2>${escapeHtml(details.formTitle)}</h2>
          <div class="grammar-table-wrap"><table class="grammar-table">
            <thead><tr>${details.table.headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("")}</tr></thead>
            <tbody>${details.table.rows.map((row) => `<tr>${row.map((cell, index) => index === 0
              ? `<th scope="row">${escapeHtml(cell)}</th>`
              : `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
          <p class="tense-extra">${escapeHtml(details.extra)}</p>
          ${details.irregular && details.irregular.length ? `<h3>${escapeHtml(details.irregularTitle)}</h3><ul class="irregular-list">${details.irregular.map((item) => `<li lang="es">${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
        </section>
      </div>`;
  detailContent.innerHTML = `
    <a class="detail-back" href="#grammaire">← ${backLabel}</a>
    <header class="detail-hero detail-grammar-hero">
      <div class="detail-kicker"><span>${category}</span><span>${escapeHtml(details.short)}</span></div>
      <h1 id="detail-title">${escapeHtml(details.title)}</h1>
      <p class="detail-lead">${escapeHtml(details.intro)}</p>
    </header>
    ${content}`;
}

function renderWorkDetail(work) {
  if (!work.details) {
    detailContent.innerHTML = `
      <a class="detail-back" href="#oeuvres">← ${t("workBack")}</a>
      <header class="detail-hero detail-work-hero">
        <div class="detail-kicker"><span>${t("workText")}</span><span>LECTURE</span></div>
        <h1 id="detail-title">Entre líneas</h1>
        <p class="detail-lead">${t("workNeedSource")}</p>
      </header>
      <section class="grammar-detail-section work-source-note"><p>${t("workNeedSourceDetails")}</p></section>`;
    return;
  }
  const details = work.details[language];
  detailContent.innerHTML = `
    <a class="detail-back" href="#oeuvres">← ${t("workBack")}</a>
    <header class="detail-hero detail-work-hero">
      <div class="detail-kicker"><span>${escapeHtml(details.category || t("workNovel"))}</span><span>${escapeHtml(details.author)}</span></div>
      <h1 id="detail-title" lang="es">${escapeHtml(details.title)}</h1>
      <p class="detail-lead">${escapeHtml(details.summary)}</p>
    </header>
    <div class="work-detail-layout">
      <section class="grammar-detail-section work-author-panel">
        <h2>${t("workAuthor")}</h2>
        <h3>${escapeHtml(details.author)}</h3>
        <p>${escapeHtml(details.authorBio)}</p>
        <h3>${escapeHtml(details.charactersTitle)}</h3>
        <ul>${details.characters.map((character) => `<li>${escapeHtml(character)}</li>`).join("")}</ul>
      </section>
      <section class="grammar-detail-section work-themes-panel">
        <h2>${t("workThemes")}</h2>
        <ul class="work-theme-list">${details.themes.map((theme) => `<li>${escapeHtml(theme)}</li>`).join("")}</ul>
        <h2>${t("workCitations")}</h2>
        <ul class="work-theme-list work-key-ideas">${details.keyIdeas.map((idea) => `<li>${escapeHtml(idea)}</li>`).join("")}</ul>
        <p>${t("workCitationNote")}</p>
      </section>
    </div>
    <section class="grammar-detail-section work-reading-path">
      <h2>${t("workReadingPath")}</h2>
      <div class="reading-path-grid">${details.readingPath.map((part) => `
        <article class="reading-path-card">
          <h3>${escapeHtml(part.title)}</h3>
          <p>${escapeHtml(part.summary)}</p>
        </article>`).join("")}
      </div>
    </section>
    <section class="grammar-detail-section work-passages">
      <h2>${t("workPassages")}</h2>
      <div class="passage-grid">${details.passages.map((passage) => `
        <article class="passage-card">
          <h3>${escapeHtml(passage.title)}</h3>
          <p>${escapeHtml(passage.cue)}</p>
        </article>`).join("")}
      </div>
    </section>
    ${work.sourceUrl ? `<p class="detail-source"><span>${t("workSource")}</span><a href="${escapeHtml(work.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(work.sourceTitle)}</a></p>` : ""}`;
}

function renderRoute() {
  const match = window.location.hash.match(/^#(fiche|methode|grammaire|oeuvre|entrainement)\/([a-z0-9-]+)$/);
  if (!match) {
    detailView.hidden = true;
    overviewSections.forEach((section) => { section.hidden = false; });
    document.title = "Revision Bachi — Révise avec confiance";
    return;
  }

  const [, type, id] = match;
  const collections = {
    fiche: sheets,
    methode: examMethods,
    grammaire: grammarSheets,
    oeuvre: literaryWorks,
    entrainement: practiceTasks
  };
  const item = collections[type].find((entry) => entry.id === id);
  if (!item) {
    detailView.hidden = true;
    overviewSections.forEach((section) => { section.hidden = false; });
    return;
  }

  overviewSections.forEach((section) => { section.hidden = true; });
  detailView.hidden = false;
  if (type === "fiche") renderSheetDetail(item);
  else if (type === "methode") renderMethodDetail(item);
  else if (type === "grammaire") renderGrammarDetail(item);
  else if (type === "entrainement") renderTrainingDetail(item);
  else renderWorkDetail(item);
  const pageTitle = type === "fiche" ? text(item.title)
    : type === "methode" ? item.details.es.title
    : type === "grammaire" ? text(item.content).title
    : type === "entrainement" ? item.details[language].title
    : item.details ? item.details[language].title : "Entre líneas";
  document.title = `${pageTitle} — Revision Bachi`;
  detailView.scrollIntoView({ block: "start", behavior: "smooth" });
}

function toggleComplete(id) {
  if (completedSheets.has(id)) completedSheets.delete(id);
  else completedSheets.add(id);
  localStorage.setItem("revision-bachi-completed", JSON.stringify([...completedSheets]));
  renderSheets();
  renderProgress();
  renderRoute();
}

document.querySelector("#language-switch").addEventListener("click", () => setLanguage(language === "fr" ? "es" : "fr"));
document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip === button);
      chip.setAttribute("aria-pressed", String(chip === button));
    });
    renderSheets();
  });
});
document.querySelectorAll(".grammar-filter").forEach((button) => {
  button.addEventListener("click", () => {
    activeGrammarFilter = button.dataset.grammarFilter;
    document.querySelectorAll(".grammar-filter").forEach((chip) => {
      chip.classList.toggle("is-active", chip === button);
      chip.setAttribute("aria-pressed", String(chip === button));
    });
    renderGrammarCards();
  });
});
searchInput.addEventListener("input", renderSheets);
grid.addEventListener("click", (event) => {
  const completeButton = event.target.closest("[data-complete]");
  const openButton = event.target.closest("[data-open]");
  if (completeButton) toggleComplete(completeButton.dataset.complete);
  if (openButton) window.location.hash = `fiche/${openButton.dataset.open}`;
});
document.querySelector(".exam-grid").addEventListener("click", (event) => {
  const methodButton = event.target.closest("[data-method]");
  if (methodButton) window.location.hash = `methode/${methodButton.dataset.method}`;
});
grammarGrid.addEventListener("click", (event) => {
  const grammarButton = event.target.closest("[data-grammar]");
  if (grammarButton) window.location.hash = `grammaire/${grammarButton.dataset.grammar}`;
});
document.querySelector(".works-grid").addEventListener("click", (event) => {
  const workButton = event.target.closest("[data-work]");
  if (workButton) window.location.hash = `oeuvre/${workButton.dataset.work}`;
});
practiceGrid.addEventListener("click", (event) => {
  const trainingButton = event.target.closest("[data-training]");
  if (trainingButton) window.location.hash = `entrainement/${trainingButton.dataset.training}`;
});
quizGrid.addEventListener("click", (event) => {
  const startButton = event.target.closest("[data-quiz-start]");
  const retryButton = event.target.closest("[data-quiz-retry]");
  const choiceButton = event.target.closest("[data-quiz-choice]");
  const nextButton = event.target.closest("[data-quiz-next]");
  const actionButton = startButton || retryButton || choiceButton || nextButton;
  if (!actionButton) return;

  const quizId = actionButton.closest(".quiz-card").dataset.quizId;
  const quiz = quizzes.find((item) => item.id === quizId);
  if (!quiz) return;
  let focusSelector = "";

  if (startButton || retryButton) {
    quizStates.set(quizId, createQuizSession(quiz));
    focusSelector = '[data-quiz-choice="0"]';
  } else {
    const state = quizStates.get(quizId);
    if (!state || state.complete) return;
    if (choiceButton && !state.answered) {
      state.selectedChoice = Number(choiceButton.dataset.quizChoice);
      state.answered = true;
      const currentQuestion = quiz.questions[state.currentQuestionIndex];
      const isCorrect = state.selectedChoice === currentQuestion.answer;
      recordQuizAnswer(quizId, state.currentQuestionIndex, isCorrect);
      if (isCorrect) {
        state.score += 1;
        state.masteredQuestionIndices.push(state.currentQuestionIndex);
      }
      focusSelector = "[data-quiz-next]";
    } else if (nextButton && state.answered) {
      if (state.index === quizSessionLength(quiz) - 1) state.complete = true;
      else {
        state.index += 1;
        state.currentQuestionIndex = chooseQuizQuestion(quiz, state.currentQuestionIndex, state.masteredQuestionIndices);
        state.answered = false;
        delete state.selectedChoice;
      }
      focusSelector = state.complete ? "[data-quiz-retry]" : '[data-quiz-choice="0"]';
    }
  }
  renderQuizzes();
  const focusTarget = focusSelector ? quizGrid.querySelector(`.quiz-card[data-quiz-id="${quizId}"] ${focusSelector}`) : null;
  if (focusTarget) focusTarget.focus({ preventScroll: true });
});
detailContent.addEventListener("click", (event) => {
  const diagramButton = event.target.closest("[data-diagram-mode]");
  if (diagramButton) {
    const diagramId = diagramButton.dataset.diagramId;
    const mode = diagramButton.dataset.diagramMode;
    const diagram = sheets.flatMap((sheet) => sheet.diagrams || []).find((item) => item.id === diagramId);
    if (diagram && (mode === "blank" || mode === "corrected")) {
      diagramModes.set(diagramId, mode);
      const figure = diagramButton.closest(".study-diagram");
      figure.outerHTML = renderStudyDiagram(diagram);
      const nextControl = [...detailContent.querySelectorAll("[data-diagram-mode]")]
        .find((button) => button.dataset.diagramId === diagramId && button.dataset.diagramMode === mode);
      if (nextControl) nextControl.focus({ preventScroll: true });
    }
    return;
  }
  const flashcardButton = event.target.closest("[data-flashcard-action]");
  if (flashcardButton) {
    const sheet = sheets.find((item) => item.id === activeFlashcardSheetId);
    if (sheet) {
      const action = flashcardButton.dataset.flashcardAction;
      if (action === "reveal") flashcardRevealed = !flashcardRevealed;
      if (action === "previous" && activeFlashcardIndex > 0) {
        activeFlashcardIndex -= 1;
        flashcardRevealed = false;
      }
      if (action === "next" && activeFlashcardIndex < getSheetFlashcards(sheet).length - 1) {
        activeFlashcardIndex += 1;
        flashcardRevealed = false;
      }
      renderFlashcard(sheet);
      const nextControl = detailContent.querySelector(`[data-flashcard-action="${action}"]`);
      if (nextControl) nextControl.focus({ preventScroll: true });
    }
  }
  const completeButton = event.target.closest("[data-detail-complete]");
  if (completeButton) toggleComplete(completeButton.dataset.detailComplete);
});
window.addEventListener("hashchange", renderRoute);
document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("is-open");
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? t("menuClose") : t("menuOpen"));
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("is-open");
    document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && detailView.hidden) {
    event.preventDefault();
    searchInput.focus();
  }
});

if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.01, rootMargin: "0px 0px -24px 0px" });
}

observeScrollReveals();
setLanguage(language);
void loadEditableContent();