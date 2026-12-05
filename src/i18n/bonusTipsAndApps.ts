import {BonusTipTranslation, CrazyCamperAppTranslation, LangCode} from './types';

type NonSwedishLang = Exclude<LangCode, 'sv'>;

export const BONUS_TIPS_TRANSLATIONS: Record<
  NonSwedishLang,
  Record<string, BonusTipTranslation>
> = {
  en: {
    'tip-vandrarmat': {
      title: 'Smart hiking food',
      method: 'Hiking & Camp Stove',
      description:
        'Freeze-dried pouches (stir in a spoonful of butter or margarine for extra energy), dried veggies and fruit, ramen noodles, hard cheese that keeps well in a backpack, pasta with dry sauce mix (like béarnaise), instant mash, bulgur & couscous.',
    },
    'tip-ostsmorgas-folie': {
      title: 'Grilled cheese sandwiches in foil',
      method: 'Open Fire & Coals',
      description:
        'Spread butter and grated cheddar or parmesan on slices of bread (add tomato, onion & cold cuts if you like), wrap tightly in aluminum foil and set right above the coals until the cheese melts and the bread turns golden.',
    },
    'tip-grillspett': {
      title: 'Campfire skewers with no skillet',
      method: 'Grill & Open Fire',
      description:
        'Soak wooden skewers in water first so they do not catch fire. Thread sausage, meatballs or precooked chicken with bell pepper, canned potatoes, tomatoes and mushrooms; brush generously with BBQ or teriyaki sauce.',
    },
    'tip-vitloksbrod-kol': {
      title: 'Garlic & cheese bread on coals',
      method: 'Open Fire & Coals',
      description:
        'Spread butter mixed with garlic and grated cheddar or parmesan onto thick slices of crusty country bread, wrap in foil and warm on or just above the coals until piping hot and crisp.',
    },
    'tip-inbakad-korv': {
      title: 'Pigs in a blanket on a stick',
      method: 'Open Fire & Coals',
      description:
        'Wrap sausages together with cheese, onion, mustard and crispy bacon bits in puff pastry or filo dough and roast on a stick or in loose foil for 15–30 min over the fire until golden and baked through.',
    },
    'tip-lyxa-soppan': {
      title: 'Upgrade canned & instant soup',
      method: 'Gas Stove & Camp Stove',
      description:
        'Top tomato soup with croutons, bacon bits & cheese cubes; vegetable soup with browned mince & sliced sausage; noodle soup with grated parmesan & chicken chunks for a truly hearty meal.',
    },
    'tip-fylld-potatis': {
      title: 'Stuffed potato in the embers',
      method: 'Open Fire & Coals',
      description:
        'Hollow out a raw potato (leaving about 1.25 cm of wall), stuff with seasoned ground beef + tomato sauce or chopped sausage, wrap tightly in foil and bake directly on the coals for about 1 hour.',
    },
    'tip-bacon-agg-papperspase': {
      title: 'Bacon & egg in a paper bag',
      method: 'Open Fire & Coals',
      description:
        'Lay 2 slices of bacon in the bottom of a brown paper bag (no more, or the grease breaks the bottom!), crack 1 egg on top, roll the top shut, thread onto a stick and hold over the fire for about 5 min.',
    },
    'tip-pasomelett': {
      title: 'Boil-in-a-bag omelet',
      method: 'Gas Stove & Camp Stove',
      description:
        'Crack 1–3 eggs + 1 tbsp milk per egg into a sturdy zip-top bag with cheese, bacon, bell pepper & onion. Squeeze out the air, seal tightly and simmer in boiling water for 3–8 min — zero pot washing!',
    },
    'tip-kokt-agg-pappersmugg': {
      title: 'Boiled egg in a paper cup',
      method: 'Open Fire & Coals',
      description:
        'Place an egg in an unwaxed paper cup, fill with water and set carefully on the coals with the seam facing away from flames for 10 min (top up water as needed so the rim does not burn).',
    },
  },
  de: {
    'tip-vandrarmat': {
      title: 'Clevere Wanderverpflegung',
      method: 'Wandern & Kocher',
      description:
        'Gefriergetrocknete Beutel (für extra Energie einen Löffel Margarine unterrühren), Trockengemüse & Obst, Ramen-Nudeln, Hartkäse, der sich im Rucksack gut hält, Pasta mit Trockensoße (z. B. Béarnaise), Kartoffelpüree, Bulgur & Couscous.',
    },
    'tip-ostsmorgas-folie': {
      title: 'Gegrillte Käse-Sandwiches in Folie',
      method: 'Offenes Feuer & Glut',
      description:
        'Brotscheiben mit Butter und geriebenem Cheddar oder Parmesan bestreichen (gern mit Tomate, Zwiebel & Aufschnitt), fest in Alufolie wickeln und direkt über die Glut legen, bis der Käse schmilzt und das Brot goldbraun ist.',
    },
    'tip-grillspett': {
      title: 'Grillspieße ganz ohne Pfanne',
      method: 'Grill & Offenes Feuer',
      description:
        'Holzspieße vorher in Wasser einweichen, damit sie nicht anbrennen. Wurst, Hackbällchen oder vorgegartes Hähnchen abwechselnd mit Paprika, Dosenkartoffeln, Tomaten und Champignons aufspießen und mit BBQ- oder Teriyaki-Soße bestreichen.',
    },
    'tip-vitloksbrod-kol': {
      title: 'Knoblauch- & Käsebrot auf der Glut',
      method: 'Offenes Feuer & Glut',
      description:
        'Dicke Scheiben Bauernbrot mit Knoblauchbutter und geriebenem Cheddar oder Parmesan bestreichen, in Folie wickeln und auf oder knapp über der Glut erhitzen, bis sie heiß und knusprig sind.',
    },
    'tip-inbakad-korv': {
      title: 'Würstchen im Schlafrock am Stock',
      method: 'Offenes Feuer & Glut',
      description:
        'Grillwürstchen mit Käse, Zwiebeln, Senf und Speckwürfeln in Blätter- oder Filoteig wickeln und am Stock oder in lockerer Folie 15–30 Min. über dem Feuer goldbraun backen.',
    },
    'tip-lyxa-soppan': {
      title: 'Dosen- & Tütensuppen aufpeppen',
      method: 'Gaskocher & Trekkingkocher',
      description:
        'Tomatensuppe mit Croutons, Speckwürfeln & Käsewürfeln toppen; Gemüsesuppe mit gebratenem Hackfleisch & Wurstscheiben; Nudelsuppe mit geriebenem Parmesan & Hähnchenstückchen für eine richtig sättigende Mahlzeit.',
    },
    'tip-fylld-potatis': {
      title: 'Gefüllte Kartoffel aus der Glut',
      method: 'Offenes Feuer & Glut',
      description:
        'Eine rohe Kartoffel aushöhlen (ca. 1,25 cm Rand stehen lassen), mit gewürztem Rinderhack + Tomatensoße oder Wurststücken füllen, fest in Folie wickeln und ca. 1 Stunde direkt auf der Glut backen.',
    },
    'tip-bacon-agg-papperspase': {
      title: 'Speck & Ei in der Papiertüte',
      method: 'Offenes Feuer & Glut',
      description:
        '2 Scheiben Speck auf den Boden einer braunen Papiertüte legen (nicht mehr, sonst weicht das Fett den Boden durch!), 1 Ei darauf aufschlagen, Tüte oben einrollen, auf einen Stock stecken und ca. 5 Min. über das Feuer halten.',
    },
    'tip-pasomelett': {
      title: 'Beutel-Omelett im kochenden Wasser',
      method: 'Gaskocher & Trekkingkocher',
      description:
        '1–3 Eier + je 1 EL Milch mit Käse, Speck, Paprika & Zwiebel in einen stabilen Ziplock-Beutel geben. Luft herausdrücken, fest verschließen und 3–8 Min. in kochendem Wasser ziehen lassen — null Abwasch im Topf!',
    },
    'tip-kokt-agg-pappersmugg': {
      title: 'Gekochtes Ei im Pappbecher',
      method: 'Offenes Feuer & Glut',
      description:
        'Ein Ei in einen ungewachsten Pappbecher legen, mit Wasser auffüllen und vorsichtig mit der Naht weg von den Flammen 10 Min. auf die Glut stellen (bei Bedarf etwas Wasser nachgießen, damit der Rand nicht verbrennt).',
    },
  },
  nl: {
    'tip-vandrarmat': {
      title: 'Slim wandelvoedsel',
      method: 'Wandelen & Brander',
      description:
        'Gevriesdroogde zakjes (roer er een lepel margarine door voor extra energie), gedroogde groenten en fruit, ramen-noedels, harde kaas die goed blijft in de rugzak, pasta met droge sausmix (zoals bearnaise), aardappelpureepoeder, bulgur & couscous.',
    },
    'tip-ostsmorgas-folie': {
      title: 'Tosti’s in aluminiumfolie',
      method: 'Open vuur & Kolen',
      description:
        'Besmeer boterhammen met boter en geraspte cheddar of parmezaan (eventueel met tomaat, ui & vleeswaren), wikkel stevig in aluminiumfolie en leg vlak boven de kolen tot de kaas smelt en het brood goudbruin is.',
    },
    'tip-grillspett': {
      title: 'Grillspiezen zonder koekenpan',
      method: 'Barbecue & Open vuur',
      description:
        'Week houten prikkers eerst in water zodat ze niet verbranden. Rijg worst, gehaktballetjes of voorgegaarde kip afgewisseld met paprika, blikaardappeltjes, tomaatjes en champignons; bestrijk royaal met BBQ- of teriyakisaus.',
    },
    'tip-vitloksbrod-kol': {
      title: 'Knoflook- & kaasbrood op de kolen',
      method: 'Open vuur & Kolen',
      description:
        'Besmeer dikke sneden boerenbrood met knoflookboter en geraspte cheddar of parmezaan, wikkel in folie en verwarm op of net boven de kolen tot het brood gloeiend heet en krokant is.',
    },
    'tip-inbakad-korv': {
      title: 'Worstenbroodje op een stok',
      method: 'Open vuur & Kolen',
      description:
        'Wikkel een worstje samen met kaas, ui, mosterd en spekkruimels in bladerdeeg of filodeeg en bak op een stok of in losse folie 15–30 min. boven het vuur tot het deeg goudbruin en gaar is.',
    },
    'tip-lyxa-soppan': {
      title: 'Luxe blik- & zakjessoep',
      method: 'Gasstel & Brander',
      description:
        'Geef tomatensoep een upgrade met croutons, spekjes & kaasblokjes; groentesoep met rul gebakken gehakt & plakjes worst; noedelsoep met parmezaan & stukjes kip voor een stevige maaltijd.',
    },
    'tip-fylld-potatis': {
      title: 'Gevulde aardappel in de gloeiende kolen',
      method: 'Open vuur & Kolen',
      description:
        'Hol een rauwe aardappel uit (laat ca. 1,25 cm wand over), vul met gekruid gehakt + tomatensaus of stukjes worst, wikkel strak in folie en pof ca. 1 uur direct op de kolen.',
    },
    'tip-bacon-agg-papperspase': {
      title: 'Spek & ei in een papieren zak',
      method: 'Open vuur & Kolen',
      description:
        'Leg 2 plakjes ontbijtspek op de bodem van een bruine papieren zak (niet meer, anders scheurt de bodem door het vet!), breek 1 ei erop, rol de bovenkant dicht, rijg op een stok en houd ca. 5 min. boven het vuur.',
    },
    'tip-pasomelett': {
      title: 'Zakjes-omelet in kokend water',
      method: 'Gasstel & Brander',
      description:
        'Breek 1–3 eieren + 1 el melk per ei in een stevige ziplockzak met kaas, spek, paprika & ui. Druk de lucht eruit, sluit goed en laat 3–8 min. garen in kokend water — nul afwas in de pan!',
    },
    'tip-kokt-agg-pappersmugg': {
      title: 'Gekookt ei in een papieren beker',
      method: 'Open vuur & Kolen',
      description:
        'Leg een ei in een ongecoate papieren beker, vul met water en zet voorzichtig op de kolen met de naad weg van de vlammen gedurende 10 min. (vul zo nodig water bij zodat de rand niet verbrandt).',
    },
  },
  fr: {
    'tip-vandrarmat': {
      title: 'Provisions malines de randonnée',
      method: 'Rando & Réchaud',
      description:
        'Plats lyophilisés (ajoutez une cuillère de margarine pour plus d’énergie), légumes et fruits secs, nouilles ramen, fromage à pâte dure qui se conserve bien dans le sac, pâtes avec sauce déshydratée, purée en flocons, boulgour et couscous.',
    },
    'tip-ostsmorgas-folie': {
      title: 'Croque-monsieur en papillote',
      method: 'Feu de camp & Braises',
      description:
        'Tartinez du beurre et du cheddar ou parmesan râpé sur des tranches de pain (avec tomate, oignon et charcuterie si souhaité), emballez bien dans du papier aluminium et posez juste au-dessus des braises jusqu’à ce que le fromage fonde.',
    },
    'tip-grillspett': {
      title: 'Brochettes sans poêle',
      method: 'Barbecue & Feu de camp',
      description:
        'Faites tremper les piques en bois dans l’eau avant pour éviter qu’ils ne brûlent. Alternez saucisse, boulettes ou poulet précuit avec poivron, pommes de terre en conserve, tomates et champignons ; badigeonnez de sauce BBQ ou teriyaki.',
    },
    'tip-vitloksbrod-kol': {
      title: 'Pain à l’ail et fromage sur braises',
      method: 'Feu de camp & Braises',
      description:
        'Tartinez de beurre à l’ail et de cheddar ou parmesan râpé d’épaisses tranches de pain de campagne, enveloppez d’aluminium et réchauffez sur ou au-dessus des braises jusqu’à ce qu’il soit brûlant et croustillant.',
    },
    'tip-inbakad-korv': {
      title: 'Saucisse feuilletée sur bâton',
      method: 'Feu de camp & Braises',
      description:
        'Enroulez une saucisse avec fromage, oignon, moutarde et miettes de bacon dans de la pâte feuilletée ou filo, puis faites dorer sur un bâton ou dans un papier alu lâche 15 à 30 min au-dessus du feu.',
    },
    'tip-lyxa-soppan': {
      title: 'Sublimer une soupe en boîte ou sachet',
      method: 'Réchaud & Rando',
      description:
        'Garnissez la soupe de tomates de croûtons, lardons grillés et dés de fromage ; la soupe de légumes de viande hachée dorée et rondelles de saucisse ; la soupe de nouilles de parmesan et morceaux de poulet.',
    },
    'tip-fylld-potatis': {
      title: 'Pomme de terre farcie dans les braises',
      method: 'Feu de camp & Braises',
      description:
        'Creusez une pomme de terre crue (laissez env. 1,25 cm de paroi), farcissez-la de bœuf haché assaisonné + sauce tomate ou dés de saucisse, emballez bien dans l’alu et cuisez environ 1 heure directement sur les braises.',
    },
    'tip-bacon-agg-papperspase': {
      title: 'Bacon & œuf en sac papier',
      method: 'Feu de camp & Braises',
      description:
        'Posez 2 tranches de bacon au fond d’un sac en papier kraft (pas plus, sinon le gras perce le fond !), cassez 1 œuf dessus, roulez le haut, embrochez sur un bâton et tenez au-dessus du feu env. 5 min.',
    },
    'tip-pasomelett': {
      title: 'Omelette en sachet à l’eau bouillante',
      method: 'Réchaud & Rando',
      description:
        'Cassez 1 à 3 œufs + 1 c. à s. de lait par œuf dans un sac congélation solide avec fromage, bacon, poivron et oignon. Chassez l’air, fermez bien et plongez 3 à 8 min dans l’eau bouillante — zéro casserole à laver !',
    },
    'tip-kokt-agg-pappersmugg': {
      title: 'Œuf dur dans un gobelet en papier',
      method: 'Feu de camp & Braises',
      description:
        'Déposez un œuf dans un gobelet en papier non ciré, remplissez d’eau et posez délicatement sur les braises, joint tourné à l’opposé des flammes, pendant 10 min (rajoutez un peu d’eau si besoin).',
    },
  },
  it: {
    'tip-vandrarmat': {
      title: 'Scorte furbe da trekking',
      method: 'Trekking & Fornelletto',
      description:
        'Pasti liofilizzati in busta (aggiungi un cucchiaio di burro o margarina per energia extra), verdure e frutta essiccate, ramen, formaggi stagionati che resistono nello zaino, pasta con salse in polvere, purè istantaneo, bulgur e couscous.',
    },
    'tip-ostsmorgas-folie': {
      title: 'Toast al formaggio al cartoccio',
      method: 'Fuoco vivo & Braci',
      description:
        'Spalma burro e cheddar o parmigiano grattugiato su fette di pane (con pomodoro, cipolla e salumi a piacere), avvolgi bene nella stagnola e scalda appena sopra le braci finché il formaggio fonde e il pane diventa dorato.',
    },
    'tip-grillspett': {
      title: 'Spiedini alla brace senza padella',
      method: 'Griglia & Fuoco vivo',
      description:
        'Immergi prima gli spiedini di legno in acqua per non farli bruciare. Alterna salsiccia, polpettine o pollo precotto con peperoni, patate in barattolo, pomodorini e funghi; spennella con salsa BBQ o teriyaki.',
    },
    'tip-vitloksbrod-kol': {
      title: 'Pane all’aglio e formaggio sulle braci',
      method: 'Fuoco vivo & Braci',
      description:
        'Spalma burro all’aglio e cheddar o parmigiano grattugiato su fette spesse di pane rustico, avvolgi nella stagnola e scalda sopra le braci finché diventa caldissimo e croccante.',
    },
    'tip-inbakad-korv': {
      title: 'Würstel in sfoglia sullo stecco',
      method: 'Fuoco vivo & Braci',
      description:
        'Avvolgi würstel con formaggio, cipolla, senape e bacon croccante in pasta sfoglia o pasta fillo e cuoci sullo stecco o in stagnola morbida per 15–30 min sul fuoco finché è dorato.',
    },
    'tip-lyxa-soppan': {
      title: 'Arricchisci zuppe in lattina o busta',
      method: 'Fornello & Trekking',
      description:
        'Arricchisci la vellutata di pomodoro con crostini, bacon e cubetti di formaggio; la zuppa di verdure con macinato rosolato e salsiccia; la zuppa di noodles con parmigiano e bocconcini di pollo.',
    },
    'tip-fylld-potatis': {
      title: 'Patata ripiena nelle braci',
      method: 'Fuoco vivo & Braci',
      description:
        'Scava una patata cruda (lasciando circa 1,25 cm di bordo), farcisci con carne macinata condita + salsa di pomodoro o pezzetti di salsiccia, avvolgi bene nella stagnola e cuoci sulle braci per circa 1 ora.',
    },
    'tip-bacon-agg-papperspase': {
      title: 'Bacon e uovo nel sacchetto di carta',
      method: 'Fuoco vivo & Braci',
      description:
        'Metti 2 fette di bacon sul fondo di un sacchetto di carta marrone (non di più, o il grasso rompe il fondo!), rompi 1 uovo sopra, arrotola la cima, infila su un bastone e tieni sul fuoco circa 5 min.',
    },
    'tip-pasomelett': {
      title: 'Frittata in sacchetto in acqua bollente',
      method: 'Fornello & Trekking',
      description:
        'Rompi 1–3 uova + 1 cucchiaio di latte per uovo in un sacchetto ziplock resistente con formaggio, bacon, peperone e cipolla. Fai uscire l’aria, sigilla bene e cuoci in acqua bollente 3–8 min — pentola pulita!',
    },
    'tip-kokt-agg-pappersmugg': {
      title: 'Uovo sodo nel bicchiere di carta',
      method: 'Fuoco vivo & Braci',
      description:
        'Metti un uovo in un bicchiere di carta non cerata, riempi d’acqua e appoggia delicatamente sulle braci con la giuntura lontana dalle fiamme per 10 min (rabbocca poca acqua se serve).',
    },
  },
  es: {
    'tip-vandrarmat': {
      title: 'Comida inteligente de senderismo',
      method: 'Senderismo & Hornillo',
      description:
        'Sobres liofilizados (añade una cucharada de margarina para energía extra), verduras y frutas deshidratadas, fideos ramen, queso curado que aguanta bien en la mochila, pasta con salsa seca, puré instantáneo, bulgur y cuscús.',
    },
    'tip-ostsmorgas-folie': {
      title: 'Sándwiches de queso en aluminio',
      method: 'Fuego abierto & Brasas',
      description:
        'Unta mantequilla y cheddar o parmesano rallado en rebanadas de pan (añade tomate, cebolla y embutido si te apetece), envuelve bien en papel de aluminio y colócalo sobre las brasas hasta que el queso se funda y el pan se dore.',
    },
    'tip-grillspett': {
      title: 'Brochetas sin sartén',
      method: 'Parrilla & Fuego abierto',
      description:
        'Remoja primero las brochetas de madera en agua para que no se quemen. Alterna salchicha, albóndigas o pollo precocido con pimiento, patatas en conserva, tomates y champiñones; pincela con salsa BBQ o teriyaki.',
    },
    'tip-vitloksbrod-kol': {
      title: 'Pan de ajo y queso en las brasas',
      method: 'Fuego abierto & Brasas',
      description:
        'Unta mantequilla con ajo y cheddar o parmesano rallado en rebanadas gruesas de pan de pueblo, envuelve en papel de aluminio y calienta sobre las brasas hasta que esté crujiente y humeante.',
    },
    'tip-inbakad-korv': {
      title: 'Salchicha hojaldrada en palo',
      method: 'Fuego abierto & Brasas',
      description:
        'Envuelve una salchicha con queso, cebolla, mostaza y bacon picado en hojaldre o pasta filo y ásala en un palo o en aluminio flojo durante 15–30 min sobre el fuego hasta que quede dorada.',
    },
    'tip-lyxa-soppan': {
      title: 'Mejora sopas de lata o sobre',
      method: 'Cocina de gas & Hornillo',
      description:
        'Corona la sopa de tomate con picatostes, bacon y dados de queso; la sopa de verduras con carne picada salteada y salchicha; la sopa de fideos con parmesano y trozos de pollo para una comida completa.',
    },
    'tip-fylld-potatis': {
      title: 'Patata rellena en las brasas',
      method: 'Fuego abierto & Brasas',
      description:
        'Vacía una patata cruda (deja unos 1,25 cm de pared), rellénala con carne picada especiada + salsa de tomate o trozos de salchicha, envuelve muy bien en papel de aluminio y asa sobre las brasas aprox. 1 hora.',
    },
    'tip-bacon-agg-papperspase': {
      title: 'Bacon y huevo en bolsa de papel',
      method: 'Fuego abierto & Brasas',
      description:
        'Coloca 2 lonchas de bacon en el fondo de una bolsa de papel kraft (no más, o la grasa romperá el fondo), casca 1 huevo encima, enrolla la parte superior, pásala por un palo y mantenla sobre el fuego unos 5 min.',
    },
    'tip-pasomelett': {
      title: 'Tortilla en bolsa al baño maría',
      method: 'Cocina de gas & Hornillo',
      description:
        'Casca 1–3 huevos + 1 cda de leche por huevo en una bolsa zip resistente con queso, bacon, pimiento y cebolla. Saca el aire, cierra bien y cuece en agua hirviendo 3–8 min — ¡sin fregar la olla!',
    },
    'tip-kokt-agg-pappersmugg': {
      title: 'Huevo cocido en vaso de papel',
      method: 'Fuego abierto & Brasas',
      description:
        'Pon un huevo en un vaso de papel sin encerar, llénalo de agua y apóyalo con cuidado en las brasas con la junta lejos de las llamas 10 min (añade un poco de agua si hace falta para que no se queme el borde).',
    },
  },
};

export const APPS_TRANSLATIONS: Record<
  NonSwedishLang,
  Record<number, CrazyCamperAppTranslation>
> = {
  en: {
    1: {name: 'Campsite Swe', description: 'Find thousands of Swedish pitches, campsites & dump stations.'},
    2: {name: 'Camping Kitchen', description: 'Smart recipes for Omnia ovens, gas stoves, grills & open fires.'},
    3: {name: 'Travel Log & Map', description: 'Log your camping trips, places, miles & memories on your own travel map.'},
    4: {name: 'Off-Grid & Battery Calculator', description: 'Calculate how many days your battery, solar panels & gas will last off-grid.'},
    5: {name: 'Payload & Weight Checker', description: 'Calculate exact payload in your motorhome, campervan or caravan.'},
    6: {name: 'Where To Go This Weekend?', description: 'Spin to pick the perfect weekend camping destination with live weather.'},
    7: {name: 'The Big Camping & Motorhome Quiz', description: '550+ questions in 7 languages & monthly competition.'},
    8: {name: 'Crazy Camper: Camp Manager', description: 'Build and run cozy Swedish campsites in a relaxing tycoon game.'},
    9: {name: 'Pack & Survive', description: 'Puzzle-pack your motorhome and master road-trip adventures.'},
    10: {
      name: 'CampingCheck',
      description:
        'Smart departure & arrival checks to and from campsites/pitches and Camping Slalom.',
    },
    11: {
      name: 'Dog Camping Guide',
      description:
        'Top tips, packing lists & rules for camping and traveling safely with your dog.',
    },
  },
  de: {
    1: {name: 'Campsite Swe', description: 'Finde tausende schwedische Stellplätze, Campingplätze & Entsorgungsstationen.'},
    2: {name: 'Campingküche', description: 'Clevere Rezepte für Omnia-Ofen, Gaskocher, Grill & Lagerfeuer.'},
    3: {name: 'Reisetagebuch & Karte', description: 'Halte deine Campingreisen, Orte, Kilometer & Erinnerungen auf deiner eigenen Karte fest.'},
    4: {name: 'Autarkie- & Batterierechner', description: 'Berechne, wie viele Tage Batterie, Solar & Gas ohne Landstrom reichen.'},
    5: {name: 'Zuladungs- & Gewichtscheck', description: 'Berechne die genaue Zuladung in Wohnmobil, Kastenwagen und Wohnwagen.'},
    6: {name: 'Wohin am Wochenende?', description: 'Dreh das Rad für dein perfektes Wochenend-Campingziel mit Live-Wetter.'},
    7: {name: 'Das Große Camping- & Wohnmobil-Quiz', description: '550+ Fragen in 7 Sprachen & monatlicher Wettbewerb.'},
    8: {name: 'Crazy Camper: Campingchef', description: 'Baue und leite gemütliche schwedische Campingplätze im Tycoon-Spiel.'},
    9: {name: 'Pack & Survive', description: 'Puzzle das Gepäck im Wohnmobil perfekt zusammen und meistere Abenteuer.'},
    10: {
      name: 'CampingCheck',
      description:
        'Smarte Abfahrts- & Ankunftschecks für Camping- & Stellplätze sowie Camping-Slalom.',
    },
    11: {
      name: 'Camping mit Hund – Ratgeber',
      description:
        'Die besten Tipps, Packlisten & Regeln für entspanntes und sicheres Campen mit Hund.',
    },
  },
  nl: {
    1: {name: 'Campsite Swe', description: 'Vind duizenden Zweedse camperplaatsen, campings & loosstations.'},
    2: {name: 'Campingkeuken', description: 'Slimme recepten voor Omnia-oven, gasstel, barbecue & open vuur.'},
    3: {name: 'Reisdagboek & Kaart', description: 'Leg je kampeerreizen, plekken, kilometers & herinneringen vast op je eigen reiskaart.'},
    4: {name: 'Off-Grid & Accucalculator', description: 'Bereken hoeveel dagen je accu, zonnepanelen & gas meegaan zonder walstroom.'},
    5: {name: 'Laadvermogen- & Gewichtscheck', description: 'Bereken het exacte laadvermogen van je camper, buscamper en caravan.'},
    6: {name: 'Waar gaan we dit weekend heen?', description: 'Draai aan het rad voor het perfecte weekenddoel met live weer.'},
    7: {name: 'De Grote Kampeer- & Camperquiz', description: '550+ vragen in 7 talen & maandelijkse wedstrijd.'},
    8: {name: 'Crazy Camper: Campingbaas', description: 'Bouw en run gezellige Zweedse campings in een ontspannen tycoon-spel.'},
    9: {name: 'Pack & Survive', description: 'Puzzel de bagage in je camper en doorsta roadtrip-avonturen.'},
    10: {
      name: 'CampingCheck',
      description:
        'Slimme vertrek- & aankomstcontroles van en naar camping/camperplaats en Camping Slalom.',
    },
    11: {
      name: 'Hond op de Camping-gids',
      description:
        'Beste tips, paklijsten & regels voor veilig en ontspannen kamperen met je hond.',
    },
  },
  fr: {
    1: {name: 'Campsite Swe', description: 'Trouvez des milliers d’aires suédoises, campings & bornes de vidange.'},
    2: {name: 'Cuisine Camping', description: 'Recettes malines pour four Omnia, réchaud, barbecue & feu de camp.'},
    3: {name: 'Carnet de Voyage & Carte', description: 'Enregistrez vos voyages, étapes, kilomètres et souvenirs sur votre propre carte.'},
    4: {name: 'Calculateur Autonomie & Batterie', description: 'Calculez combien de jours durent batterie, panneaux solaires et gaz sans branchement.'},
    5: {name: 'Contrôle Charge Utile & Poids', description: 'Calculez la charge utile exacte de votre camping-car, van ou caravane.'},
    6: {name: 'Où partir ce week-end ?', description: 'Faites tourner la roue pour trouver la destination idéale avec météo en direct.'},
    7: {name: 'Le Grand Quiz Camping & Camping-Car', description: '550+ questions en 7 langues et concours mensuel.'},
    8: {name: 'Crazy Camper : Chef de Camping', description: 'Construisez et gérez de charmants campings suédois dans un jeu de gestion.'},
    9: {name: 'Pack & Survive', description: 'Optimisez le chargement de votre camping-car et réussissez vos road-trips.'},
    10: {
      name: 'CampingCheck',
      description:
        'Contrôles intelligents de départ et d’arrivée vers/depuis campings & aires, et Slalom Camping.',
    },
    11: {
      name: 'Guide Camping avec Chien',
      description:
        'Conseils pratiques, check-lists & règles pour camper et voyager sereinement avec son chien.',
    },
  },
  it: {
    1: {name: 'Campsite Swe', description: 'Trova migliaia di aree sosta, campeggi e punti scarico in Svezia.'},
    2: {name: 'Cucina da Campeggio', description: 'Ricette furbe per forno Omnia, fornello a gas, griglia e fuoco vivo.'},
    3: {name: 'Diario di Viaggio & Mappa', description: 'Salva viaggi, tappe, chilometri e ricordi sulla tua mappa personale.'},
    4: {name: 'Calcolatore Sosta Libera & Batteria', description: 'Calcola quanti giorni durano batteria, pannelli solari e gas senza allaccio.'},
    5: {name: 'Controllo Peso & Carico Utile', description: 'Calcola il carico utile esatto del tuo camper, van o roulotte.'},
    6: {name: 'Dove andiamo nel weekend?', description: 'Gira la ruota per scegliere la meta ideale del weekend con meteo live.'},
    7: {name: 'Il Grande Quiz Camper & Campeggio', description: '550+ domande in 7 lingue e sfida mensile.'},
    8: {name: 'Crazy Camper: Direttore del Campeggio', description: 'Costruisci e gestisci accoglienti campeggi svedesi in un gioco gestionale.'},
    9: {name: 'Pack & Survive', description: 'Incastra i bagagli nel camper e supera le avventure on the road.'},
    10: {
      name: 'CampingCheck',
      description:
        'Controlli smart di partenza e arrivo da e per campeggi/aree sosta e Slalom Camping.',
    },
    11: {
      name: 'Guida Campeggio con Cane',
      description:
        'I migliori consigli, liste bagagli e regole per viaggiare e campeggiare sereni con il cane.',
    },
  },
  es: {
    1: {name: 'Campsite Swe', description: 'Encuentra miles de áreas de autocaravanas, campings y puntos de vaciado en Suecia.'},
    2: {name: 'Cocina Camper', description: 'Recetas prácticas para horno Omnia, cocina de gas, parrilla y fuego abierto.'},
    3: {name: 'Diario de Viaje y Mapa', description: 'Registra tus rutas, lugares, kilómetros y recuerdos en tu propio mapa.'},
    4: {name: 'Calculadora Autonomía y Batería', description: 'Calcula cuántos días aguantan batería, placas solares y gas sin enchufe.'},
    5: {name: 'Control de Carga y Peso Total', description: 'Calcula la carga útil exacta de tu autocaravana, furgo camper o caravana.'},
    6: {name: '¿Dónde vamos este finde?', description: 'Gira la ruleta para elegir el destino perfecto con el tiempo en directo.'},
    7: {name: 'El Gran Quiz Camper y Camping', description: 'Más de 550 preguntas en 7 idiomas y concurso mensual.'},
    8: {name: 'Crazy Camper: Jefe de Camping', description: 'Construye y dirige acogedores campings suecos en un divertido juego tycoon.'},
    9: {name: 'Pack & Survive', description: 'Encaja el equipaje en tu camper y supera aventuras en carretera.'},
    10: {
      name: 'CampingCheck',
      description:
        'Revisiones inteligentes de salida y llegada a campings/áreas y Slalom Camping.',
    },
    11: {
      name: 'Guía de Camping con Perro',
      description:
        'Los mejores consejos, listas de equipaje y normas para viajar y acampar seguro con tu perro.',
    },
  },
};
