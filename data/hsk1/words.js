// Liste officielle HSK 1 : source unique de vérité (hanzi, pinyin par syllabes, traductions, exemples).
// « categories » structure l'affichage ; « allWords » est la vue à plat pour la recherche et le suivi.
export const categories = [
  {
    "id": "pronoun",
    "shortTitle": "1. Pronoms",
    "title": "1. Pronoms (Personnels, Démonstratifs & Interrogatifs)",
    "range": "N° 1 à 15",
    "cssClass": "cat-pronoun",
    "logic": "🔗 <strong>Lien logique :</strong> En chinois, il n'y a pas de déclinaison (je/me/moi = <code>我</code>). Le pluriel des personnes s'obtient en ajoutant <code>们 (men)</code>. Les interrogatifs (8–15) se placent <strong>exactement à l'endroit de la réponse</strong> dans la phrase (pas d'inversion sujet-verbe).",
    "subgroups": [
      {
        "name": "Pronoms Personnels & Démonstratifs (1–7)",
        "words": [
          {
            "id": 1,
            "hanzi": "我",
            "pinyin": [
              "wǒ"
            ],
            "fr": "je, me, moi",
            "en": "I, me",
            "tip": "Clé de la main (手) + hallebarde (戈).",
            "example": {
              "zh": "我是中国人。",
              "pinyin": "Wǒ shì Zhōngguórén.",
              "fr": "Je suis Chinois."
            }
          },
          {
            "id": 2,
            "hanzi": "我们",
            "pinyin": [
              "wǒ",
              "men"
            ],
            "fr": "nous",
            "en": "we, us (pl.)",
            "tip": "我 (moi) + 们 (marque du pluriel humain).",
            "example": {
              "zh": "我们是学生。",
              "pinyin": "Wǒmen shì xuésheng.",
              "fr": "Nous sommes étudiants."
            }
          },
          {
            "id": 3,
            "hanzi": "你",
            "pinyin": [
              "nǐ"
            ],
            "fr": "tu, te, toi",
            "en": "you",
            "tip": "Clé de l'homme debout (亻) à gauche.",
            "example": {
              "zh": "你好！",
              "pinyin": "Nǐ hǎo!",
              "fr": "Bonjour !"
            }
          },
          {
            "id": 4,
            "hanzi": "他",
            "pinyin": [
              "tā"
            ],
            "fr": "il, lui",
            "en": "he, him",
            "tip": "Clé de l'homme (亻) + 也 (yě).",
            "example": {
              "zh": "他是医生。",
              "pinyin": "Tā shì yīshēng.",
              "fr": "Il est médecin."
            }
          },
          {
            "id": 5,
            "hanzi": "她",
            "pinyin": [
              "tā"
            ],
            "fr": "elle",
            "en": "she, her",
            "tip": "Même prononciation que 他, mais clé de la femme (女).",
            "example": {
              "zh": "她是老师。",
              "pinyin": "Tā shì lǎoshī.",
              "fr": "Elle est professeure."
            }
          },
          {
            "id": 6,
            "hanzi": "这 (这儿)",
            "pinyin": [
              "zhè",
              "zhèr"
            ],
            "fr": "ceci, ce / ici",
            "en": "this (here)",
            "tip": "Proche du locuteur. Ajoutez 儿 (-r) = lieu (« ici »).",
            "example": {
              "zh": "这是一本书。",
              "pinyin": "Zhè shì yī běn shū.",
              "fr": "Ceci est un livre."
            }
          },
          {
            "id": 7,
            "hanzi": "那 (那儿)",
            "pinyin": [
              "nà",
              "nàr"
            ],
            "fr": "cela, ce / là-bas",
            "en": "that (there)",
            "tip": "Éloigné du locuteur. Ajoutez 儿 (-r) = lieu (« là-bas »).",
            "example": {
              "zh": "那是学校。",
              "pinyin": "Nà shì xuéxiào.",
              "fr": "Ça, c'est l'école."
            }
          }
        ]
      },
      {
        "name": "Pronoms Interrogatifs (8–15) — Jamais utilisés avec 吗 (ma) !",
        "words": [
          {
            "id": 8,
            "hanzi": "哪",
            "pinyin": [
              "nǎ"
            ],
            "fr": "quel / lequel",
            "en": "which",
            "tip": "Attention au 3e ton (vs 那 nà 4e ton). Suivi d'un classificateur : 哪个.",
            "example": {
              "zh": "你是哪国人？",
              "pinyin": "Nǐ shì nǎ guórén?",
              "fr": "De quel pays es-tu ?"
            }
          },
          {
            "id": 9,
            "hanzi": "哪儿",
            "pinyin": [
              "nǎr"
            ],
            "fr": "où",
            "en": "where",
            "tip": "哪 (quel) + 儿 (lieu) = quel endroit ?",
            "example": {
              "zh": "你去哪儿？",
              "pinyin": "Nǐ qù nǎr?",
              "fr": "Où vas-tu ?"
            }
          },
          {
            "id": 10,
            "hanzi": "谁",
            "pinyin": [
              "shéi"
            ],
            "fr": "qui",
            "en": "who",
            "tip": "Clé de la parole (讠). Ex: 他是谁？(Qui est-il ?)",
            "example": {
              "zh": "他是谁？",
              "pinyin": "Tā shì shéi?",
              "fr": "C'est qui ?"
            }
          },
          {
            "id": 11,
            "hanzi": "什么",
            "pinyin": [
              "shén",
              "me"
            ],
            "fr": "quoi, quel (parfois pourquoi)",
            "en": "what, why",
            "tip": "Ex: 什么书？(Quel livre ?) / 你吃什么？(Tu manges quoi ?)",
            "example": {
              "zh": "你吃什么？",
              "pinyin": "Nǐ chī shénme?",
              "fr": "Que manges-tu ?"
            }
          },
          {
            "id": 12,
            "hanzi": "多少",
            "pinyin": [
              "duō",
              "shǎo"
            ],
            "fr": "combien (quantité > 10 ou indéfinie)",
            "en": "how many, how much",
            "tip": "Littéralement « beaucoup-peu ». Classificateur facultatif.",
            "example": {
              "zh": "多少钱？",
              "pinyin": "Duōshǎo qián?",
              "fr": "Combien ça coûte ?"
            }
          },
          {
            "id": 13,
            "hanzi": "几",
            "pinyin": [
              "jǐ"
            ],
            "fr": "combien (< 10) / quelques",
            "en": "a few, how many",
            "tip": "Exige un classificateur : 几个人？(Combien de personnes ?)",
            "example": {
              "zh": "你几岁？",
              "pinyin": "Nǐ jǐ suì?",
              "fr": "Quel âge as-tu ?"
            }
          },
          {
            "id": 14,
            "hanzi": "怎么",
            "pinyin": [
              "zěn",
              "me"
            ],
            "fr": "comment (manière / cause)",
            "en": "how",
            "tip": "Se place AVANT le verbe : 怎么去？(Comment y aller ?)",
            "example": {
              "zh": "你怎么去学校？",
              "pinyin": "Nǐ zěnme qù xuéxiào?",
              "fr": "Comment vas-tu à l'école ?"
            }
          },
          {
            "id": 15,
            "hanzi": "怎么样",
            "pinyin": [
              "zěn",
              "me",
              "yàng"
            ],
            "fr": "comment est... / qu'en penses-tu ?",
            "en": "how about",
            "tip": "Se place en FIN de phrase pour demander un avis ou l'état.",
            "example": {
              "zh": "天气 怎么样？",
              "pinyin": "Tiānqì zěnmeyàng?",
              "fr": "Quel temps fait-il ?"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "number",
    "shortTitle": "2. Nombres & Classificateurs",
    "title": "2. Nombres (1–10) & Classificateurs / Quantificateurs",
    "range": "N° 16 à 30",
    "cssClass": "cat-number",
    "logic": "🔗 <strong>Lien logique :</strong> De 11 à 99, tout se construit par simple addition/multiplication logique : <code>11 = 十一 (10+1)</code>, <code>20 = 二十 (2×10)</code>, <code>25 = 二十五</code>. Entre un nombre (ou 这/那/哪) et un nom, un <strong>classificateur (26–30)</strong> est obligatoire : <code>Nombre + Classificateur + Nom</code>.",
    "subgroups": [
      {
        "name": "Nombres cardinaux (16–25)",
        "words": [
          {
            "id": 16,
            "hanzi": "一",
            "pinyin": [
              "yī"
            ],
            "fr": "un (1)",
            "en": "one",
            "tip": "1 trait horizontal.",
            "example": {
              "zh": "我有一只猫。",
              "pinyin": "Wǒ yǒu yì zhī māo.",
              "fr": "J'ai un chat."
            }
          },
          {
            "id": 17,
            "hanzi": "二",
            "pinyin": [
              "èr"
            ],
            "fr": "deux (2)",
            "en": "two",
            "tip": "2 traits horizontaux. Utilisé pour compter et les numéros.",
            "example": {
              "zh": "二月。",
              "pinyin": "Èr yuè.",
              "fr": "Février."
            }
          },
          {
            "id": 18,
            "hanzi": "三",
            "pinyin": [
              "sān"
            ],
            "fr": "trois (3)",
            "en": "three",
            "tip": "3 traits horizontaux.",
            "example": {
              "zh": "三本书。",
              "pinyin": "Sān běn shū.",
              "fr": "Trois livres."
            }
          },
          {
            "id": 19,
            "hanzi": "四",
            "pinyin": [
              "sì"
            ],
            "fr": "quatre (4)",
            "en": "four",
            "tip": "Homophone proche de 死 (mort) -> chiffre évité.",
            "example": {
              "zh": "四个人。",
              "pinyin": "Sì gè rén.",
              "fr": "Quatre personnes."
            }
          },
          {
            "id": 20,
            "hanzi": "五",
            "pinyin": [
              "wǔ"
            ],
            "fr": "cinq (5)",
            "en": "five",
            "tip": "Forme croisée évoquant les 5 éléments.",
            "example": {
              "zh": "五岁。",
              "pinyin": "Wǔ suì.",
              "fr": "Cinq ans."
            }
          },
          {
            "id": 21,
            "hanzi": "六",
            "pinyin": [
              "liù"
            ],
            "fr": "six (6)",
            "en": "six",
            "tip": "Chiffre porte-bonheur (fluidité).",
            "example": {
              "zh": "六点。",
              "pinyin": "Liù diǎn.",
              "fr": "6 heures."
            }
          },
          {
            "id": 22,
            "hanzi": "七",
            "pinyin": [
              "qī"
            ],
            "fr": "sept (7)",
            "en": "seven",
            "tip": "Ressemble à un 7 inversé.",
            "example": {
              "zh": "七月。",
              "pinyin": "Qī yuè.",
              "fr": "Juillet."
            }
          },
          {
            "id": 23,
            "hanzi": "八",
            "pinyin": [
              "bā"
            ],
            "fr": "huit (8)",
            "en": "eight",
            "tip": "Chiffre le plus chanceux (prospérité 发).",
            "example": {
              "zh": "八点。",
              "pinyin": "Bā diǎn.",
              "fr": "8 heures."
            }
          },
          {
            "id": 24,
            "hanzi": "九",
            "pinyin": [
              "jiǔ"
            ],
            "fr": "neuf (9)",
            "en": "nine",
            "tip": "Symbole de longévité impériale.",
            "example": {
              "zh": "九月。",
              "pinyin": "Jiǔ yuè.",
              "fr": "Septembre."
            }
          },
          {
            "id": 25,
            "hanzi": "十",
            "pinyin": [
              "shí"
            ],
            "fr": "dix (10)",
            "en": "ten",
            "tip": "Une croix (+) représentant la dizaine complète.",
            "example": {
              "zh": "十个人。",
              "pinyin": "Shí gè rén.",
              "fr": "Dix personnes."
            }
          }
        ]
      },
      {
        "name": "Classificateurs & Quantificateurs (26–30)",
        "words": [
          {
            "id": 26,
            "hanzi": "个",
            "pinyin": [
              "gè"
            ],
            "fr": "classificateur général (objets, personnes)",
            "en": "(for normal objects)",
            "tip": "Le joker universel : 一个人 (une personne), 一个苹果 (une pomme).",
            "example": {
              "zh": "一个人",
              "pinyin": "yī gè rén",
              "fr": "une personne"
            }
          },
          {
            "id": 27,
            "hanzi": "岁",
            "pinyin": [
              "suì"
            ],
            "fr": "an(s) (pour l'âge)",
            "en": "(for age)",
            "tip": "S'utilise directement sans verbe 是 : 我二十岁 (J'ai 20 ans).",
            "example": {
              "zh": "我二十岁",
              "pinyin": "wǒ èrshí suì",
              "fr": "J'ai 20 ans"
            }
          },
          {
            "id": 28,
            "hanzi": "本",
            "pinyin": [
              "běn"
            ],
            "fr": "classificateur des livres / cahiers",
            "en": "(for books)",
            "tip": "Clé de l'arbre (木) + trait à la racine : 一本书 (un livre).",
            "example": {
              "zh": "这是一本书",
              "pinyin": "zhè shì yī běn shū",
              "fr": "C'est un livre"
            }
          },
          {
            "id": 29,
            "hanzi": "些",
            "pinyin": [
              "xiē"
            ],
            "fr": "quelques, certains (pluriel indéfini)",
            "en": "some",
            "tip": "S'utilise avec 一 (一些 = quelques), 这 (这些 = ces), 那 (那些 = ceux-là).",
            "example": {
              "zh": "这些书",
              "pinyin": "zhèxiē shū",
              "fr": "Ces livres"
            }
          },
          {
            "id": 30,
            "hanzi": "块",
            "pinyin": [
              "kuài"
            ],
            "fr": "morceau / unité monétaire (yuan à l'oral)",
            "en": "piece, chunk",
            "tip": "Ex: 三十块钱 (30 yuans) ou 一块蛋糕 (un morceau de gâteau).",
            "example": {
              "zh": "十块钱",
              "pinyin": "shí kuài qián",
              "fr": "10 yuans"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "adverb",
    "shortTitle": "3. Adverbes, Particules & Mots-outils",
    "title": "3. Adverbes, Conjonction, Préposition, Auxiliaires & Interjection",
    "range": "N° 31 à 43",
    "cssClass": "cat-adverb",
    "logic": "🔗 <strong>Lien logique :</strong> Les adverbes (31–36) se placent <strong>toujours AVANT le verbe ou l'adjectif</strong>. Attention : en chinois, un adjectif attribut a besoin de <code>很 (hěn)</code> comme lien neutre (ex: <code>我很好</code> = je vais bien, et non « je suis très bien »).",
    "subgroups": [
      {
        "name": "Adverbes de négation, degré et totalité (31–36)",
        "words": [
          {
            "id": 31,
            "hanzi": "不",
            "pinyin": [
              "bù"
            ],
            "fr": "ne... pas / non (présent, futur, habitude)",
            "en": "no",
            "tip": "Devient bú (2e ton) devant un 4e ton : 不是 (bú shì).",
            "example": {
              "zh": "我不是医生。",
              "pinyin": "Wǒ bú shì yīshēng.",
              "fr": "Je ne suis pas médecin."
            }
          },
          {
            "id": 32,
            "hanzi": "没",
            "pinyin": [
              "méi"
            ],
            "fr": "ne... pas (pour 有 yǒu et actions passées)",
            "en": "no",
            "tip": "On dit toujours 没有 (méiyǒu), JAMAIS 不有 !",
            "example": {
              "zh": "我没有猫。",
              "pinyin": "Wǒ méiyǒu māo.",
              "fr": "Je n'ai pas de chat."
            }
          },
          {
            "id": 33,
            "hanzi": "很",
            "pinyin": [
              "hěn"
            ],
            "fr": "très / lien grammatical devant adjectif",
            "en": "quite, very",
            "tip": "他很高 = Il est grand (neutralise la comparaison).",
            "example": {
              "zh": "天气很好。",
              "pinyin": "Tiānqì hěn hǎo.",
              "fr": "Le temps est beau."
            }
          },
          {
            "id": 34,
            "hanzi": "太",
            "pinyin": [
              "tài"
            ],
            "fr": "trop / extrêmement",
            "en": "too",
            "tip": "Souvent suivi de 了 : 太好了！(Tài hǎo le! - C'est super !)",
            "example": {
              "zh": "太好了！",
              "pinyin": "Tài hǎo le!",
              "fr": "C'est super !"
            }
          },
          {
            "id": 35,
            "hanzi": "都",
            "pinyin": [
              "dōu"
            ],
            "fr": "tous / tout (totalité)",
            "en": "all",
            "tip": "Se place toujours APRÈS le sujet pluriel et AVANT le verbe : 我们都是学生.",
            "example": {
              "zh": "我们都是中国人。",
              "pinyin": "Wǒmen dōu shì Zhōngguórén.",
              "fr": "Nous sommes tous Chinois."
            }
          },
          {
            "id": 36,
            "hanzi": "一点儿",
            "pinyin": [
              "yī",
              "diǎnr"
            ],
            "fr": "un peu / un petit peu",
            "en": "a little bit",
            "tip": "Se place APRÈS un verbe ou un adjectif : 大一点儿 (un peu plus grand).",
            "example": {
              "zh": "吃一点儿。",
              "pinyin": "Chī yīdiǎnr.",
              "fr": "Manger un petit peu."
            }
          }
        ]
      },
      {
        "name": "Mots de liaison, Auxiliaires & Interjection (37–43)",
        "words": [
          {
            "id": 37,
            "hanzi": "和",
            "pinyin": [
              "hé"
            ],
            "fr": "et (relie uniquement deux noms/pronoms)",
            "en": "and",
            "tip": "⚠️ Ne relie JAMAIS deux verbes ou deux phrases !",
            "example": {
              "zh": "爸爸和妈妈",
              "pinyin": "bàba hé māma",
              "fr": "Papa et maman"
            }
          },
          {
            "id": 38,
            "hanzi": "在",
            "pinyin": [
              "zài"
            ],
            "fr": "à, dans, en (préposition de lieu / être à)",
            "en": "in, at",
            "tip": "我在家 (Je suis à la maison) / 我在家吃饭 (Je mange à la maison).",
            "example": {
              "zh": "我在学校",
              "pinyin": "wǒ zài xuéxiào",
              "fr": "Je suis à l'école"
            }
          },
          {
            "id": 39,
            "hanzi": "的",
            "pinyin": [
              "de"
            ],
            "fr": "particule de possession ou de détermination",
            "en": "(auxiliary)",
            "tip": "Possesseur + 的 + Possédé : 妈妈的衣服 (les vêtements de maman).",
            "example": {
              "zh": "我的书",
              "pinyin": "wǒ de shū",
              "fr": "Mon livre"
            }
          },
          {
            "id": 40,
            "hanzi": "了",
            "pinyin": [
              "le"
            ],
            "fr": "particule d'accomplissement / changement",
            "en": "(auxiliary)",
            "tip": "Indique une action terminée ou une nouvelle situation (下雨了 = il s'est mis à pleuvoir).",
            "example": {
              "zh": "下雨了",
              "pinyin": "xiàyǔ le",
              "fr": "Il pleut / Il s'est mis à pleuvoir"
            }
          },
          {
            "id": 41,
            "hanzi": "吗",
            "pinyin": [
              "ma"
            ],
            "fr": "particule interrogative (question fermée)",
            "en": "(auxiliary)",
            "tip": "Transforme n'importe quelle affirmation en question oui/non en fin de phrase.",
            "example": {
              "zh": "你是中国人吗？",
              "pinyin": "nǐ shì Zhōngguórén ma?",
              "fr": "Es-tu Chinois ?"
            }
          },
          {
            "id": 42,
            "hanzi": "呢",
            "pinyin": [
              "ne"
            ],
            "fr": "particule de rebond (« et toi ? ») / localisation",
            "en": "(auxiliary)",
            "tip": "我很好，你呢？(Je vais bien, et toi ?) / 我的猫呢？(Où est mon chat ?)",
            "example": {
              "zh": "你呢？",
              "pinyin": "nǐ ne?",
              "fr": "Et toi ?"
            }
          },
          {
            "id": 43,
            "hanzi": "喂",
            "pinyin": [
              "wèi"
            ],
            "fr": "allô (au téléphone) / hé !",
            "en": "hello",
            "tip": "Mot d'ouverture standard pour décrocher le téléphone.",
            "example": {
              "zh": "喂，你好！",
              "pinyin": "wèi, nǐ hǎo!",
              "fr": "Allô, bonjour !"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "noun",
    "shortTitle": "4. Noms par thèmes",
    "title": "4. Noms (Organisés en 6 Familles Thématiques Logiques)",
    "range": "N° 44 à 105",
    "cssClass": "cat-noun",
    "logic": "🔗 <strong>Lien logique :</strong> Les noms chinois sont invariables (pas de genre masculin/féminin, pas de pluriel). Repérez les <strong>radicaux/morphèmes récurrents</strong> : <code>天</code> (jour/ciel), <code>午</code> (midi), <code>电</code> (électricité : télé, ordi, cinéma), <code>学</code> (étudier : école, élève, camarade).",
    "subgroups": [
      {
        "name": "A. Lieux & Positions Spatiales (44–55)",
        "words": [
          {
            "id": 44,
            "hanzi": "家",
            "pinyin": [
              "jiā"
            ],
            "fr": "maison, foyer, famille",
            "en": "home",
            "tip": "Un cochon (豕) sous un toit (宀) = la prospérité du foyer.",
            "example": {
              "zh": "我回家。",
              "pinyin": "Wǒ huí jiā.",
              "fr": "Je rentre à la maison."
            }
          },
          {
            "id": 45,
            "hanzi": "学校",
            "pinyin": [
              "xué",
              "xiào"
            ],
            "fr": "école",
            "en": "school",
            "tip": "学 (étudier) + 校 (établissement).",
            "example": {
              "zh": "去学校。",
              "pinyin": "Qù xuéxiào.",
              "fr": "Aller à l'école."
            }
          },
          {
            "id": 46,
            "hanzi": "饭店",
            "pinyin": [
              "fàn",
              "diàn"
            ],
            "fr": "restaurant (ou hôtel)",
            "en": "restaurant",
            "tip": "饭 (repas/riz) + 店 (boutique/établissement).",
            "example": {
              "zh": "在饭店吃饭。",
              "pinyin": "Zài fàndiàn chīfàn.",
              "fr": "Manger au restaurant."
            }
          },
          {
            "id": 47,
            "hanzi": "商店",
            "pinyin": [
              "shāng",
              "diàn"
            ],
            "fr": "magasin, boutique",
            "en": "store",
            "tip": "商 (commerce) + 店 (boutique).",
            "example": {
              "zh": "去商店买东西。",
              "pinyin": "Qù shāngdiàn mǎi dōngxi.",
              "fr": "Aller au magasin faire des achats."
            }
          },
          {
            "id": 48,
            "hanzi": "医院",
            "pinyin": [
              "yī",
              "yuàn"
            ],
            "fr": "hôpital",
            "en": "hospital",
            "tip": "医 (médecine) + 院 (cour/institution).",
            "example": {
              "zh": "爸爸在医院。",
              "pinyin": "Bàba zài yīyuàn.",
              "fr": "Papa est à l'hôpital."
            }
          },
          {
            "id": 49,
            "hanzi": "中国",
            "pinyin": [
              "Zhōng",
              "guó"
            ],
            "fr": "Chine",
            "en": "China",
            "tip": "中 (milieu/centre) + 国 (pays) = « Pays du Milieu ».",
            "example": {
              "zh": "我在中国。",
              "pinyin": "Wǒ zài Zhōngguó.",
              "fr": "Je suis en Chine."
            }
          },
          {
            "id": 50,
            "hanzi": "北京",
            "pinyin": [
              "Běi",
              "jīng"
            ],
            "fr": "Pékin",
            "en": "Beijing",
            "tip": "北 (nord) + 京 (capitale) = « Capitale du Nord ».",
            "example": {
              "zh": "我住在北京。",
              "pinyin": "Wǒ zhù zài Běijīng.",
              "fr": "J'habite à Pékin."
            }
          },
          {
            "id": 51,
            "hanzi": "上",
            "pinyin": [
              "shàng"
            ],
            "fr": "haut, sur, dessus (ou précédent)",
            "en": "up",
            "tip": "Trait pointant vers le haut. Ex: 上个月 (le mois dernier).",
            "example": {
              "zh": "桌子上面。",
              "pinyin": "Zhuōzi shàngmiàn.",
              "fr": "Sur la table."
            }
          },
          {
            "id": 52,
            "hanzi": "下",
            "pinyin": [
              "xià"
            ],
            "fr": "bas, sous, dessous (ou suivant)",
            "en": "down",
            "tip": "Trait pointant vers le bas. Ex: 下个星期 (la semaine prochaine).",
            "example": {
              "zh": "椅子下面。",
              "pinyin": "Yǐzi xiàmiàn.",
              "fr": "Sous la chaise."
            }
          },
          {
            "id": 53,
            "hanzi": "前面",
            "pinyin": [
              "qián",
              "miàn"
            ],
            "fr": "devant, avant",
            "en": "front",
            "tip": "前 (avant) + 面 (face/côté).",
            "example": {
              "zh": "饭店前面。",
              "pinyin": "Fàndiàn qiánmiàn.",
              "fr": "Devant le restaurant."
            }
          },
          {
            "id": 54,
            "hanzi": "后面",
            "pinyin": [
              "hòu",
              "miàn"
            ],
            "fr": "derrière, arrière",
            "en": "behind",
            "tip": "后 (arrière) + 面 (face/côté).",
            "example": {
              "zh": "椅子后面。",
              "pinyin": "Yǐzi hòumiàn.",
              "fr": "Derrière la chaise."
            }
          },
          {
            "id": 55,
            "hanzi": "里面",
            "pinyin": [
              "lǐ",
              "miàn"
            ],
            "fr": "dedans, à l'intérieur",
            "en": "inside",
            "tip": "里 (champ 田) posé sur 土 (terre) : l'intérieur. Se dit 里 ou 里面.",
            "example": {
              "zh": "里面有人。",
              "pinyin": "Lǐmiàn yǒu rén.",
              "fr": "Il y a du monde à l'intérieur."
            }
          }
        ]
      },
      {
        "name": "B. Repères Temporels & Calendrier (56–69)",
        "words": [
          {
            "id": 56,
            "hanzi": "今天",
            "pinyin": [
              "jīn",
              "tiān"
            ],
            "fr": "aujourd'hui",
            "en": "today",
            "tip": "今 (présent) + 天 (jour).",
            "example": {
              "zh": "今天星期三。",
              "pinyin": "Jīntiān xīngqīsān.",
              "fr": "Aujourd'hui, c'est mercredi."
            }
          },
          {
            "id": 57,
            "hanzi": "明天",
            "pinyin": [
              "míng",
              "tiān"
            ],
            "fr": "demain",
            "en": "tomorrow",
            "tip": "明 (lumineux : soleil 日 + lune 月) + 天 (jour).",
            "example": {
              "zh": "明天去学校。",
              "pinyin": "Míngtiān qù xuéxiào.",
              "fr": "Demain, aller à l'école."
            }
          },
          {
            "id": 58,
            "hanzi": "昨天",
            "pinyin": [
              "zuó",
              "tiān"
            ],
            "fr": "hier",
            "en": "yesterday",
            "tip": "昨 (passé) + 天 (jour).",
            "example": {
              "zh": "昨天很冷。",
              "pinyin": "Zuótiān hěn lěng.",
              "fr": "Hier il faisait froid."
            }
          },
          {
            "id": 59,
            "hanzi": "上午",
            "pinyin": [
              "shàng",
              "wǔ"
            ],
            "fr": "matin (avant midi)",
            "en": "morning",
            "tip": "上 (avant/haut) + 午 (midi).",
            "example": {
              "zh": "上午八点。",
              "pinyin": "Shàngwǔ bā diǎn.",
              "fr": "8 heures du matin."
            }
          },
          {
            "id": 60,
            "hanzi": "中午",
            "pinyin": [
              "zhōng",
              "wǔ"
            ],
            "fr": "midi",
            "en": "noon",
            "tip": "中 (milieu) + 午 (midi).",
            "example": {
              "zh": "中午吃米饭。",
              "pinyin": "Zhōngwǔ chī mǐfàn.",
              "fr": "Manger du riz à midi."
            }
          },
          {
            "id": 61,
            "hanzi": "下午",
            "pinyin": [
              "xià",
              "wǔ"
            ],
            "fr": "après-midi",
            "en": "afternoon",
            "tip": "下 (après/bas) + 午 (midi).",
            "example": {
              "zh": "下午三点。",
              "pinyin": "Xiàwǔ sān diǎn.",
              "fr": "15 heures."
            }
          },
          {
            "id": 62,
            "hanzi": "年",
            "pinyin": [
              "nián"
            ],
            "fr": "année, an",
            "en": "year",
            "tip": "S'énonce chiffre par chiffre : 二〇二六年.",
            "example": {
              "zh": "二〇二六年。",
              "pinyin": "èr líng èr liù nián",
              "fr": "Année 2026"
            }
          },
          {
            "id": 63,
            "hanzi": "月",
            "pinyin": [
              "yuè"
            ],
            "fr": "mois (et lune)",
            "en": "month",
            "tip": "Nombre + 月 = nom du mois (一月 = janvier, 十二月 = décembre).",
            "example": {
              "zh": "九月十号。",
              "pinyin": "Jiǔ yuè shí hào.",
              "fr": "10 septembre."
            }
          },
          {
            "id": 64,
            "hanzi": "号",
            "pinyin": [
              "hào"
            ],
            "fr": "jour du mois / numéro",
            "en": "number/date",
            "tip": "Nombre + 号 = quantième du mois à l'oral (5号 = le 5).",
            "example": {
              "zh": "十号。",
              "pinyin": "Shí hào.",
              "fr": "Le 10."
            }
          },
          {
            "id": 65,
            "hanzi": "星期",
            "pinyin": [
              "xīng",
              "qī"
            ],
            "fr": "semaine",
            "en": "week",
            "tip": "星期 + 1 à 6 = lundi à samedi ; 星期天/日 = dimanche.",
            "example": {
              "zh": "星期三。",
              "pinyin": "Xīngqīsān.",
              "fr": "Mercredi."
            }
          },
          {
            "id": 66,
            "hanzi": "点",
            "pinyin": [
              "diǎn"
            ],
            "fr": "heure (pile)",
            "en": "o'clock",
            "tip": "三点 = 3 heures.",
            "example": {
              "zh": "三点。",
              "pinyin": "Sān diǎn.",
              "fr": "3 heures."
            }
          },
          {
            "id": 67,
            "hanzi": "分钟",
            "pinyin": [
              "fēn",
              "zhōng"
            ],
            "fr": "minute (durée ou précision)",
            "en": "minute",
            "tip": "Ex: 三点十分(钟) = 3h10.",
            "example": {
              "zh": "十分。",
              "pinyin": "Shí fēn.",
              "fr": "10 minutes."
            }
          },
          {
            "id": 68,
            "hanzi": "现在",
            "pinyin": [
              "xiàn",
              "zài"
            ],
            "fr": "maintenant",
            "en": "now",
            "tip": "现在几点？(Quelle heure est-il maintenant ?)",
            "example": {
              "zh": "现在几点？",
              "pinyin": "Xiànzài jǐ diǎn?",
              "fr": "Quelle heure est-il ?"
            }
          },
          {
            "id": 69,
            "hanzi": "时候",
            "pinyin": [
              "shí",
              "hou"
            ],
            "fr": "moment, temps (quand)",
            "en": "time",
            "tip": "什么时候？(Quand ?) / ...的时候 (au moment où...).",
            "example": {
              "zh": "吃饭的时候。",
              "pinyin": "Chīfàn de shíhou.",
              "fr": "Pendant le repas."
            }
          }
        ]
      },
      {
        "name": "C. Famille, Métiers & Titres de civilité (70–80)",
        "words": [
          {
            "id": 70,
            "hanzi": "爸爸",
            "pinyin": [
              "bà",
              "ba"
            ],
            "fr": "papa, père",
            "en": "father",
            "tip": "Redoublement affectueux avec 2e syllabe au ton neutre.",
            "example": {
              "zh": "我爸爸是医生。",
              "pinyin": "Wǒ bàba shì yīshēng.",
              "fr": "Mon père est médecin."
            }
          },
          {
            "id": 71,
            "hanzi": "妈妈",
            "pinyin": [
              "mā",
              "ma"
            ],
            "fr": "maman, mère",
            "en": "mother",
            "tip": "Clé de la femme (女) + phonétique 马 (mǎ).",
            "example": {
              "zh": "我妈妈是老师。",
              "pinyin": "Wǒ māma shì lǎoshī.",
              "fr": "Ma mère est professeure."
            }
          },
          {
            "id": 72,
            "hanzi": "儿子",
            "pinyin": [
              "ér",
              "zi"
            ],
            "fr": "fils",
            "en": "son",
            "tip": "儿 (enfant) + 子 (suffixe nominal).",
            "example": {
              "zh": "他是我的儿子。",
              "pinyin": "Tā shì wǒ de érzi.",
              "fr": "C'est mon fils."
            }
          },
          {
            "id": 73,
            "hanzi": "女儿",
            "pinyin": [
              "nǚ",
              "ér"
            ],
            "fr": "fille (enfant)",
            "en": "daughter",
            "tip": "女 (femme) + 儿 (enfant).",
            "example": {
              "zh": "她是我的女儿。",
              "pinyin": "Tā shì wǒ de nǚ'ér.",
              "fr": "C'est ma fille."
            }
          },
          {
            "id": 74,
            "hanzi": "老师",
            "pinyin": [
              "lǎo",
              "shī"
            ],
            "fr": "professeur, enseignant",
            "en": "teacher",
            "tip": "老 (vénérable) + 师 (maître). Titre très respectueux.",
            "example": {
              "zh": "老师好！",
              "pinyin": "Lǎoshī hǎo!",
              "fr": "Bonjour professeur !"
            }
          },
          {
            "id": 75,
            "hanzi": "学生",
            "pinyin": [
              "xué",
              "sheng"
            ],
            "fr": "étudiant, élève",
            "en": "student",
            "tip": "学 (étudier) + 生 (personne/vie).",
            "example": {
              "zh": "我们是学生。",
              "pinyin": "Wǒmen shì xuésheng.",
              "fr": "Nous sommes étudiants."
            }
          },
          {
            "id": 76,
            "hanzi": "同学",
            "pinyin": [
              "tóng",
              "xué"
            ],
            "fr": "camarade de classe",
            "en": "classmate",
            "tip": "同 (même) + 学 (étude).",
            "example": {
              "zh": "我的新同学。",
              "pinyin": "Wǒ de xīn tóngxué.",
              "fr": "Mon nouveau camarade."
            }
          },
          {
            "id": 77,
            "hanzi": "朋友",
            "pinyin": [
              "péng",
              "you"
            ],
            "fr": "ami(e)",
            "en": "friend",
            "tip": "好朋友 = bon ami.",
            "example": {
              "zh": "他是我的好朋友。",
              "pinyin": "Tā shì wǒ de péngyou.",
              "fr": "C'est mon ami."
            }
          },
          {
            "id": 78,
            "hanzi": "医生",
            "pinyin": [
              "yī",
              "shēng"
            ],
            "fr": "médecin, docteur",
            "en": "doctor",
            "tip": "医 (médecine) + 生 (professionnel).",
            "example": {
              "zh": "医生在医院。",
              "pinyin": "Yīshēng zài yīyuàn.",
              "fr": "Le médecin est à l'hôpital."
            }
          },
          {
            "id": 79,
            "hanzi": "先生",
            "pinyin": [
              "xiān",
              "sheng"
            ],
            "fr": "Monsieur (ou mari)",
            "en": "sir",
            "tip": "Nom de famille + 先生 : 王先生 (Monsieur Wang).",
            "example": {
              "zh": "王先生。",
              "pinyin": "Wáng xiānsheng.",
              "fr": "Monsieur Wang."
            }
          },
          {
            "id": 80,
            "hanzi": "小姐",
            "pinyin": [
              "xiǎo",
              "jiě"
            ],
            "fr": "Mademoiselle",
            "en": "Miss",
            "tip": "Nom de famille + 小姐 : 李小姐 (Mademoiselle Li).",
            "example": {
              "zh": "李小姐。",
              "pinyin": "Lǐ xiǎojiě.",
              "fr": "Mademoiselle Li."
            }
          }
        ]
      },
      {
        "name": "D. Nourriture, Boissons & Objets du quotidien (81–89)",
        "words": [
          {
            "id": 81,
            "hanzi": "衣服",
            "pinyin": [
              "yī",
              "fu"
            ],
            "fr": "vêtement(s)",
            "en": "cloth",
            "tip": "Classificateur : 一件衣服 (un vêtement).",
            "example": {
              "zh": "买衣服。",
              "pinyin": "Mǎi yīfu.",
              "fr": "Acheter des vêtements."
            }
          },
          {
            "id": 82,
            "hanzi": "水",
            "pinyin": [
              "shuǐ"
            ],
            "fr": "eau",
            "en": "water",
            "tip": "Pictogramme d'un cours d'eau.",
            "example": {
              "zh": "喝水。",
              "pinyin": "Hē shuǐ.",
              "fr": "Boire de l'eau."
            }
          },
          {
            "id": 83,
            "hanzi": "菜",
            "pinyin": [
              "cài"
            ],
            "fr": "plat cuisiné, légume",
            "en": "dish",
            "tip": "中国菜 = cuisine chinoise / plats chinois.",
            "example": {
              "zh": "吃中国菜。",
              "pinyin": "Chī Zhōngguó cài.",
              "fr": "Manger chinois."
            }
          },
          {
            "id": 84,
            "hanzi": "米饭",
            "pinyin": [
              "mǐ",
              "fàn"
            ],
            "fr": "riz cuit",
            "en": "rice",
            "tip": "米 (grain de riz) + 饭 (repas).",
            "example": {
              "zh": "吃米饭。",
              "pinyin": "Chī mǐfàn.",
              "fr": "Manger du riz."
            }
          },
          {
            "id": 85,
            "hanzi": "水果",
            "pinyin": [
              "shuǐ",
              "guǒ"
            ],
            "fr": "fruit(s)",
            "en": "fruit",
            "tip": "水 (eau/juteux) + 果 (fruit).",
            "example": {
              "zh": "吃水果。",
              "pinyin": "Chī shuǐguǒ.",
              "fr": "Manger des fruits."
            }
          },
          {
            "id": 86,
            "hanzi": "苹果",
            "pinyin": [
              "píng",
              "guǒ"
            ],
            "fr": "pomme",
            "en": "apple",
            "tip": "Clé de l'herbe/plante (艹) en haut.",
            "example": {
              "zh": "喜欢吃苹果。",
              "pinyin": "Xǐhuan chī píngguǒ.",
              "fr": "Aimer manger des pommes."
            }
          },
          {
            "id": 87,
            "hanzi": "茶",
            "pinyin": [
              "chá"
            ],
            "fr": "thé",
            "en": "tea",
            "tip": "喝茶 = boire du thé.",
            "example": {
              "zh": "喝茶。",
              "pinyin": "Hē chá.",
              "fr": "Boire du thé."
            }
          },
          {
            "id": 88,
            "hanzi": "杯子",
            "pinyin": [
              "bēi",
              "zi"
            ],
            "fr": "tasse, verre, gobelet",
            "en": "cup",
            "tip": "Clé du bois (木) + 子.",
            "example": {
              "zh": "桌子上有杯子。",
              "pinyin": "Zhuōzi shàng yǒu bēizi.",
              "fr": "Il y a une tasse sur la table."
            }
          },
          {
            "id": 89,
            "hanzi": "钱",
            "pinyin": [
              "qián"
            ],
            "fr": "argent (monnaie)",
            "en": "money",
            "tip": "Clé du métal/or (钅) à gauche. 多少钱？(Combien ça coûte ?)",
            "example": {
              "zh": "多少钱？",
              "pinyin": "Duōshǎo qián?",
              "fr": "Combien ça coûte ?"
            }
          }
        ]
      },
      {
        "name": "E. Transports, Électronique, Météo & Animaux (90–97)",
        "words": [
          {
            "id": 90,
            "hanzi": "飞机",
            "pinyin": [
              "fēi",
              "jī"
            ],
            "fr": "avion",
            "en": "airplane",
            "tip": "飞 (voler) + 机 (machine).",
            "example": {
              "zh": "坐飞机去北京。",
              "pinyin": "Zuò fēijī qù Běijīng.",
              "fr": "Prendre l'avion pour aller à Pékin."
            }
          },
          {
            "id": 91,
            "hanzi": "出租车",
            "pinyin": [
              "chū",
              "zū",
              "chē"
            ],
            "fr": "taxi",
            "en": "taxi",
            "tip": "出租 (louer) + 车 (véhicule).",
            "example": {
              "zh": "坐出租车。",
              "pinyin": "Zuò chūzūchē.",
              "fr": "Prendre le taxi."
            }
          },
          {
            "id": 92,
            "hanzi": "电视",
            "pinyin": [
              "diàn",
              "shì"
            ],
            "fr": "télévision",
            "en": "television",
            "tip": "电 (électricité) + 视 (regarder).",
            "example": {
              "zh": "看电视。",
              "pinyin": "Kàn diànshì.",
              "fr": "Regarder la télévision."
            }
          },
          {
            "id": 93,
            "hanzi": "电脑",
            "pinyin": [
              "diàn",
              "nǎo"
            ],
            "fr": "ordinateur",
            "en": "computer",
            "tip": "电 (électricité) + 脑 (cerveau) = « cerveau électrique ».",
            "example": {
              "zh": "椅子后面有电脑。",
              "pinyin": "Yǐzi hòumiàn yǒu diànnǎo.",
              "fr": "Il y a un ordinateur derrière la chaise."
            }
          },
          {
            "id": 94,
            "hanzi": "电影",
            "pinyin": [
              "diàn",
              "yǐng"
            ],
            "fr": "film, cinéma",
            "en": "movie",
            "tip": "电 (électricité) + 影 (ombre/image).",
            "example": {
              "zh": "看电影。",
              "pinyin": "Kàn diànyǐng.",
              "fr": "Regarder un film."
            }
          },
          {
            "id": 95,
            "hanzi": "天气",
            "pinyin": [
              "tiān",
              "qì"
            ],
            "fr": "temps (météo)",
            "en": "weather",
            "tip": "天 (ciel) + 气 (air/souffle).",
            "example": {
              "zh": "今天天气很好。",
              "pinyin": "Jīntiān tiānqì hěn hǎo.",
              "fr": "Le temps est magnifique aujourd'hui."
            }
          },
          {
            "id": 96,
            "hanzi": "猫",
            "pinyin": [
              "māo"
            ],
            "fr": "chat",
            "en": "cat",
            "tip": "Clé des animaux (犭) + phonétique 苗 (miáo ~ miaou !).",
            "example": {
              "zh": "我有一只小猫。",
              "pinyin": "Wǒ yǒu yì zhī xiǎo māo.",
              "fr": "J'ai un petit chat."
            }
          },
          {
            "id": 97,
            "hanzi": "狗",
            "pinyin": [
              "gǒu"
            ],
            "fr": "chien",
            "en": "dog",
            "tip": "Clé des animaux (犭) + 句.",
            "example": {
              "zh": "我有一只大狗。",
              "pinyin": "Wǒ yǒu yì zhī dà gǒu.",
              "fr": "J'ai un grand chien."
            }
          }
        ]
      },
      {
        "name": "F. Notions générales, Études & Mobilier (98–105)",
        "words": [
          {
            "id": 98,
            "hanzi": "东西",
            "pinyin": [
              "dōng",
              "xi"
            ],
            "fr": "chose, objet, truc",
            "en": "thing",
            "tip": "东 (est) + 西 (ouest) = tout ce qui existe entre l'est et l'ouest.",
            "example": {
              "zh": "买东西。",
              "pinyin": "Mǎi dōngxi.",
              "fr": "Faire des achats."
            }
          },
          {
            "id": 99,
            "hanzi": "人",
            "pinyin": [
              "rén"
            ],
            "fr": "personne, être humain",
            "en": "person",
            "tip": "Pictogramme d'un humain marchant sur deux jambes.",
            "example": {
              "zh": "里面有很多人。",
              "pinyin": "Lǐmiàn yǒu hěn duō rén.",
              "fr": "Il y a beaucoup de monde à l'intérieur."
            }
          },
          {
            "id": 100,
            "hanzi": "名字",
            "pinyin": [
              "míng",
              "zi"
            ],
            "fr": "nom, prénom",
            "en": "name",
            "tip": "你叫什么名字？(Comment t'appelles-tu ?)",
            "example": {
              "zh": "我的名字叫王明。",
              "pinyin": "Wǒ de míngzi jiào Wáng Míng.",
              "fr": "Je m'appelle Wang Ming."
            }
          },
          {
            "id": 101,
            "hanzi": "书",
            "pinyin": [
              "shū"
            ],
            "fr": "livre",
            "en": "book",
            "tip": "Classificateur : 本 (一本书).",
            "example": {
              "zh": "看三本书。",
              "pinyin": "Kàn sān běn shū.",
              "fr": "Lire trois livres."
            }
          },
          {
            "id": 102,
            "hanzi": "汉语",
            "pinyin": [
              "Hàn",
              "yǔ"
            ],
            "fr": "langue chinoise (mandarin)",
            "en": "Mandarin Chinese",
            "tip": "汉 (ethnie Han) + 语 (langue).",
            "example": {
              "zh": "学习汉语。",
              "pinyin": "Xuéxí Hànyǔ.",
              "fr": "Étudier le chinois."
            }
          },
          {
            "id": 103,
            "hanzi": "字",
            "pinyin": [
              "zì"
            ],
            "fr": "caractère chinois, mot écrit",
            "en": "character",
            "tip": "汉字 = caractère chinois. 写字 = écrire des caractères.",
            "example": {
              "zh": "写汉字。",
              "pinyin": "Xiě Hànzì.",
              "fr": "Écrire des caractères chinois."
            }
          },
          {
            "id": 104,
            "hanzi": "桌子",
            "pinyin": [
              "zhuō",
              "zi"
            ],
            "fr": "table, bureau",
            "en": "desk",
            "tip": "Clé du bois (木) en bas.",
            "example": {
              "zh": "桌子上面有杯子。",
              "pinyin": "Zhuōzi shàng yǒu bēizi.",
              "fr": "Il y a une tasse sur la table."
            }
          },
          {
            "id": 105,
            "hanzi": "椅子",
            "pinyin": [
              "yǐ",
              "zi"
            ],
            "fr": "chaise",
            "en": "chair",
            "tip": "Clé du bois (木) à gauche.",
            "example": {
              "zh": "椅子后面。",
              "pinyin": "Yǐzi hòumiàn.",
              "fr": "Derrière la chaise."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "verb",
    "shortTitle": "5. Verbes & Formules de politesse",
    "title": "5. Verbes & Expressions Verbales de Politesse",
    "range": "N° 106 à 141",
    "cssClass": "cat-verb",
    "logic": "🔗 <strong>Lien logique :</strong> Aucune conjugaison en chinois ! Le verbe reste identique à toutes les personnes et à tous les temps. On exprime le temps par les repères temporels (56–69) ou la particule <code>了</code>. Notez la différence entre <code>会</code> (savoir-faire appris) et <code>能</code> (possibilité physique/permission).",
    "subgroups": [
      {
        "name": "A. Formules de politesse & Interaction sociale (106–111)",
        "words": [
          {
            "id": 106,
            "hanzi": "谢谢",
            "pinyin": [
              "xiè",
              "xie"
            ],
            "fr": "merci, remercier",
            "en": "thank",
            "tip": "Réponse associée : 不客气 (107).",
            "example": {
              "zh": "谢谢你！",
              "pinyin": "Xièxie nǐ!",
              "fr": "Merci !"
            }
          },
          {
            "id": 107,
            "hanzi": "不客气",
            "pinyin": [
              "bú",
              "kè",
              "qi"
            ],
            "fr": "de rien, je vous en prie",
            "en": "you are welcome",
            "tip": "Littéralement : « ne soyez pas cérémonieux ».",
            "example": {
              "zh": "不客气。",
              "pinyin": "Bú kèqi.",
              "fr": "De rien."
            }
          },
          {
            "id": 108,
            "hanzi": "再见",
            "pinyin": [
              "zài",
              "jiàn"
            ],
            "fr": "au revoir",
            "en": "good-bye",
            "tip": "再 (de nouveau) + 见 (voir) = « à se revoir ».",
            "example": {
              "zh": "老师，再见！",
              "pinyin": "Lǎoshī, zàijiàn!",
              "fr": "Au revoir professeur !"
            }
          },
          {
            "id": 109,
            "hanzi": "请",
            "pinyin": [
              "qǐng"
            ],
            "fr": "s'il vous plaît / inviter",
            "en": "please",
            "tip": "En tête de phrase pour politesse : 请坐 (Asseyez-vous svp).",
            "example": {
              "zh": "请坐。",
              "pinyin": "Qǐng zuò.",
              "fr": "Asseyez-vous s'il vous plaît."
            }
          },
          {
            "id": 110,
            "hanzi": "对不起",
            "pinyin": [
              "duì",
              "bu",
              "qǐ"
            ],
            "fr": "pardon, désolé",
            "en": "sorry",
            "tip": "Réponse associée : 没关系 (111).",
            "example": {
              "zh": "对不起！",
              "pinyin": "Duìbuqǐ!",
              "fr": "Désolé !"
            }
          },
          {
            "id": 111,
            "hanzi": "没关系",
            "pinyin": [
              "méi",
              "guān",
              "xi"
            ],
            "fr": "ce n'est pas grave, il n'y a pas de quoi",
            "en": "It doesn't matter",
            "tip": "Littéralement : « pas de conséquence/relation ».",
            "example": {
              "zh": "没关系。",
              "pinyin": "Méi guānxi.",
              "fr": "Ce n'est pas grave."
            }
          }
        ]
      },
      {
        "name": "B. Verbes d'état, Perception & Communication (112–120)",
        "words": [
          {
            "id": 112,
            "hanzi": "是",
            "pinyin": [
              "shì"
            ],
            "fr": "être (relie deux noms)",
            "en": "be (am, is, are)",
            "tip": "⚠️ Jamais devant un adjectif seul ! Ex: 我是老师 (Je suis prof).",
            "example": {
              "zh": "我是中国人。",
              "pinyin": "Wǒ shì Zhōngguórén.",
              "fr": "Je suis Chinois."
            }
          },
          {
            "id": 113,
            "hanzi": "有",
            "pinyin": [
              "yǒu"
            ],
            "fr": "avoir, posséder / il y a",
            "en": "have",
            "tip": "Négation unique : 没有 (méiyǒu).",
            "example": {
              "zh": "我有一只猫。",
              "pinyin": "Wǒ yǒu yì zhī māo.",
              "fr": "J'ai un chat."
            }
          },
          {
            "id": 114,
            "hanzi": "看",
            "pinyin": [
              "kàn"
            ],
            "fr": "regarder, voir, lire (un livre/film)",
            "en": "look",
            "tip": "看书 (lire un livre), 看电影 (regarder un film).",
            "example": {
              "zh": "看书。",
              "pinyin": "Kàn shū.",
              "fr": "Lire un livre."
            }
          },
          {
            "id": 115,
            "hanzi": "听",
            "pinyin": [
              "tīng"
            ],
            "fr": "écouter",
            "en": "listen",
            "tip": "Clé de la bouche (口) à gauche.",
            "example": {
              "zh": "听老师说话。",
              "pinyin": "Tīng lǎoshī shuōhuà.",
              "fr": "Écouter le professeur parler."
            }
          },
          {
            "id": 116,
            "hanzi": "说",
            "pinyin": [
              "shuō"
            ],
            "fr": "parler, dire",
            "en": "speak",
            "tip": "Clé de la parole (讠). 说汉语 (parler chinois).",
            "example": {
              "zh": "说汉语。",
              "pinyin": "Shuō Hànyǔ.",
              "fr": "Parler chinois."
            }
          },
          {
            "id": 117,
            "hanzi": "读",
            "pinyin": [
              "dú"
            ],
            "fr": "lire (à voix haute / étudier)",
            "en": "read",
            "tip": "Clé de la parole (讠) + 卖.",
            "example": {
              "zh": "读汉字。",
              "pinyin": "Dú Hànzì.",
              "fr": "Lire des caractères."
            }
          },
          {
            "id": 118,
            "hanzi": "写",
            "pinyin": [
              "xiě"
            ],
            "fr": "écrire",
            "en": "write",
            "tip": "写汉字 (écrire des caractères chinois).",
            "example": {
              "zh": "写字。",
              "pinyin": "Xiě zì.",
              "fr": "Écrire des caractères."
            }
          },
          {
            "id": 119,
            "hanzi": "看见",
            "pinyin": [
              "kàn",
              "jiàn"
            ],
            "fr": "voir, apercevoir (résultat visuel)",
            "en": "see",
            "tip": "看 (regarder) + 见 (percevoir) = action réussie.",
            "example": {
              "zh": "我看见他。",
              "pinyin": "Wǒ kànjiàn tā.",
              "fr": "Je l'ai aperçu."
            }
          },
          {
            "id": 120,
            "hanzi": "叫",
            "pinyin": [
              "jiào"
            ],
            "fr": "s'appeler, appeler",
            "en": "call",
            "tip": "我叫... (Je m'appelle...).",
            "example": {
              "zh": "我叫王明。",
              "pinyin": "Wǒ jiào Wáng Míng.",
              "fr": "Je m'appelle Wang Ming."
            }
          }
        ]
      },
      {
        "name": "C. Mouvement, Actions quotidiennes & Vie (121–135)",
        "words": [
          {
            "id": 121,
            "hanzi": "来",
            "pinyin": [
              "lái"
            ],
            "fr": "venir (vers le locuteur)",
            "en": "come",
            "tip": "Opposé directionnel de 去 (123).",
            "example": {
              "zh": "来北京。",
              "pinyin": "Lái Běijīng.",
              "fr": "Venir à Pékin."
            }
          },
          {
            "id": 122,
            "hanzi": "回",
            "pinyin": [
              "huí"
            ],
            "fr": "rentrer, retourner",
            "en": "return",
            "tip": "回家 (rentrer à la maison).",
            "example": {
              "zh": "回家。",
              "pinyin": "Huí jiā.",
              "fr": "Rentrer à la maison."
            }
          },
          {
            "id": 123,
            "hanzi": "去",
            "pinyin": [
              "qù"
            ],
            "fr": "aller (s'éloigner du locuteur)",
            "en": "go",
            "tip": "去学校 (aller à l'école).",
            "example": {
              "zh": "去学校。",
              "pinyin": "Qù xuéxiào.",
              "fr": "Aller à l'école."
            }
          },
          {
            "id": 124,
            "hanzi": "吃",
            "pinyin": [
              "chī"
            ],
            "fr": "manger",
            "en": "eat",
            "tip": "Clé de la bouche (口). 吃饭 (manger / prendre un repas).",
            "example": {
              "zh": "吃饭。",
              "pinyin": "Chīfàn.",
              "fr": "Manger."
            }
          },
          {
            "id": 125,
            "hanzi": "喝",
            "pinyin": [
              "hē"
            ],
            "fr": "boire",
            "en": "drink",
            "tip": "Clé de la bouche (口). 喝水 (boire de l'eau).",
            "example": {
              "zh": "喝茶。",
              "pinyin": "Hē chá.",
              "fr": "Boire du thé."
            }
          },
          {
            "id": 126,
            "hanzi": "睡觉",
            "pinyin": [
              "shuì",
              "jiào"
            ],
            "fr": "dormir",
            "en": "sleep",
            "tip": "Verbe séparable (睡 = dormir + 觉 = sommeil).",
            "example": {
              "zh": "睡觉了。",
              "pinyin": "Shuìjiào le.",
              "fr": "Aller dormir."
            }
          },
          {
            "id": 127,
            "hanzi": "打电话",
            "pinyin": [
              "dǎ",
              "diàn",
              "huà"
            ],
            "fr": "téléphoner, passer un appel",
            "en": "make phone call",
            "tip": "打 (frapper/composer) + 电话 (téléphone).",
            "example": {
              "zh": "打电话。",
              "pinyin": "Dǎ diànhuà.",
              "fr": "Téléphoner."
            }
          },
          {
            "id": 128,
            "hanzi": "做",
            "pinyin": [
              "zuò"
            ],
            "fr": "faire, fabriquer",
            "en": "do",
            "tip": "做饭 (cuisiner), 做工作 (faire un travail).",
            "example": {
              "zh": "做饭。",
              "pinyin": "Zuòfàn.",
              "fr": "Cuisiner."
            }
          },
          {
            "id": 129,
            "hanzi": "买",
            "pinyin": [
              "mǎi"
            ],
            "fr": "acheter",
            "en": "buy",
            "tip": "买东西 (faire des achats).",
            "example": {
              "zh": "买东西。",
              "pinyin": "Mǎi dōngxi.",
              "fr": "Faire des achats."
            }
          },
          {
            "id": 130,
            "hanzi": "开",
            "pinyin": [
              "kāi"
            ],
            "fr": "ouvrir / conduire / allumer",
            "en": "open",
            "tip": "开车 (conduire une voiture), 开门 (ouvrir la porte).",
            "example": {
              "zh": "开车。",
              "pinyin": "Kāichē.",
              "fr": "Conduire."
            }
          },
          {
            "id": 131,
            "hanzi": "坐",
            "pinyin": [
              "zuò"
            ],
            "fr": "s'asseoir / prendre (un transport)",
            "en": "sit",
            "tip": "Deux personnes (人) assises sur la terre (土). 坐飞机 (prendre l'avion).",
            "example": {
              "zh": "坐飞机。",
              "pinyin": "Zuò fēijī.",
              "fr": "Prendre l'avion."
            }
          },
          {
            "id": 132,
            "hanzi": "住",
            "pinyin": [
              "zhù"
            ],
            "fr": "habiter, résider",
            "en": "live",
            "tip": "我住在北京 (J'habite à Pékin).",
            "example": {
              "zh": "我住在北京。",
              "pinyin": "Zhù zài Běijīng.",
              "fr": "Habiter à Pékin."
            }
          },
          {
            "id": 133,
            "hanzi": "学习",
            "pinyin": [
              "xué",
              "xí"
            ],
            "fr": "étudier, apprendre",
            "en": "study",
            "tip": "学习汉语 (étudier le chinois).",
            "example": {
              "zh": "学习汉语。",
              "pinyin": "Xuéxí Hànyǔ.",
              "fr": "Étudier le chinois."
            }
          },
          {
            "id": 134,
            "hanzi": "工作",
            "pinyin": [
              "gōng",
              "zuò"
            ],
            "fr": "travailler (ou travail)",
            "en": "work",
            "tip": "À la fois verbe et nom : 在医院工作 (travailler à l'hôpital).",
            "example": {
              "zh": "在医院工作。",
              "pinyin": "Zài yīyuàn gōngzuò.",
              "fr": "Travailler à l'hôpital."
            }
          },
          {
            "id": 135,
            "hanzi": "下雨",
            "pinyin": [
              "xià",
              "yǔ"
            ],
            "fr": "pleuvoir",
            "en": "rain",
            "tip": "下 (tomber) + 雨 (pluie).",
            "example": {
              "zh": "下雨了。",
              "pinyin": "Xiàyǔ le.",
              "fr": "Il pleut."
            }
          }
        ]
      },
      {
        "name": "D. Sentiments, Volonté & Verbes modaux (136–141)",
        "words": [
          {
            "id": 136,
            "hanzi": "爱",
            "pinyin": [
              "ài"
            ],
            "fr": "aimer (amour fort, affection)",
            "en": "love",
            "tip": "我爱你 (Je t'aime).",
            "example": {
              "zh": "我爱爸爸。",
              "pinyin": "Wǒ ài bàba.",
              "fr": "J'aime mon père."
            }
          },
          {
            "id": 137,
            "hanzi": "喜欢",
            "pinyin": [
              "xǐ",
              "huan"
            ],
            "fr": "aimer bien, apprécier",
            "en": "love, like",
            "tip": "Moins fort que 爱, pour les goûts : 喜欢吃苹果.",
            "example": {
              "zh": "喜欢吃苹果。",
              "pinyin": "Xǐhuan chī píngguǒ.",
              "fr": "Aimer manger des pommes."
            }
          },
          {
            "id": 138,
            "hanzi": "想",
            "pinyin": [
              "xiǎng"
            ],
            "fr": "vouloir, avoir envie de / penser",
            "en": "want",
            "tip": "我想喝茶 (J'aimerais boire du thé).",
            "example": {
              "zh": "我想喝水。",
              "pinyin": "Wǒ xiǎng hē shuǐ.",
              "fr": "Je veux boire de l'eau."
            }
          },
          {
            "id": 139,
            "hanzi": "认识",
            "pinyin": [
              "rèn",
              "shi"
            ],
            "fr": "connaître (quelqu'un), faire connaissance",
            "en": "know",
            "tip": "认识你很高兴 (Enchanté de te connaître).",
            "example": {
              "zh": "认识你很高兴。",
              "pinyin": "Rènshi nǐ hěn gāoxìng.",
              "fr": "Enchanté de te connaître."
            }
          },
          {
            "id": 140,
            "hanzi": "会",
            "pinyin": [
              "huì"
            ],
            "fr": "savoir (compétence acquise) / futur probable",
            "en": "can",
            "tip": "我会说汉语 (Je sais parler chinois).",
            "example": {
              "zh": "我会说汉语。",
              "pinyin": "Wǒ huì shuō Hànyǔ.",
              "fr": "Je sais parler chinois."
            }
          },
          {
            "id": 141,
            "hanzi": "能",
            "pinyin": [
              "néng"
            ],
            "fr": "pouvoir (capacité physique ou permission)",
            "en": "can, be able to",
            "tip": "我能坐这儿吗？(Puis-je m'asseoir ici ?)",
            "example": {
              "zh": "我能去。",
              "pinyin": "Wǒ néng qù.",
              "fr": "Je peux y aller."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "adj",
    "shortTitle": "6. Adjectifs",
    "title": "6. Adjectifs Qualificatifs (Par Paires d'Antonymes)",
    "range": "N° 142 à 150",
    "cssClass": "cat-adj",
    "logic": "🔗 <strong>Lien logique :</strong> En chinois, les adjectifs fonctionnent comme des <strong>verbes d'état</strong> : ils ne prennent jamais <code>是</code>, mais s'accompagnent de <code>很</code> (très/neutre), <code>不</code> (négation) ou <code>太...了</code> (trop). Apprenez-les par paires opposées !",
    "subgroups": [
      {
        "name": "Les 9 Adjectifs du HSK 1 (142–150)",
        "words": [
          {
            "id": 142,
            "hanzi": "好",
            "pinyin": [
              "hǎo"
            ],
            "fr": "bon, bien",
            "en": "good",
            "tip": "Clé de la femme (女) + enfant (子) = le bonheur/le bien.",
            "example": {
              "zh": "天气很好。",
              "pinyin": "Tiānqì hěn hǎo.",
              "fr": "Le temps est beau."
            }
          },
          {
            "id": 143,
            "hanzi": "大",
            "pinyin": [
              "dà"
            ],
            "fr": "grand",
            "en": "big",
            "tip": "Une personne (人) les bras grands ouverts. Antonyme : 小 (144).",
            "example": {
              "zh": "我有一只大狗。",
              "pinyin": "Wǒ yǒu yì zhī dà gǒu.",
              "fr": "J'ai un grand chien."
            }
          },
          {
            "id": 144,
            "hanzi": "小",
            "pinyin": [
              "xiǎo"
            ],
            "fr": "petit",
            "en": "small",
            "tip": "Antonyme de 大 (143).",
            "example": {
              "zh": "小猫。",
              "pinyin": "Yì zhī xiǎo māo.",
              "fr": "Un petit chat."
            }
          },
          {
            "id": 145,
            "hanzi": "多",
            "pinyin": [
              "duō"
            ],
            "fr": "nombreux, beaucoup",
            "en": "many, much",
            "tip": "Antonyme de 少 (146).",
            "example": {
              "zh": "里面人很多。",
              "pinyin": "Lǐmiàn rén hěn duō.",
              "fr": "Il y a beaucoup de monde à l'intérieur."
            }
          },
          {
            "id": 146,
            "hanzi": "少",
            "pinyin": [
              "shǎo"
            ],
            "fr": "peu nombreux, peu",
            "en": "few, little",
            "tip": "Antonyme de 多 (145).",
            "example": {
              "zh": "里面人很少。",
              "pinyin": "Lǐmiàn rén hěn shǎo.",
              "fr": "Il y a peu de monde à l'intérieur."
            }
          },
          {
            "id": 147,
            "hanzi": "冷",
            "pinyin": [
              "lěng"
            ],
            "fr": "froid",
            "en": "cold",
            "tip": "Clé de la glace (冫) à gauche !",
            "example": {
              "zh": "昨天很冷。",
              "pinyin": "Zuótiān hěn lěng.",
              "fr": "Hier il faisait froid."
            }
          },
          {
            "id": 148,
            "hanzi": "热",
            "pinyin": [
              "rè"
            ],
            "fr": "chaud",
            "en": "hot",
            "tip": "Clé des 4 gouttes de feu (灬) en bas !",
            "example": {
              "zh": "今天很热。",
              "pinyin": "Jīntiān hěn rè.",
              "fr": "Aujourd'hui il fait chaud."
            }
          },
          {
            "id": 149,
            "hanzi": "高兴",
            "pinyin": [
              "gāo",
              "xìng"
            ],
            "fr": "content, heureux, joyeux",
            "en": "happy",
            "tip": "高 (haut) + 兴 (enthousiasme).",
            "example": {
              "zh": "我很高兴。",
              "pinyin": "Wǒ hěn gāoxìng.",
              "fr": "Je suis très heureux."
            }
          },
          {
            "id": 150,
            "hanzi": "漂亮",
            "pinyin": [
              "piào",
              "liang"
            ],
            "fr": "joli, beau",
            "en": "beautiful",
            "tip": "Très utilisé pour les personnes, vêtements et lieux.",
            "example": {
              "zh": "衣服很漂亮。",
              "pinyin": "Yīfu hěn piàoliang.",
              "fr": "Les vêtements sont très jolis."
            }
          }
        ]
      }
    ]
  }
];

export const allWords = categories.flatMap((cat) =>
  cat.subgroups.flatMap((sg) => sg.words.map((w) => ({ ...w, category: cat.id, subgroup: sg.name })))
);

export const wordById = new Map(allWords.map((w) => [w.id, w]));
