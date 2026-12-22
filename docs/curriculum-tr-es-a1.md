# Curriculum plan: `tr -> es`, Basic + A1

Status: **working plan** (drafted 2026-12-13; owner, 2026-12-20: "proceed as
you see fit", so units are written from it and §10 is settled with the
defaults below). Phase 4 of `PROGRESS.md`.
Nothing here is lesson content yet: it is the plan the units are written
from, one unit per session, each checked by `npm run validate:content`.

## 1. Principles

- **Original.** Written from European Spanish grammar and usage. Not a
  translation of any course (not the reference app's English course, not
  another app's Spanish course), no machine translation.
- **European Spanish (España).** `vosotros` is taught with every verb form;
  vocabulary from Spain (ordenador, móvil, coche, zumo, patata, piso,
  billete, conducir, camarero, enfadado); `c`/`z` as /θ/; audio `es-ES`.
  Latin American forms only as notes (`grammar.regional.latam`, guidebook).
- **References, not sources.** The order of topics follows the CEFR A1
  descriptors and the Instituto Cervantes *Plan curricular* (PCIC) A1
  inventories (grammar, functions, specific notions), used only to check
  coverage. No text is copied from them; can-do goals are our own Turkish
  sentences. Both are listed in `docs/CONTENT_SOURCES.md`.
- **For Turkish speakers.** Every unit's guidebook has a "Türkçe
  konuşanlar için dikkat" part, and the typical mistakes get targeted
  `feedback` notes (§6). What is easy for Turkish speakers is said too:
  dropped subject pronouns (*Soy Ali* like *Ali'yim*), vowels read as
  written, predictable stress.

## 2. Shape

| Section | CEFR | Units | Learn lessons | New items |
|---|---|---|---|---|
| 1 Başlangıç | preA1 | 1–4 | 16 | 116 |
| 2 Temel 1 | A1 | 5–10 | 25 | 181 |
| 3 Temel 2 | A1 | 11–18 | 33 | 242 |
| **Total** | | **18** | **74** | **~540** |

- Each unit: 4–6 learn lessons (6–10 new items, 10–15 exercises,
  recognition → production) and a unit review (SPEC §4.1).
- Section reviews are the last lesson of units 4, 10 and 18 (rule 11).
- The existing seed lesson `tr-es.u01.l01` stays as lesson 1 of unit 1.

## 3. Item conventions

- **Nouns** carry their article in `text` (`la casa`), so gender is
  learned with the word from unit 1 on (explained in unit 4). Every noun
  has `grammar` (gender, plural with article, `genderException` for el día,
  la mano, el problema; `feminine` for el médico → la médica, see §8).
- **Verbs** are one item in the infinitive (`hablar`) with
  `grammar.present` (all six persons, vosotros included). Sentences use the
  forms; hints and the typo guard know them (prerequisite, §8). `ser`,
  `estar`, `tener`, `ir`, `hacer` are verb items like any other.
- **Adjectives** are the masculine singular (`rojo`) with the four forms.
- **Fixed phrases** are one item: `buenos días`, `me llamo`,
  `¿qué hora es?`, `a la derecha`, `hace frío`.
- **Item IDs:** `item.` + the text without article, accents or ¿?¡!,
  spaces → `_`, `ñ` → `ny` (`item.manyana`, `item.anyo`). When two items
  would get the same ID, the later one gets a suffix: question words `_q`
  (`item.que_q` = ¿qué?, `item.que` = que), `item.si` (sí, unit 1) and
  `item.si_conj` (si), `item.tu` (tú) and `item.tu_poss` (tu).
- **Translations:** Turkish, first one canonical; a note explains gender
  or register where Turkish has one word (`usted` = siz, nezaket).
- **Typed answers into Spanish** for a noun accept the article forms that
  fit the meaning (`ev` → `la casa`, `una casa`) and never the bare noun:
  the article is a learning target (Appendix B).

## 4. Exercises per lesson

| Lesson | Mix (10–15) |
|---|---|
| Learn | 2–3 selectMeaning, 1 matchPairs, 1–2 listenTap, 3–4 wordBank, 2–3 typeAnswer, 1 speak; from unit 4: 1–2 fillBlank; from unit 7: 1 dialogue in one lesson per unit |
| Unit review | matchPairs covering the unit, typeAnswer, wordBank, fillBlank; from unit 11: 1 reading |
| Section review | 25 words sampled from the section (drafted), plus 2–3 hand-written sentences |

Units 1–10 are written fully by hand (no drafts from `npm run
draft-lessons`, §8.3).

## 5. Units

Word lists: `Spanish – Turkish`, `(n)` = new items in the lesson.
Verb forms in brackets show irregular presents the item must list.

### Section 1 – Başlangıç (preA1)

#### Unit 1 · ¡Hola! (Merhaba!)
- **Can do:** Selam verip vedalaşabilir, kendimi tanıtabilir, teşekkür edebilirim.
- **Grammar:** ¿ ¡ at the start; *me llamo*; tú / usted greeting.
- **Türkçe konuşanlar için dikkat:** ¿ ¡ are written but never required;
  *h* is silent (*hola*); *encantado / encantada* by the speaker's gender.
- l01 (6, exists): hola – merhaba · adiós – hoşça kal · sí – evet · no – hayır · gracias – teşekkürler · por favor – lütfen
- l02 (7): buenos días – günaydın · buenas tardes – iyi günler (öğleden sonra) · buenas noches – iyi akşamlar, iyi geceler · hasta luego – görüşürüz · hasta mañana – yarın görüşürüz · de nada – rica ederim · perdón – pardon, özür dilerim
- l03 (7): ¿qué tal? – nasılsın? · bien – iyi · mal – kötü · muy – çok · regular – idare eder · ¿y tú? – ya sen? · también – de, da; ayrıca
- l04 (8): me llamo – adım … · ¿cómo te llamas? – adın ne? · encantado – memnun oldum (erkek) · encantada – memnun oldum (kadın) · mucho gusto – memnun oldum · ¿y usted? – ya siz? · señor – bey, beyefendi · señora – hanım, hanımefendi
- **Feedback:** "Ola" → h is written, not said (*ola* = dalga); "buenos noches" → *noches* is feminine: *buenas noches*.

#### Unit 2 · Yo, tú, él (Ben, sen, o)
- **Can do:** Kim olduğumu ve nereli olduğumu söyleyebilir, başkalarına sorabilirim.
- **Grammar:** subject pronouns; *ser* present (soy, eres, es, somos, sois, son); pro-drop; *de* + country; nationality agreement; *no* before the verb.
- **Türkçe konuşanlar için dikkat:** like Turkish, the verb ending shows the person, so *yo* is usually dropped (*Soy turco* = Türk'üm); *vosotros* (siz, friends) vs *ustedes* (siz, polite) — in Latin America *ustedes* for both; *turco / turca* change with the person.
- l01 (7): yo – ben · tú – sen · él – o (erkek) · ella – o (kadın) · ser [soy, eres, es, somos, sois, son] – olmak (-dır) · y – ve · el nombre – ad, isim
- l02 (6): usted – siz (nezaket) · nosotros – biz · nosotras – biz (kadınlar) · vosotros – siz (samimi) · vosotras – siz (samimi, kadınlar) · todos – hepsi, herkes
- l03 (6): ellos – onlar · ellas – onlar (kadınlar) · ustedes – siz (çoğul, nezaket) · pero – ama · ¿verdad? – değil mi? · claro – tabii
- l04 (8): de – -den, -li · ¿de dónde eres? – nerelisin? · Turquía – Türkiye · España – İspanya · turco – Türk; Türkçe · español – İspanyol; İspanyolca · inglés – İngiliz; İngilizce · alemán – Alman; Almanca
- **Feedback:** "Yo soy turca" for a man → *turco*; "Soy de turco" → *de* + country: *Soy de Turquía*; "Ellos es" → *ellos son*.

#### Unit 3 · Sonidos y números (Sesler ve sayılar)
- **Can do:** İspanyolca harfleri doğru okuyabilir, 0'dan 10'a kadar sayabilir, telefon numaramı söyleyebilirim.
- **Grammar:** spelling and sounds: ñ, ll/y, ch, r/rr, c/z (/θ/), j and ge/gi (/x/), silent h, qu/gu; stress and the written accent.
- **Türkçe konuşanlar için dikkat:** vowels are read as written, like Turkish; *z* and *ce/ci* are /θ/ (İngilizce *think*), *j* is a harsh /x/; *pero* (ama) vs *perro* (köpek). Latin America: /s/ for c/z (seseo), *jugo* for zumo.
- l01 (6): cero · uno · dos · tres · cuatro · cinco
- l02 (7): seis · siete · ocho · nueve · diez · el número – sayı; numara · el teléfono – telefon
- l03 (7): mañana – yarın; sabah · el niño – erkek çocuk · la niña – kız çocuk · la calle – sokak · la llave – anahtar · la playa – plaj · el chocolate – çikolata
- l04 (8): el perro – köpek · el zumo – meyve suyu · el queso – peynir · la guitarra – gitar · el ajo – sarımsak · la hora – saat (zaman) · el hijo – oğul · la cerveza – bira
- **Feedback:** "pero" for *el perro* → rr: *perro* = köpek, *pero* = ama.

#### Unit 4 · El y la (Artikeller ve cinsiyet)
- **Can do:** Eşyaları adlandırabilir, bir şeyin ne olduğunu sorup söyleyebilirim.
- **Grammar:** el/la, un/una; gender clues (-o / -a, -ción / -dad → f, -or → m); exceptions; *esto / eso*, *aquí / allí*.
- **Türkçe konuşanlar için dikkat:** Turkish has no gender and no article, so learn every noun with its article; *-a* is usually feminine but *el día, el problema, el mapa, el idioma*; *-o* masculine but *la mano, la foto, la moto, la radio*.
- l01 (9): el libro – kitap · la mesa – masa · la casa – ev · el hombre – adam, erkek · la mujer – kadın; eş · el chico – oğlan, genç · la chica – kız · un – bir (eril) · una – bir (dişil)
- l02 (8): el ordenador – bilgisayar · el móvil – cep telefonu · el coche – araba · el bolígrafo – tükenmez kalem · la estación – istasyon; mevsim · la universidad – üniversite · la ciudad – şehir · la televisión – televizyon
- l03 (8): el día – gün · la mano – el · el problema – sorun · el mapa – harita · la foto – fotoğraf · la moto – motosiklet · el idioma – dil · la radio – radyo
- l04 (8): ¿qué es esto? – bu ne? · esto – bu · eso – şu, o · aquí – burada · allí – orada · la puerta – kapı · la ventana – pencere · la silla – sandalye
- l05 unit review · l06 **section review** (Section 1)
- **Feedback:** "la día" → *el día* (exception); "el mano" → *la mano*; "Es un casa" → *una casa*. Latin America: computadora, celular, carro.

### Section 2 – Temel 1 (A1)

#### Unit 5 · Los plurales (Çoğullar)
- **Can do:** Birden fazla şeyden söz edebilir, sınıftaki ve evdeki eşyaları sayabilirim.
- **Grammar:** los/las, unos/unas; -s after a vowel, -es after a consonant, -z → -ces, accents that come and go (canción → canciones, joven → jóvenes later); *mucho / poco*.
- **Türkçe konuşanlar için dikkat:** the article becomes plural too (*los libros*); *la gente* is singular (*la gente es*); after a number no extra plural rule as in Turkish *iki kitap*: Spanish says *dos libros*.
- l01 (6): el lápiz – kurşun kalem · la luz – ışık · el pez – balık (canlı) · la voz – ses · el cuaderno – defter · la mochila – sırt çantası
- l02 (8): el papel – kâğıt · la flor – çiçek · el árbol – ağaç · el mes – ay · el autobús – otobüs · el tren – tren · el avión – uçak · el animal – hayvan
- l03 (8): unos – birkaç, bazı (eril) · unas – birkaç, bazı (dişil) · mucho – çok · poco – az · ¿cuántos? – kaç tane? · el amigo – arkadaş · la amiga – arkadaş (kadın) · la clase – sınıf; ders
- l04 (6): el estudiante – öğrenci · el turista – turist · la persona – kişi · la gente – insanlar · el país – ülke · el museo – müze
- **Feedback:** "dos libro" → *dos libros* (Türkçe "iki kitap"tan farklı); "los lápizes" → *lápices*; "la gente son" → *la gente es*.

#### Unit 6 · Adjetivos y colores (Sıfatlar ve renkler)
- **Can do:** İnsanları ve eşyaları renkleri ve özellikleriyle anlatabilirim.
- **Grammar:** agreement in gender and number; adjectives after the noun; *bueno → buen*, *grande → gran* before a noun; *bien* (adverb) vs *bueno* (adjective).
- **Türkçe konuşanlar için dikkat:** the adjective comes **after** the noun (*una casa grande* = büyük bir ev) and agrees with it (*las casas blancas*); *azul, verde, gris, grande* have one form for both genders.
- l01 (8): rojo – kırmızı · blanco – beyaz · negro – siyah · amarillo – sarı · azul – mavi · verde – yeşil · gris – gri · el color – renk
- l02 (8): grande – büyük · pequeño – küçük · nuevo – yeni · viejo – eski; yaşlı · alto – uzun boylu; yüksek · bajo – kısa boylu; alçak · largo – uzun · corto – kısa
- l03 (8): bueno – iyi · malo – kötü · bonito – güzel, hoş · feo – çirkin · caro – pahalı · barato – ucuz · fácil – kolay · difícil – zor
- l04 (7): interesante – ilginç · importante – önemli · el gato – kedi · la camisa – gömlek · el vestido – elbise · el bolso – çanta · la cosa – şey
- **Feedback:** "una grande casa" → *una casa grande* (ya da *una gran casa*: "harika bir ev"); "la camisa blanco" → *blanca*; "Es muy bien" → *Es muy bueno* (bien = iyi biçimde).

#### Unit 7 · Ser: ¿Quién eres? (Kimlik ve meslek)
- **Can do:** Mesleğimi ve karakterimi anlatabilir, birini tanıtabilirim.
- **Grammar:** *ser* for identity, profession, origin, character; no article with professions; feminine of nouns (*el médico / la médica*); *en* for place of work.
- **Türkçe konuşanlar için dikkat:** *Soy médico* — no *un* with a profession; *trabajador / trabajadora*; *simpático* = cana yakın (not sempatik in every use).
- l01 (8): el médico – doktor · el profesor – öğretmen · el camarero – garson · el abogado – avukat · el ingeniero – mühendis · el enfermero – hemşire · el policía – polis · el trabajo – iş
- l02 (8): simpático – cana yakın · antipático – sevimsiz · inteligente – zeki · trabajador – çalışkan · perezoso – tembel · tímido – utangaç · divertido – eğlenceli · serio – ciddi
- l03 (7): en – -de, içinde · ¿a qué te dedicas? – ne iş yapıyorsun? · el hospital – hastane · la oficina – ofis · el restaurante – restoran · la empresa – şirket · el colegio – okul
- l04 (7): el novio – erkek arkadaş, sevgili (*la novia*) · el compañero – (iş, sınıf) arkadaşı · el jefe – patron, şef · el vecino – komşu · guapo – yakışıklı, güzel · joven – genç · la pareja – partner; çift
- **Dialogue:** meeting a new colleague.
- **Feedback:** "Soy un profesor" → *Soy profesor*; "Ella es médico" → *médica*. Latin America: mesero for camarero.

#### Unit 8 · Estar; ¿ser o estar? (Durum ve yer)
- **Can do:** Nerede olduğumu ve nasıl hissettiğimi söyleyebilir, ser ile estar'ı ayırt edebilirim.
- **Grammar:** *estar* [estoy, estás, está, estamos, estáis, están] for place and temporary state; *ser* vs *estar* (*es aburrido* / *está aburrido*, *es listo* / *está listo*).
- **Türkçe konuşanlar için dikkat:** Turkish *-dır* covers both; Spanish asks *what kind* (ser) or *how / where now* (estar); place is always *estar*: *Estoy en casa*.
- l01 (7): estar – olmak, bulunmak · ¿dónde? – nerede? · en casa – evde · el baño – banyo, tuvalet · la cocina – mutfak · el dormitorio – yatak odası · el salón – salon
- l02 (8): cansado – yorgun · contento – memnun · triste – üzgün · enfadado – kızgın · nervioso – gergin · enfermo – hasta · ocupado – meşgul · aburrido – sıkılmış; sıkıcı
- l03 (7): listo – (ser) zeki; (estar) hazır · abierto – açık · cerrado – kapalı · limpio – temiz · sucio – kirli · frío – soğuk · caliente – sıcak
- l04 (6): ¿cómo estás? – nasılsın? · así así – şöyle böyle · lejos – uzak · cerca – yakın · ahora – şimdi · hoy – bugün
- **Dialogue:** a phone call: where are you, how are you.
- **Feedback:** "Soy en Madrid" → *Estoy en Madrid* (yer için estar); "Estoy profesor" → *Soy profesor*; "Estoy cansado" for a woman → *cansada*. Latin America: enojado.

#### Unit 9 · La familia: tener, mi, tu, su (Aile ve sahiplik)
- **Can do:** Ailemi tanıtabilir, yaşımı ve sahip olduklarımı söyleyebilirim.
- **Grammar:** *tener* [tengo, tienes, tiene, tenemos, tenéis, tienen]; age with *tener*; numbers 11–16, 20 and 30 (17–19 and 21–29 only explained); possessives *mi, tu, su, nuestro, vuestro* (+ plurals); *el padre + la madre = los padres*.
- **Türkçe konuşanlar için dikkat:** age is "had" not "been": *Tengo veinte años* (not *Soy*); *tu* (senin) vs *tú* (sen); *su* = onun, onların, sizin (usted).
- l01 (8): la familia – aile · el padre – baba · la madre – anne · el hermano – erkek kardeş (*la hermana*) · el abuelo – dede (*la abuela*) · el tío – amca, dayı (*la tía*) · el primo – kuzen (*la prima*) · el marido – koca
- l02 (7): mi – benim · tu – senin · su – onun; sizin · nuestro – bizim · vuestro – sizin (samimi) · papá – baba (samimi) · mamá – anne (samimi)
- l03 (7): tener – sahip olmak; -si var · el año – yıl · ¿cuántos años tienes? – kaç yaşındasın? · el piso – daire; kat · el jardín – bahçe · el cumpleaños – doğum günü · el regalo – hediye
- l04 (7): soltero – bekâr · casado – evli · divorciado – boşanmış · mayor – yaşça büyük · menor – yaşça küçük · el bebé – bebek · juntos – birlikte
- l05 (8): once · doce · trece · catorce · quince · dieciséis · veinte · treinta (moved from unit 12, §10.5, so that *Tengo veinte años* can be said here)
- **Dialogue:** showing a family photo.
- **Feedback:** "Soy veinte años" → *Tengo veinte años*; "tú casa" → *tu casa* (senin); "mi hermanos" → *mis hermanos*. Latin America: departamento for piso.

#### Unit 10 · Verbos en -ar (Düzenli -ar fiilleri)
- **Can do:** Ne iş yaptığımı, ne çalıştığımı ve boş zamanımda ne yaptığımı anlatabilirim.
- **Grammar:** present of regular -ar verbs, all persons (*habláis*); frequency words; negation.
- **Türkçe konuşanlar için dikkat:** the ending is the person (*hablo* = konuşurum), so a wrong vowel is a wrong person: *habla* ≠ *hablo*; *vosotros habláis* has an accent.
- l01 (7): hablar – konuşmak · trabajar – çalışmak · estudiar – okumak, ders çalışmak · escuchar – dinlemek · mirar – bakmak · tomar – almak; içmek · la música – müzik
- l02 (8): cocinar – yemek pişirmek · comprar – satın almak · llegar – varmak · necesitar – ihtiyacı olmak · viajar – seyahat etmek · bailar – dans etmek · cantar – şarkı söylemek · la canción – şarkı
- l03 (6): siempre – her zaman · nunca – asla, hiç · a veces – bazen · el fin de semana – hafta sonu · el café – kahve; kafe · el té – çay
- l04 (6): llamar – aramak (telefonla) · esperar – beklemek; ummak · ayudar – yardım etmek · descansar – dinlenmek · el parque – park · la piscina – havuz
- l05 unit review · l06 **section review** (Section 2)
- **Dialogue:** plans for the weekend.
- **Feedback:** "Yo habla español" → *hablo*; "Vosotros hablan" → *habláis*; "No nunca" → *Nunca* ya da *No … nunca* (çift olumsuzluk doğru: *No trabajo nunca*).

### Section 3 – Temel 2 (A1)

#### Unit 11 · Verbos en -er, -ir
- **Can do:** Ne yiyip içtiğimi, nerede yaşadığımı, ne okuyup yazdığımı anlatabilirim.
- **Grammar:** regular -er and -ir presents (*coméis*, *vivís*); *ver* [veo, ves, ve, vemos, veis, ven]; *deber* + infinitive.
- **Türkçe konuşanlar için dikkat:** -er and -ir differ only in *nosotros / vosotros* (*comemos / vivimos*); *el agua* is feminine but takes *el* (*el agua fría*).
- l01 (8): comer – yemek · beber – içmek · leer – okumak · aprender – öğrenmek · correr – koşmak · vender – satmak · comprender – anlamak · el agua – su
- l02 (8): vivir – yaşamak, oturmak · escribir – yazmak · abrir – açmak · subir – çıkmak · recibir – almak (gelen şeyi) · compartir – paylaşmak · la carta – mektup; menü · el correo – posta
- l03 (7): el periódico – gazete · la revista – dergi · la novela – roman · el mensaje – mesaj · la palabra – kelime · la pregunta – soru · la respuesta – cevap
- l04 (6): deber – -meli · creer – sanmak, inanmak · ver – görmek; izlemek · el pan – ekmek · la leche – süt · el aceite – yağ (zeytinyağı)
- **Reading:** a short message from a Spanish friend about their day.
- **Feedback:** "Vivimos" vs "vivemos" → -ir: *vivimos*; "el agua frío" → *el agua fría*.

#### Unit 12 · El tiempo y los números (Zaman ve sayılar)
- **Can do:** Saati sorup söyleyebilir, günleri, ayları ve 100'e kadar sayıları kullanabilirim.
- **Grammar:** numbers 17–100 (11–16, 20 and 30 are known from unit 9); *es la una / son las dos*; *y / menos cuarto, y media*; days and months (lower case); dates.
- **Türkçe konuşanlar için dikkat:** days and months are written in lower case; *es la una* but *son las dos*; *dieciséis, veintidós* carry an accent.
- l01 (7): cuarenta · cincuenta · sesenta · setenta · ochenta · noventa · cien
- l02 (8): ¿qué hora es? – saat kaç? · es la una – saat bir · son las dos – saat iki · y media – buçuk · y cuarto – çeyrek geçe · menos cuarto – çeyrek kala · en punto – tam · el minuto – dakika
- l03 (8): el lunes · el martes · el miércoles · el jueves · el viernes · el sábado · el domingo · la semana – hafta
- l04 (6): enero · febrero · marzo · abril · mayo · junio
- l05 (8): julio · agosto · septiembre · octubre · noviembre · diciembre · la fecha – tarih · ayer – dün
- **Feedback:** "Es las dos" → *Son las dos*; "Lunes" written as a name → *el lunes* (küçük harf, artikelle).

#### Unit 13 · En la ciudad: hay, está, al, del (Şehirde)
- **Can do:** Şehirde bir yerin nerede olduğunu sorup tarif edebilir, mahallede neler olduğunu anlatabilirim.
- **Grammar:** *hay* (var) vs *está* (the known thing is somewhere); *a + el = al*, *de + el = del*; place prepositions.
- **Türkçe konuşanlar için dikkat:** *hay* for something new (*Hay un banco*), *está* for a known one (*El banco está aquí*); *al / del* are required (*voy al centro*, not *a el*).
- l01 (8): hay – var · el banco – banka; bank · el supermercado – süpermarket · la farmacia – eczane · el hotel – otel · la iglesia – kilise · la mezquita – cami · la plaza – meydan
- l02 (8): a la derecha – sağda, sağa · a la izquierda – solda, sola · todo recto – dümdüz · al lado de – yanında · delante de – önünde · detrás de – arkasında · entre – arasında · enfrente de – karşısında
- l03 (9): a – -e, -a · al – a + el · del – de + el · la tienda – dükkân · el mercado – pazar · el cine – sinema · el teatro – tiyatro · la biblioteca – kütüphane · el barrio – mahalle
- l04 (7): perdone – affedersiniz · la parada – durak · el centro – merkez · la esquina – köşe · el semáforo – trafik ışıkları · cruzar – karşıya geçmek · seguir [sigo, sigues, sigue, seguimos, seguís, siguen] – devam etmek
- **Dialogue:** asking the way in Sevilla.
- **Feedback:** "Hay el banco aquí" → *El banco está aquí*; "a el centro" → *al centro*; "la casa de el profesor" → *del profesor*.

#### Unit 14 · Ir: ¿Adónde vas? (Gitmek ve ulaşım)
- **Can do:** Nereye nasıl gittiğimi ve yakında ne yapacağımı söyleyebilirim.
- **Grammar:** *ir* [voy, vas, va, vamos, vais, van]; *ir a* + infinitive (near future); *en metro / a pie*; *volver* (o > ue).
- **Türkçe konuşanlar için dikkat:** *ir a* + infinitive = -ecek (*Voy a viajar* = seyahat edeceğim); direction with *a* (*a Madrid*), place with *en*.
- l01 (6): ir – gitmek · ¿adónde? – nereye? · el metro – metro · el taxi – taksi · la bicicleta – bisiklet · a pie – yürüyerek
- l02 (7): el viaje – yolculuk · las vacaciones – tatil · el billete – bilet · el aeropuerto – havalimanı · la maleta – bavul · el pasaporte – pasaport · volver – dönmek
- l03 (6): tarde – geç · temprano – erken · después – sonra · antes – önce · esta noche – bu gece · próximo – gelecek, sonraki
- l04 (7): el mar – deniz · la montaña – dağ · el pueblo – köy, kasaba · el campo – kır · la isla – ada · el río – nehir · conducir [conduzco, …] – araba kullanmak
- **Dialogue:** buying a train ticket.
- **Feedback:** "Voy en Madrid" → *a Madrid*; "Voy a viajo" → *Voy a viajar*; "en pie" → *a pie*. Latin America: boleto, manejar.

#### Unit 15 · Hacer: mi día (Günlük hayat ve hava)
- **Can do:** Günlük rutinimi ve havayı anlatabilirim.
- **Grammar:** *hacer* [hago, …]; weather (*hace frío, llueve*); reflexive verbs (*me levanto*); stem changes in reflexives (*me acuesto, me visto, me despierto*); *salir* [salgo, …].
- **Türkçe konuşanlar için dikkat:** reflexive verbs need the pronoun (*me ducho* = duş alırım); weather uses *hacer*, not *ser* or *estar*.
- l01 (8): hacer – yapmak · hace calor – hava sıcak · hace frío – hava soğuk · hace sol – hava güneşli · hace viento – rüzgâr var · llueve – yağmur yağıyor · nieva – kar yağıyor · el tiempo – hava; zaman
- l02 (7): levantarse – kalkmak · ducharse – duş almak · acostarse – yatmak · vestirse – giyinmek · despertarse – uyanmak · lavarse – yıkanmak · llamarse – adı … olmak
- l03 (8): desayunar – kahvaltı yapmak · cenar – akşam yemeği yemek · el desayuno – kahvaltı · la comida – yemek; öğle yemeği · la cena – akşam yemeği · salir – çıkmak · empezar – başlamak · terminar – bitirmek
- l04 (7): todos los días – her gün · normalmente – genellikle · primero – önce, ilk olarak · luego – sonra · por la mañana – sabahleyin · por la tarde – öğleden sonra · por la noche – geceleyin
- **Reading:** "Un día de Lucía" (her daily routine).
- **Feedback:** "Levanto a las siete" → *Me levanto*; "Es frío" (weather) → *Hace frío*; "me acosto" → *me acuesto*.

#### Unit 16 · Me gusta (Sevdiklerim: yemek ve hobiler)
- **Can do:** Neleri sevip sevmediğimi söyleyebilir, başkalarına sorabilirim.
- **Grammar:** *gustar / encantar* with *me, te, le, nos, os, les*; *gusta* (one thing, infinitive) vs *gustan* (plural); *a mí también / tampoco*.
- **Türkçe konuşanlar için dikkat:** think "bana hoş gelir": the liked thing is the subject, so the verb agrees with it (*me gustan los tomates*); *el pez* (balık, canlı) vs *el pescado* (balık, yemek).
- l01 (6): gustar – hoşa gitmek · encantar – çok hoşa gitmek · a mí también – ben de · a mí tampoco – ben de (değil) · el deporte – spor · nadar – yüzmek
- l02 (8): la carne – et · el pollo – tavuk · el pescado – balık (yemek) · la patata – patates · el arroz – pirinç; pilav · la verdura – sebze · el huevo – yumurta · la ensalada – salata
- l03 (8): la manzana – elma · la naranja – portakal · el plátano – muz · el tomate – domates · la fruta – meyve · el vino – şarap · el azúcar – şeker · la sal – tuz
- l04 (8): el fútbol – futbol · el baloncesto – basketbol · el tenis – tenis · la película – film · pasear – gezmek, yürüyüş yapmak · dibujar – resim çizmek · jugar [juego, …, jugáis] – oynamak · la fiesta – parti
- **Dialogue:** choosing what to eat with a friend.
- **Feedback:** "Me gusto el café" → *me gusta* (sevilen şey özne); "Me gusta los tomates" → *me gustan*; "Yo gusto" → *Me gusta*. Latin America: papa, banana.

#### Unit 17 · Las preguntas (Sorular)
- **Can do:** Kim, ne, nerede, ne zaman, nasıl, ne kadar ve neden diye sorup cevap verebilirim.
- **Grammar:** question words with accents; *por qué / porque*; the same words without accent in statements (*que, como, cuando, donde, si*); *saber* [sé, …] vs *conocer* [conozco, …].
- **Türkçe konuşanlar için dikkat:** the accent marks the question (*¿cuándo?* vs *cuando*: -dığında) — a missing one is accepted with a note; *saber* a fact, *conocer* a person or place.
- l01 (7): ¿qué? – ne? · ¿quién? – kim? · ¿quiénes? – kimler? · ¿cuál? – hangisi? · ¿cuáles? – hangileri? · ¿cuándo? – ne zaman? · ¿cómo? – nasıl?
- l02 (7): ¿por qué? – neden? · porque – çünkü · ¿cuánto? – ne kadar? · ¿cuánta? – ne kadar? (dişil) · ¿de quién? – kimin? · ¿para qué? – ne için? · para – için
- l03 (6): que – ki, -en · como – gibi · cuando – -dığında · donde – -dığı yerde · si – eğer · o – veya
- l04 (7): saber – bilmek · conocer – tanımak · la dirección – adres; yön · el número de teléfono – telefon numarası · el correo electrónico – e-posta · ¿cómo se dice? – nasıl denir? · ¿qué significa? – ne demek?
- **Feedback:** "¿Porque?" → *¿Por qué?*; "Sé a María" → *Conozco a María*; "¿Cuál es tu nombre?" accepted, note: *¿Cómo te llamas?* is more natural.

#### Unit 18 · En el café y de compras (Kafede ve alışverişte)
- **Can do:** Kafede sipariş verebilir, fiyat sorup alışveriş yapabilirim.
- **Grammar:** *querer* (e > ie), *poder* (o > ue), *preferir* (e > ie), *costar* (o > ue); polite *quería*, *póngame*; *¿cuánto cuesta / cuestan?*.
- **Türkçe konuşanlar için dikkat:** *quiero* is direct; in a shop *quería* or *póngame* sounds polite; *¿cuánto cuestan?* for plural things.
- l01 (8): querer – istemek · poder – -ebilmek · preferir – tercih etmek · la cuenta – hesap · póngame – bana … verir misiniz · un café con leche – sütlü kahve · el vaso – bardak · la taza – fincan
- l02 (8): ¿cuánto cuesta? – kaça? · ¿cuánto es? – ne kadar tuttu? · costar – (fiyatı) tutmak · el euro – avro · el dinero – para · la tarjeta – kart · en efectivo – nakit · pagar – ödemek
- l03 (7): la talla – beden · el zapato – ayakkabı · el pantalón – pantolon · la falda – etek · el abrigo – palto · la camiseta – tişört · probarse – denemek (giysi)
- l04 (8): el kilo – kilo · medio – yarım · la botella – şişe · el paquete – paket · algo más – başka bir şey · nada más – başka bir şey yok · aquí tiene – buyurun · quería – istiyordum (kibar)
- l05 unit review · l06 **section review** (Section 3)
- **Dialogue:** ordering at a bar in Madrid; **Reading:** a market price list.
- **Feedback:** "Quero" → *quiero*; "¿Cuánto cuesta los zapatos?" → *cuestan*; "Podo" → *puedo*.

## 6. Typical mistakes of Turkish speakers (where they are taught)

| Mistake | Units | How |
|---|---|---|
| No article, wrong gender | 1–5, everywhere | nouns with article; strict article grading; fillBlank el/la; feedback |
| Adjective before the noun, no agreement | 6, 7 | wordBank order; typeAnswer of four forms; feedback |
| ser / estar | 2, 7, 8 | contrast lesson; sheet; feedback for place with *ser* |
| Age with *ser* | 9 | feedback *Tengo … años* |
| Article with professions | 7 | feedback *Soy profesor* |
| Wrong person ending | 10, 11 | strict final vowel and -s/-n (Appendix B); feedback |
| *gustar* word order | 16 | "bana hoş gelir" model; feedback |
| Missing reflexive pronoun | 15 | feedback *me levanto* |
| *hay* vs *está*, *al/del* | 13 | contrast; feedback |
| SOV word order | all | wordBank sentence building; guidebook "fiil ortada" |
| Accents that change meaning | 1, 2, 9, 17 | option B grading with notes (Appendix B) |

## 7. Reference sheets (Kaynaklar)

| Sheet | After unit | Drill |
|---|---|---|
| Artikeller ve cinsiyet (el/la, un/una, plurals, al/del, exceptions) | 5 | blank: "___ día", meaning |
| Ser mi estar mı? | 8 | sentence (examples), blank |
| Düzenli fiiller -ar / -er / -ir (all persons) | 11 | blank: "hablar: vosotros ___" |
| Düzensiz fiiller (ser, estar, tener, ir, hacer, salir, ver, saber, conocer, querer, poder, preferir, volver, jugar) | 18 | blank, meaning |
| Telaffuz ve vurgu (letters, stress, accent rules, Türkçe karşılaştırma) | 3 | meaning |

## 8. Before writing units (Phase 4 prerequisites, code)

1. **Forms count as course words and hints.** Verb forms (`grammar.present`),
   plurals and adjective forms are added to `courseWords` (so *hablo* /
   *habla* are known words) and to word hints (tapping *hablo* shows
   "konuşmak").
2. **Feminine of nouns:** `grammar.feminine` for nouns
   (`el médico` → `la médica`, `el profesor` → `la profesora`), checked like
   adjectives; typed answers accept it when the item's meaning allows both.
   **Done (2026-12-22)**, with `irregularFeminine` for actor → actriz.
3. **Draft generator check:** `npm run draft-lessons` with Spanish items
   (typed nouns accept article forms per §3, distractors of the same gender
   and part of speech). **Not needed (2026-12-22):** units 1–4 were written
   fully by hand and section 2 is too; revisit only if drafts are wanted.
4. **Review checklist** for European Spanish (Phase 4 task): variety,
   vosotros forms, accents, no machine translation, `feedback` reachable.

## 9. Writing and review

- One unit per session: newItemIds and items with grammar → drafts →
  hand-written sentences, dialogue, reading, feedback → `validate:content`
  → `npm run review:export -- uNN` for the native-speaker review.
- Until a native reviewer has checked a unit, the app shows the existing
  "taslak içerik" note in Settings (SPEC §8.8).
- Sources: original writing only unless the owner approves Tatoeba
  (open question); every external sentence then gets `source`.

## 10. Decisions (2026-12-20, defaults; the owner may revisit)

1. **Release scope:** one Play update per section (units 1–4, then 5–10,
   then 11–18); a finished unit may also go out early on the test track.
2. **Tatoeba:** not used; every sentence is original. Revisit only if
   reading texts need more sentences than one author can write.
3. **Native reviewer:** none yet; units ship with the "taslak içerik" note
   until one reviews them (`docs/content-review-checklist.md`).
4. **Alcohol and pork words:** *la cerveza* and *el vino* stay as everyday
   vocabulary; pork words stay out.
5. **Numbers for ages (owner, 2026-12-22):** 11–16, 20 and 30 are taught in
   unit 9 (l05) instead of unit 12, because an exercise may only use taught
   words and *Tengo veinte años* belongs to unit 9.
