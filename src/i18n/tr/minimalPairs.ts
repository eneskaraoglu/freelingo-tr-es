import type { LangCode } from '../../lang/types';

// Turkish explanations of meaning-changing accents, keyed by the marked word
// of each pair the language module lists (src/lang/<code>/minimalPairs.ts).
// Shown when a learner types one word of the pair for the other (SPEC
// Appendix B). A test checks that every pair has exactly one note here.
export const minimalPairNotes: Partial<Record<LangCode, Readonly<Record<string, string>>>> = {
  es: {
    tú: 'tú = sen · tu = senin (tu casa = senin evin)',
    él: 'él = o (erkek) · el = belirli artikel (el libro)',
    sí: 'sí = evet · si = eğer',
    más: 'más = daha, fazla · mas = ama (eski, yazı dili)',
    mí: 'mí = ben (a mí = bana) · mi = benim (mi casa)',
    té: 'té = çay · te = seni, sana',
    sé: 'sé = biliyorum (saber) · se = kendini, kendine (zamir)',
    dé: 'dé = versin (dar) · de = -in, -den (de Madrid)',
    aún: 'aún = hâlâ, henüz · aun = bile',
    qué: 'qué = ne? (soru) · que = ki, -en (bağlaç)',
    cómo: 'cómo = nasıl? · como = gibi; yerim (comer)',
    dónde: 'dónde = nerede? · donde = -dığı yerde',
    adónde: 'adónde = nereye? · adonde = -dığı yere',
    cuándo: 'cuándo = ne zaman? · cuando = -dığında',
    quién: 'quién = kim? · quien = -en kişi',
    quiénes: 'quiénes = kimler? · quienes = -en kişiler',
    cuál: 'cuál = hangisi? · cual = (el cual) ki o',
    cuáles: 'cuáles = hangileri? · cuales = (los cuales) ki onlar',
    cuánto: 'cuánto = ne kadar? · cuanto = -dığı kadar (en cuanto = -ır -mez)',
    cuánta: 'cuánta = ne kadar? (dişil) · cuanta = -dığı kadar',
    cuántos: 'cuántos = kaç tane? · cuantos = -dığı kadar (unos cuantos = birkaç)',
    cuántas: 'cuántas = kaç tane? (dişil) · cuantas = -dığı kadar (unas cuantas = birkaç)',
    está: 'está = (o) -dır, bulunur (estar) · esta = bu (dişil: esta casa)',
    estás: 'estás = (sen) -sın, bulunursun (estar) · estas = bunlar (dişil: estas casas)',
    papá: 'papá = baba · papa = Papa; Latin Amerika’da patates',
    año: 'año = yıl · ano = anüs (anlam çok farklı!)',
    años: 'años = yıllar, yaş (tengo veinte años) · anos = anüsler (anlam çok farklı!)',
    uña: 'uña = tırnak · una = bir (dişil: una casa)',
    caña: 'caña = kamış; küçük bardak bira · cana = ak saç',
  },
};
