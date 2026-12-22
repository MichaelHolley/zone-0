export const LANGS = ['en', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export type Text = Record<Lang, string>;

export type BenefitId =
	| 'muscle'
	| 'fuel'
	| 'recovery'
	| 'heart'
	| 'gut'
	| 'brain'
	| 'bones'
	| 'skin'
	| 'sides'
	| 'spices';

export type Benefit = { id: BenefitId; title: Text; short: Text; lead: Text };

export type Food = {
	name: Text;
	vegan: boolean;
	/** Only set for non-vegan foods ranked by protein; eggs count as dairy */
	animalSource?: 'meat' | 'dairy';
	/** Only set for side dishes */
	plate?: 'vegetables' | 'starches';
	/** Grams of protein per 100 g, as eaten */
	protein?: number;
	benefits: Partial<Record<BenefitId, { nutrient: Text; why: Text }>>;
};

export const BENEFITS: Benefit[] = [
	{
		id: 'muscle',
		title: { en: 'Muscle', de: 'Muskeln' },
		short: { en: 'Muscle', de: 'Muskeln' },
		lead: {
			en: 'Protein builds back what training breaks down. Spread 1.6 g per kg of body weight across the day.',
			de: 'Protein baut wieder auf, was das Training abbaut. Verteile 1,6 g pro kg Körpergewicht über den Tag.'
		}
	},
	{
		id: 'fuel',
		title: { en: 'Endurance fuel', de: 'Ausdauer-Energie' },
		short: { en: 'Fuel', de: 'Energie' },
		lead: {
			en: 'Carbohydrates fill the glycogen that long rides and runs burn through.',
			de: 'Kohlenhydrate füllen die Glykogenspeicher, die lange Ausfahrten und Läufe leeren.'
		}
	},
	{
		id: 'recovery',
		title: { en: 'Recovery', de: 'Regeneration' },
		short: { en: 'Recovery', de: 'Erholung' },
		lead: {
			en: 'Omega-3 fats and plant polyphenols calm inflammation and soreness between sessions.',
			de: 'Omega-3-Fette und pflanzliche Polyphenole dämpfen Entzündungen und Muskelkater zwischen den Einheiten.'
		}
	},
	{
		id: 'heart',
		title: { en: 'Heart and vessels', de: 'Herz und Gefäße' },
		short: { en: 'Heart', de: 'Herz' },
		lead: {
			en: 'Fibre, unsaturated fats and nitrate keep cholesterol and blood pressure in check.',
			de: 'Ballaststoffe, ungesättigte Fette und Nitrat halten Cholesterin und Blutdruck im Rahmen.'
		}
	},
	{
		id: 'gut',
		title: { en: 'Gut', de: 'Darm' },
		short: { en: 'Gut', de: 'Darm' },
		lead: {
			en: 'Live cultures add good bacteria; fibre is what keeps them fed.',
			de: 'Lebende Kulturen bringen gute Bakterien mit; Ballaststoffe halten sie satt.'
		}
	},
	{
		id: 'brain',
		title: { en: 'Brain and mood', de: 'Gehirn und Stimmung' },
		short: { en: 'Brain', de: 'Gehirn' },
		lead: {
			en: 'The brain runs on fats, choline, vitamin B12 and the flavonoids in deeply coloured plants.',
			de: 'Das Gehirn braucht Fette, Cholin, Vitamin B12 und die Flavonoide aus kräftig gefärbten Pflanzen.'
		}
	},
	{
		id: 'bones',
		title: { en: 'Bones and joints', de: 'Knochen und Gelenke' },
		short: { en: 'Bones', de: 'Knochen' },
		lead: {
			en: 'Calcium and vitamins D and K keep bones dense; vitamin C makes the collagen in tendons.',
			de: 'Calcium und die Vitamine D und K halten die Knochen dicht; Vitamin C bildet das Kollagen in Sehnen.'
		}
	},
	{
		id: 'skin',
		title: { en: 'Skin', de: 'Haut' },
		short: { en: 'Skin', de: 'Haut' },
		lead: {
			en: 'Vitamin C, vitamin E, carotenoids and zinc protect and repair skin.',
			de: 'Vitamin C, Vitamin E, Carotinoide und Zink schützen und reparieren die Haut.'
		}
	},
	{
		id: 'sides',
		title: { en: 'Side dishes', de: 'Beilagen' },
		short: { en: 'Side dishes', de: 'Beilagen' },
		lead: {
			en: 'Fill half the plate with vegetables and a quarter with grains, potatoes or legumes.',
			de: 'Fülle den halben Teller mit Gemüse und ein Viertel mit Getreide, Kartoffeln oder Hülsenfrüchten.'
		}
	},
	{
		id: 'spices',
		title: { en: 'Spices', de: 'Gewürze' },
		short: { en: 'Spices', de: 'Gewürze' },
		lead: {
			en: 'A teaspoon adds concentrated plant compounds for almost no calories. Use them daily.',
			de: 'Ein Teelöffel liefert konzentrierte Pflanzenstoffe für fast keine Kalorien. Nutze sie täglich.'
		}
	}
];

export const GOALS = BENEFITS.filter(({ id }) => id !== 'sides' && id !== 'spices');

export const FOODS: Food[] = [
	{
		name: { en: 'Hemp seeds', de: 'Hanfsamen' },
		vegan: true,
		protein: 32,
		benefits: {
			muscle: {
				nutrient: { en: 'Complete plant protein', de: 'Vollständiges Pflanzenprotein' },
				why: {
					en: 'All essential amino acids, sprinkled on anything.',
					de: 'Alle essenziellen Aminosäuren, passt über alles.'
				}
			}
		}
	},
	{
		name: { en: 'Chicken breast', de: 'Hähnchenbrust' },
		vegan: false,
		animalSource: 'meat',
		protein: 31,
		benefits: {
			muscle: {
				nutrient: { en: 'Lean protein', de: 'Mageres Protein' },
				why: {
					en: 'Almost pure protein with very little fat.',
					de: 'Fast reines Protein mit sehr wenig Fett.'
				}
			}
		}
	},
	{
		name: { en: 'Pumpkin seeds', de: 'Kürbiskerne' },
		vegan: true,
		protein: 30,
		benefits: {
			muscle: {
				nutrient: { en: 'Plant protein', de: 'Pflanzenprotein' },
				why: {
					en: 'One of the richest seeds for protein.',
					de: 'Einer der proteinreichsten Samen überhaupt.'
				}
			},
			skin: {
				nutrient: { en: 'Zinc', de: 'Zink' },
				why: {
					en: 'Zinc is needed for skin repair and wound healing.',
					de: 'Zink braucht die Haut für Reparatur und Wundheilung.'
				}
			}
		}
	},
	{
		name: { en: 'Lean beef', de: 'Mageres Rindfleisch' },
		vegan: false,
		animalSource: 'meat',
		protein: 26,
		benefits: {
			muscle: {
				nutrient: { en: 'Protein, creatine', de: 'Protein, Kreatin' },
				why: {
					en: 'Also brings iron, zinc and vitamin B12.',
					de: 'Liefert dazu Eisen, Zink und Vitamin B12.'
				}
			}
		}
	},
	{
		name: { en: 'Pork tenderloin', de: 'Schweinefilet' },
		vegan: false,
		animalSource: 'meat',
		protein: 26,
		benefits: {
			muscle: {
				nutrient: { en: 'Lean protein, thiamine', de: 'Mageres Protein, Thiamin' },
				why: {
					en: 'The leanest cut of pork, rich in vitamin B1 for energy metabolism.',
					de: 'Das magerste Stück vom Schwein, reich an Vitamin B1 für den Energiestoffwechsel.'
				}
			}
		}
	},
	{
		name: { en: 'Seitan', de: 'Seitan' },
		vegan: true,
		protein: 25,
		benefits: {
			muscle: {
				nutrient: { en: 'Wheat protein', de: 'Weizenprotein' },
				why: {
					en: 'Meaty texture and as much protein as beef.',
					de: 'Fleischige Textur und so viel Protein wie Rind.'
				}
			}
		}
	},
	{
		name: { en: 'Canned tuna', de: 'Thunfisch aus der Dose' },
		vegan: false,
		animalSource: 'meat',
		protein: 25,
		benefits: {
			muscle: {
				nutrient: { en: 'Lean protein', de: 'Mageres Protein' },
				why: {
					en: 'Cheap, shelf-stable and ready in a minute.',
					de: 'Günstig, lange haltbar und in einer Minute fertig.'
				}
			}
		}
	},
	{
		name: { en: 'Salmon', de: 'Lachs' },
		vegan: false,
		animalSource: 'meat',
		protein: 22,
		benefits: {
			muscle: {
				nutrient: { en: 'Protein, omega-3', de: 'Protein, Omega-3' },
				why: {
					en: 'Protein and healthy fats in one fillet.',
					de: 'Protein und gesunde Fette in einem Filet.'
				}
			},
			recovery: {
				nutrient: { en: 'EPA, DHA', de: 'EPA, DHA' },
				why: {
					en: 'Omega-3 fats damp the inflammation hard training causes.',
					de: 'Omega-3-Fette dämpfen die Entzündung nach hartem Training.'
				}
			},
			heart: {
				nutrient: { en: 'Omega-3', de: 'Omega-3' },
				why: {
					en: 'Lowers triglycerides; two portions of oily fish a week.',
					de: 'Senkt die Triglyceride; zwei Portionen fetter Fisch pro Woche.'
				}
			},
			brain: {
				nutrient: { en: 'DHA', de: 'DHA' },
				why: {
					en: 'DHA is a main building block of brain cell membranes.',
					de: 'DHA ist ein Hauptbaustein der Membranen von Gehirnzellen.'
				}
			},
			bones: {
				nutrient: { en: 'Vitamin D', de: 'Vitamin D' },
				why: {
					en: 'One of the few foods with real vitamin D.',
					de: 'Eines der wenigen Lebensmittel mit nennenswert Vitamin D.'
				}
			},
			skin: {
				nutrient: { en: 'Omega-3', de: 'Omega-3' },
				why: {
					en: 'Helps keep the skin barrier hydrated.',
					de: 'Hilft, die Hautbarriere feucht zu halten.'
				}
			}
		}
	},
	{
		name: { en: 'Tempeh', de: 'Tempeh' },
		vegan: true,
		protein: 20,
		benefits: {
			muscle: {
				nutrient: { en: 'Plant protein', de: 'Pflanzenprotein' },
				why: {
					en: 'Fermented soy, firmer and higher in protein than tofu.',
					de: 'Fermentiertes Soja, fester und proteinreicher als Tofu.'
				}
			},
			gut: {
				nutrient: { en: 'Fermented soy', de: 'Fermentiertes Soja' },
				why: {
					en: 'Fermentation makes soy easier to digest.',
					de: 'Die Fermentation macht Soja leichter verdaulich.'
				}
			}
		}
	},
	{
		name: { en: 'Firm tofu', de: 'Fester Tofu' },
		vegan: true,
		protein: 16,
		benefits: {
			muscle: {
				nutrient: { en: 'Complete plant protein', de: 'Vollständiges Pflanzenprotein' },
				why: {
					en: 'Soy has all essential amino acids.',
					de: 'Soja enthält alle essenziellen Aminosäuren.'
				}
			},
			bones: {
				nutrient: { en: 'Calcium', de: 'Calcium' },
				why: {
					en: 'Calcium-set tofu rivals milk for calcium.',
					de: 'Mit Calcium gestockter Tofu kommt an Milch heran.'
				}
			}
		}
	},
	{
		name: { en: 'Eggs', de: 'Eier' },
		vegan: false,
		animalSource: 'dairy',
		protein: 13,
		benefits: {
			muscle: {
				nutrient: { en: 'Complete protein', de: 'Vollständiges Protein' },
				why: {
					en: 'Rich in leucine, the trigger for muscle repair.',
					de: 'Reich an Leucin, dem Auslöser für den Muskelaufbau.'
				}
			},
			brain: {
				nutrient: { en: 'Choline', de: 'Cholin' },
				why: {
					en: 'The yolk supplies choline for memory signalling.',
					de: 'Das Eigelb liefert Cholin für die Signale des Gedächtnisses.'
				}
			}
		}
	},
	{
		name: { en: 'Low-fat quark', de: 'Magerquark' },
		vegan: false,
		animalSource: 'dairy',
		protein: 12,
		benefits: {
			muscle: {
				nutrient: { en: 'Casein', de: 'Casein' },
				why: {
					en: 'Slow-digesting protein, a good evening snack.',
					de: 'Langsam verdauliches Protein, ideal am Abend.'
				}
			}
		}
	},
	{
		name: { en: 'Skyr', de: 'Skyr' },
		vegan: false,
		animalSource: 'dairy',
		protein: 11,
		benefits: {
			muscle: {
				nutrient: { en: 'Dairy protein', de: 'Milchprotein' },
				why: {
					en: 'Twice the protein of regular yogurt.',
					de: 'Doppelt so viel Protein wie normaler Joghurt.'
				}
			},
			gut: {
				nutrient: { en: 'Live cultures', de: 'Lebende Kulturen' },
				why: {
					en: 'Fermented with bacteria that support digestion.',
					de: 'Mit Bakterien fermentiert, die die Verdauung unterstützen.'
				}
			}
		}
	},
	{
		name: { en: 'Cottage cheese', de: 'Hüttenkäse' },
		vegan: false,
		animalSource: 'dairy',
		protein: 11,
		benefits: {
			muscle: {
				nutrient: { en: 'Casein', de: 'Casein' },
				why: {
					en: 'Slow release keeps amino acids flowing for hours.',
					de: 'Gibt über Stunden gleichmäßig Aminosäuren ab.'
				}
			}
		}
	},
	{
		name: { en: 'Halloumi', de: 'Halloumi' },
		vegan: false,
		animalSource: 'dairy',
		protein: 22,
		benefits: {
			muscle: {
				nutrient: { en: 'Dairy protein, calcium', de: 'Milchprotein, Calcium' },
				why: {
					en: 'High-protein cheese that holds its shape on the grill. Salty, so enjoy in moderation.',
					de: 'Proteinreicher Käse, der auf dem Grill seine Form behält. Salzig, daher in Maßen genießen.'
				}
			}
		}
	},
	{
		name: { en: 'Edamame', de: 'Edamame' },
		vegan: true,
		protein: 11,
		benefits: {
			muscle: {
				nutrient: { en: 'Plant protein', de: 'Pflanzenprotein' },
				why: {
					en: 'Young soybeans with fibre and folate.',
					de: 'Junge Sojabohnen mit Ballaststoffen und Folat.'
				}
			}
		}
	},
	{
		name: { en: 'Lentils', de: 'Linsen' },
		vegan: true,
		protein: 9,
		plate: 'starches',
		benefits: {
			muscle: {
				nutrient: { en: 'Plant protein', de: 'Pflanzenprotein' },
				why: {
					en: 'Protein and fibre for very little money.',
					de: 'Protein und Ballaststoffe für sehr wenig Geld.'
				}
			},
			heart: {
				nutrient: { en: 'Fibre, potassium', de: 'Ballaststoffe, Kalium' },
				why: {
					en: 'Regular legumes are linked to lower LDL cholesterol.',
					de: 'Regelmäßig Hülsenfrüchte gehen mit niedrigerem LDL-Cholesterin einher.'
				}
			},
			gut: {
				nutrient: { en: 'Prebiotic fibre', de: 'Präbiotische Ballaststoffe' },
				why: {
					en: 'Resistant starch feeds gut bacteria.',
					de: 'Resistente Stärke ernährt die Darmbakterien.'
				}
			},
			sides: {
				nutrient: { en: 'Protein, fibre', de: 'Protein, Ballaststoffe' },
				why: {
					en: 'Plant protein and fibre keep you full and blood sugar steady.',
					de: 'Pflanzenprotein und Ballaststoffe halten satt und den Blutzucker stabil.'
				}
			}
		}
	},
	{
		name: { en: 'Chickpeas', de: 'Kichererbsen' },
		vegan: true,
		protein: 9,
		benefits: {
			muscle: {
				nutrient: { en: 'Plant protein', de: 'Pflanzenprotein' },
				why: {
					en: 'Pair with grains to cover every amino acid.',
					de: 'Mit Getreide kombiniert, sind alle Aminosäuren abgedeckt.'
				}
			},
			gut: {
				nutrient: { en: 'Fibre', de: 'Ballaststoffe' },
				why: {
					en: 'Fibre that keeps digestion regular and bacteria fed.',
					de: 'Ballaststoffe für eine regelmäßige Verdauung und satte Bakterien.'
				}
			}
		}
	},
	{
		name: { en: 'Black beans', de: 'Schwarze Bohnen' },
		vegan: true,
		protein: 9,
		benefits: {
			muscle: {
				nutrient: { en: 'Plant protein', de: 'Pflanzenprotein' },
				why: {
					en: 'Protein with iron and plenty of fibre.',
					de: 'Protein mit Eisen und reichlich Ballaststoffen.'
				}
			},
			heart: {
				nutrient: { en: 'Fibre, anthocyanins', de: 'Ballaststoffe, Anthocyane' },
				why: {
					en: 'Fibre and dark-skin pigments that support vessels.',
					de: 'Ballaststoffe und dunkle Schalenfarbstoffe, die die Gefäße stützen.'
				}
			}
		}
	},
	{
		name: { en: 'Oats', de: 'Haferflocken' },
		vegan: true,
		benefits: {
			fuel: {
				nutrient: { en: 'Slow carbs', de: 'Langsame Kohlenhydrate' },
				why: {
					en: 'Steady energy before a long session.',
					de: 'Gleichmäßige Energie vor einer langen Einheit.'
				}
			},
			heart: {
				nutrient: { en: 'Beta-glucan', de: 'Beta-Glucan' },
				why: {
					en: 'Three grams a day lowers LDL cholesterol.',
					de: 'Drei Gramm am Tag senken das LDL-Cholesterin.'
				}
			},
			gut: {
				nutrient: { en: 'Beta-glucan', de: 'Beta-Glucan' },
				why: {
					en: 'Soluble fibre that gut bacteria ferment.',
					de: 'Lösliche Ballaststoffe, die Darmbakterien fermentieren.'
				}
			}
		}
	},
	{
		name: { en: 'Rice', de: 'Reis' },
		vegan: true,
		benefits: {
			fuel: {
				nutrient: { en: 'Fast carbs', de: 'Schnelle Kohlenhydrate' },
				why: {
					en: 'Easy to digest the evening before a big ride.',
					de: 'Leicht verdaulich am Abend vor einer langen Ausfahrt.'
				}
			}
		}
	},
	{
		name: { en: 'Basmati rice', de: 'Basmatireis' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Slower carbs', de: 'Langsamere Kohlenhydrate' },
				why: {
					en: 'Raises blood sugar less than most white rice, for steadier energy.',
					de: 'Erhöht den Blutzucker weniger als die meisten weißen Reissorten und liefert gleichmäßigere Energie.'
				}
			}
		}
	},
	{
		name: { en: 'Jasmine rice', de: 'Jasminreis' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Fast carbs', de: 'Schnelle Kohlenhydrate' },
				why: {
					en: 'Digests quickly, so it refills glycogen well after training.',
					de: 'Schnell verdaulich, füllt die Glykogenspeicher nach dem Training gut auf.'
				}
			}
		}
	},
	{
		name: { en: 'Parboiled rice', de: 'Parboiled-Reis' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Carbs, B vitamins', de: 'Kohlenhydrate, B-Vitamine' },
				why: {
					en: 'Keeps more B vitamins than plain white rice and raises blood sugar less.',
					de: 'Enthält mehr B-Vitamine als normaler weißer Reis und erhöht den Blutzucker weniger.'
				}
			}
		}
	},
	{
		name: { en: 'Brown rice', de: 'Naturreis' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Fibre, magnesium', de: 'Ballaststoffe, Magnesium' },
				why: {
					en: 'Keeps its bran and germ, so it has more fibre and magnesium than white rice.',
					de: 'Behält Kleie und Keimling und hat so mehr Ballaststoffe und Magnesium als weißer Reis.'
				}
			}
		}
	},
	{
		name: { en: 'Black rice', de: 'Schwarzer Reis' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Anthocyanins, fibre', de: 'Anthocyane, Ballaststoffe' },
				why: {
					en: 'A wholegrain with the antioxidant pigments also found in blueberries.',
					de: 'Ein Vollkornreis mit antioxidativen Farbstoffen, die auch in Heidelbeeren stecken.'
				}
			}
		}
	},
	{
		name: { en: 'Wild rice', de: 'Wildreis' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Protein, fibre', de: 'Protein, Ballaststoffe' },
				why: {
					en: 'More protein and fibre than white rice, for fewer calories.',
					de: 'Mehr Protein und Ballaststoffe als weißer Reis, bei weniger Kalorien.'
				}
			}
		}
	},
	{
		name: { en: 'Quinoa', de: 'Quinoa' },
		vegan: true,
		plate: 'starches',
		benefits: {
			fuel: {
				nutrient: { en: 'Carbs, complete protein', de: 'Kohlenhydrate, vollständiges Protein' },
				why: {
					en: 'Fuel that also brings every essential amino acid.',
					de: 'Energie, die auch alle essenziellen Aminosäuren mitbringt.'
				}
			},
			sides: {
				nutrient: { en: 'Complete protein', de: 'Vollständiges Protein' },
				why: {
					en: 'Has all essential amino acids, plus magnesium and iron.',
					de: 'Enthält alle essenziellen Aminosäuren, dazu Magnesium und Eisen.'
				}
			}
		}
	},
	{
		name: { en: 'Couscous', de: 'Couscous' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Carbs', de: 'Kohlenhydrate' },
				why: {
					en: 'Light carbs with some protein; the wholegrain kind adds fibre.',
					de: 'Leichte Kohlenhydrate mit etwas Protein; die Vollkornvariante liefert dazu Ballaststoffe.'
				}
			}
		}
	},
	{
		name: { en: 'Bulgur', de: 'Bulgur' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Carbs, fibre', de: 'Kohlenhydrate, Ballaststoffe' },
				why: {
					en: 'Wheat with several times the fibre of white rice, so it keeps you full longer.',
					de: 'Weizen mit einem Vielfachen der Ballaststoffe von weißem Reis, hält dadurch länger satt.'
				}
			}
		}
	},
	{
		name: { en: 'Potatoes', de: 'Kartoffeln' },
		vegan: true,
		plate: 'starches',
		benefits: {
			sides: {
				nutrient: { en: 'Carbs, potassium', de: 'Kohlenhydrate, Kalium' },
				why: {
					en: 'Very filling for their calories, with potassium and vitamin C.',
					de: 'Machen mit wenig Kalorien sehr satt und liefern Kalium und Vitamin C.'
				}
			}
		}
	},
	{
		name: { en: 'Bananas', de: 'Bananen' },
		vegan: true,
		benefits: {
			fuel: {
				nutrient: { en: 'Carbs, potassium', de: 'Kohlenhydrate, Kalium' },
				why: {
					en: 'Gentle on the stomach in a jersey pocket.',
					de: 'Magenschonend, passt in jede Trikottasche.'
				}
			}
		}
	},
	{
		name: { en: 'Dates', de: 'Datteln' },
		vegan: true,
		benefits: {
			fuel: {
				nutrient: { en: 'Natural sugar', de: 'Natürlicher Zucker' },
				why: {
					en: 'Dense, portable fuel during long efforts.',
					de: 'Kompakte Energie für unterwegs bei langen Belastungen.'
				}
			}
		}
	},
	{
		name: { en: 'Sweet potatoes', de: 'Süßkartoffeln' },
		vegan: true,
		plate: 'starches',
		benefits: {
			fuel: {
				nutrient: { en: 'Carbs', de: 'Kohlenhydrate' },
				why: {
					en: 'Refills glycogen with fibre and potassium.',
					de: 'Füllt Glykogen auf, mit Ballaststoffen und Kalium.'
				}
			},
			skin: {
				nutrient: { en: 'Beta-carotene', de: 'Beta-Carotin' },
				why: {
					en: 'Turned into vitamin A, which renews skin cells.',
					de: 'Wird zu Vitamin A, das die Hautzellen erneuert.'
				}
			},
			sides: {
				nutrient: { en: 'Beta-carotene, fibre', de: 'Beta-Carotin, Ballaststoffe' },
				why: {
					en: 'Beta-carotene becomes vitamin A, which supports eyes and immune system.',
					de: 'Beta-Carotin wird zu Vitamin A, das Augen und Immunsystem unterstützt.'
				}
			}
		}
	},
	{
		name: { en: 'Beetroot', de: 'Rote Bete' },
		vegan: true,
		plate: 'vegetables',
		benefits: {
			fuel: {
				nutrient: { en: 'Nitrate', de: 'Nitrat' },
				why: {
					en: 'Can lower the oxygen cost of steady efforts.',
					de: 'Kann den Sauerstoffbedarf bei gleichmäßiger Belastung senken.'
				}
			},
			heart: {
				nutrient: { en: 'Nitrate', de: 'Nitrat' },
				why: {
					en: 'Widens blood vessels and lowers blood pressure.',
					de: 'Weitet die Blutgefäße und senkt den Blutdruck.'
				}
			},
			sides: {
				nutrient: { en: 'Nitrate, folate', de: 'Nitrat, Folat' },
				why: {
					en: 'Nitrate lowers blood pressure, and folate supports blood formation.',
					de: 'Nitrat senkt den Blutdruck, Folat unterstützt die Blutbildung.'
				}
			}
		}
	},
	{
		name: { en: 'Broccoli', de: 'Brokkoli' },
		vegan: true,
		plate: 'vegetables',
		benefits: {
			sides: {
				nutrient: { en: 'Vitamin C, vitamin K', de: 'Vitamin C, Vitamin K' },
				why: {
					en: 'Supports the immune system and bones for very few calories.',
					de: 'Unterstützt Immunsystem und Knochen bei sehr wenig Kalorien.'
				}
			}
		}
	},
	{
		name: { en: 'Cauliflower', de: 'Blumenkohl' },
		vegan: true,
		plate: 'vegetables',
		benefits: {
			sides: {
				nutrient: { en: 'Vitamin C, fibre', de: 'Vitamin C, Ballaststoffe' },
				why: {
					en: 'Fills the plate for very few calories and supports the immune system.',
					de: 'Füllt den Teller mit sehr wenig Kalorien und unterstützt das Immunsystem.'
				}
			}
		}
	},
	{
		name: { en: 'Green beans', de: 'Grüne Bohnen' },
		vegan: true,
		plate: 'vegetables',
		benefits: {
			sides: {
				nutrient: { en: 'Fibre, vitamin K', de: 'Ballaststoffe, Vitamin K' },
				why: {
					en: 'Few calories, with fibre for digestion and vitamin K for bones.',
					de: 'Wenig Kalorien, dazu Ballaststoffe für die Verdauung und Vitamin K für die Knochen.'
				}
			}
		}
	},
	{
		name: { en: 'Carrots', de: 'Karotten' },
		vegan: true,
		plate: 'vegetables',
		benefits: {
			sides: {
				nutrient: { en: 'Beta-carotene', de: 'Beta-Carotin' },
				why: {
					en: 'Beta-carotene becomes vitamin A, which supports eyes and skin.',
					de: 'Beta-Carotin wird zu Vitamin A, das Augen und Haut unterstützt.'
				}
			}
		}
	},
	{
		name: { en: 'Tart cherries', de: 'Sauerkirschen' },
		vegan: true,
		benefits: {
			recovery: {
				nutrient: { en: 'Anthocyanins', de: 'Anthocyane' },
				why: {
					en: 'Studied for less muscle soreness after hard sessions.',
					de: 'Untersucht für weniger Muskelkater nach harten Einheiten.'
				}
			}
		}
	},
	{
		name: { en: 'Blueberries', de: 'Heidelbeeren' },
		vegan: true,
		benefits: {
			recovery: {
				nutrient: { en: 'Anthocyanins', de: 'Anthocyane' },
				why: {
					en: 'Antioxidants that ease exercise stress.',
					de: 'Antioxidantien, die den Trainingsstress abfedern.'
				}
			},
			brain: {
				nutrient: { en: 'Flavonoids', de: 'Flavonoide' },
				why: {
					en: 'Linked to better memory in older adults.',
					de: 'Mit besserem Gedächtnis im Alter verbunden.'
				}
			}
		}
	},
	{
		name: { en: 'Algae oil', de: 'Algenöl' },
		vegan: true,
		benefits: {
			recovery: {
				nutrient: { en: 'EPA, DHA', de: 'EPA, DHA' },
				why: {
					en: 'Where fish get their omega-3 from, without the fish.',
					de: 'Die Omega-3-Quelle der Fische, nur ohne Fisch.'
				}
			},
			brain: {
				nutrient: { en: 'DHA', de: 'DHA' },
				why: {
					en: 'The only plant source of DHA itself.',
					de: 'Die einzige pflanzliche Quelle für DHA selbst.'
				}
			}
		}
	},
	{
		name: { en: 'Turmeric', de: 'Kurkuma' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Curcumin', de: 'Curcumin' },
				why: {
					en: 'Anti-inflammatory; absorbs far better with black pepper and fat.',
					de: 'Entzündungshemmend; mit schwarzem Pfeffer und Fett viel besser aufgenommen.'
				}
			},
			recovery: {
				nutrient: { en: 'Curcumin', de: 'Curcumin' },
				why: {
					en: 'Has reduced muscle soreness after hard exercise in trials.',
					de: 'Hat in Studien Muskelkater nach hartem Training verringert.'
				}
			}
		}
	},
	{
		name: { en: 'Curry powder', de: 'Currypulver' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Curcumin, cumin', de: 'Curcumin, Kreuzkümmel' },
				why: {
					en: 'A blend built on turmeric, cumin and coriander. Bloom it in oil.',
					de: 'Eine Mischung aus Kurkuma, Kreuzkümmel und Koriander. Kurz in Öl anrösten.'
				}
			}
		}
	},
	{
		name: { en: 'Black pepper', de: 'Schwarzer Pfeffer' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Piperine', de: 'Piperin' },
				why: {
					en: 'Multiplies how much curcumin the body absorbs.',
					de: 'Vervielfacht, wie viel Curcumin der Körper aufnimmt.'
				}
			}
		}
	},
	{
		name: { en: 'Ginger', de: 'Ingwer' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Gingerols', de: 'Gingerole' },
				why: {
					en: 'Fresh or ground, its gingerols act against inflammation.',
					de: 'Frisch oder gemahlen wirken seine Gingerole gegen Entzündungen.'
				}
			},
			recovery: {
				nutrient: { en: 'Gingerols', de: 'Gingerole' },
				why: {
					en: 'Daily ginger has eased muscle pain in trials.',
					de: 'Täglich Ingwer hat in Studien Muskelschmerzen gelindert.'
				}
			},
			gut: {
				nutrient: { en: 'Gingerols', de: 'Gingerole' },
				why: {
					en: 'Speeds stomach emptying and calms nausea.',
					de: 'Beschleunigt die Magenentleerung und lindert Übelkeit.'
				}
			}
		}
	},
	{
		name: { en: 'Cinnamon', de: 'Zimt' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Cinnamaldehyde', de: 'Zimtaldehyd' },
				why: {
					en: 'May lower blood sugar slightly. Prefer Ceylon for daily use.',
					de: 'Kann den Blutzucker leicht senken. Für den täglichen Gebrauch besser Ceylon-Zimt.'
				}
			}
		}
	},
	{
		name: { en: 'Chili', de: 'Chili' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Capsaicin', de: 'Capsaicin' },
				why: {
					en: 'Slightly raises energy use and curbs appetite.',
					de: 'Erhöht den Energieverbrauch leicht und dämpft den Appetit.'
				}
			}
		}
	},
	{
		name: { en: 'Rosemary', de: 'Rosmarin' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Rosmarinic acid', de: 'Rosmarinsäure' },
				why: {
					en: 'In a marinade, it cuts harmful compounds from grilling.',
					de: 'In der Marinade senkt er Schadstoffe, die beim Grillen entstehen.'
				}
			}
		}
	},
	{
		name: { en: 'Oregano', de: 'Oregano' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Carvacrol', de: 'Carvacrol' },
				why: {
					en: 'One of the most antioxidant-dense dried herbs.',
					de: 'Eines der antioxidativsten getrockneten Kräuter.'
				}
			}
		}
	},
	{
		name: { en: 'Saffron', de: 'Safran' },
		vegan: true,
		benefits: {
			spices: {
				nutrient: { en: 'Crocin, safranal', de: 'Crocin, Safranal' },
				why: {
					en: 'A pinch a day has lifted low mood in trials.',
					de: 'Eine Prise am Tag hat in Studien gedrückte Stimmung gehoben.'
				}
			}
		}
	},
	{
		name: { en: 'Walnuts', de: 'Walnüsse' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'ALA omega-3', de: 'ALA-Omega-3' },
				why: {
					en: 'The only nut with a real dose of omega-3.',
					de: 'Die einzige Nuss mit einer echten Portion Omega-3.'
				}
			},
			brain: {
				nutrient: { en: 'ALA, polyphenols', de: 'ALA, Polyphenole' },
				why: {
					en: 'Plant omega-3 and polyphenols that protect nerve cells.',
					de: 'Pflanzliches Omega-3 und Polyphenole, die Nervenzellen schützen.'
				}
			}
		}
	},
	{
		name: { en: 'Almonds', de: 'Mandeln' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'Unsaturated fats, fibre', de: 'Ungesättigte Fette, Ballaststoffe' },
				why: {
					en: 'A daily handful modestly lowers LDL cholesterol.',
					de: 'Eine Handvoll am Tag senkt das LDL-Cholesterin leicht.'
				}
			},
			skin: {
				nutrient: { en: 'Vitamin E', de: 'Vitamin E' },
				why: {
					en: 'A handful covers about half a day’s vitamin E.',
					de: 'Eine Handvoll deckt etwa den halben Tagesbedarf an Vitamin E.'
				}
			}
		}
	},
	{
		name: { en: 'Peanut butter', de: 'Erdnussbutter' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'Unsaturated fats', de: 'Ungesättigte Fette' },
				why: {
					en: 'Mostly unsaturated fat; pick one without added palm oil or sugar.',
					de: 'Überwiegend ungesättigte Fette; am besten ohne Palmöl und Zuckerzusatz.'
				}
			}
		}
	},
	{
		name: { en: 'Ground flaxseed', de: 'Geschroteter Leinsamen' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'ALA, lignans', de: 'ALA, Lignane' },
				why: {
					en: 'A few spoons a day lower blood pressure.',
					de: 'Ein paar Löffel am Tag senken den Blutdruck.'
				}
			},
			gut: {
				nutrient: { en: 'Fibre', de: 'Ballaststoffe' },
				why: {
					en: 'Grind it first; whole seeds pass straight through.',
					de: 'Vorher schroten; ganze Samen wandern unverdaut durch.'
				}
			}
		}
	},
	{
		name: { en: 'Chia seeds', de: 'Chiasamen' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'ALA, fibre', de: 'ALA, Ballaststoffe' },
				why: {
					en: 'Plant omega-3 and soluble fibre in one spoon.',
					de: 'Pflanzliches Omega-3 und lösliche Ballaststoffe in einem Löffel.'
				}
			},
			gut: {
				nutrient: { en: 'Fibre', de: 'Ballaststoffe' },
				why: {
					en: 'Fibre supports regular bowel movements. Soak in liquid before eating; do not swallow dry.',
					de: 'Ballaststoffe unterstützen einen regelmäßigen Stuhlgang. Vor dem Essen in Flüssigkeit quellen lassen; nicht trocken schlucken.'
				}
			}
		}
	},
	{
		name: { en: 'Psyllium husks', de: 'Flohsamenschalen' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'Soluble fibre', de: 'Lösliche Ballaststoffe' },
				why: {
					en: 'Regular intake can help lower LDL cholesterol.',
					de: 'Regelmäßig verzehrt können sie helfen, das LDL-Cholesterin zu senken.'
				}
			},
			gut: {
				nutrient: { en: 'Gel-forming fibre', de: 'Gelbildende Ballaststoffe' },
				why: {
					en: 'Binds water and supports regular bowel movements. Mix with plenty of water, follow the package directions and never swallow dry.',
					de: 'Bindet Wasser und unterstützt einen regelmäßigen Stuhlgang. Mit reichlich Wasser mischen, die Packungshinweise beachten und nie trocken schlucken.'
				}
			}
		}
	},
	{
		name: { en: 'Extra virgin olive oil', de: 'Natives Olivenöl extra' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'Oleic acid', de: 'Ölsäure' },
				why: {
					en: 'The core fat of the Mediterranean diet.',
					de: 'Das zentrale Fett der Mittelmeerküche.'
				}
			}
		}
	},
	{
		name: { en: 'Avocado', de: 'Avocado' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'Monounsaturated fat', de: 'Einfach ungesättigte Fette' },
				why: {
					en: 'Swapped for saturated fat, it improves cholesterol.',
					de: 'Statt gesättigter Fette gegessen, verbessert sie das Cholesterin.'
				}
			},
			skin: {
				nutrient: { en: 'Vitamin E', de: 'Vitamin E' },
				why: {
					en: 'Fat-soluble antioxidant that guards skin cells.',
					de: 'Fettlösliches Antioxidans, das die Hautzellen schützt.'
				}
			}
		}
	},
	{
		name: { en: 'Dark chocolate', de: 'Zartbitterschokolade' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'Flavanols', de: 'Flavanole' },
				why: {
					en: 'At 70% cocoa or more, flavanols help vessels relax.',
					de: 'Ab 70 % Kakao helfen Flavanole den Gefäßen, sich zu entspannen.'
				}
			}
		}
	},
	{
		name: { en: 'Green tea', de: 'Grüner Tee' },
		vegan: true,
		benefits: {
			heart: {
				nutrient: { en: 'Catechins', de: 'Catechine' },
				why: {
					en: 'Regular cups modestly lower LDL cholesterol and blood pressure.',
					de: 'Regelmäßig getrunken senkt er LDL-Cholesterin und Blutdruck leicht.'
				}
			}
		}
	},
	{
		name: { en: 'Kefir', de: 'Kefir' },
		vegan: false,
		benefits: {
			gut: {
				nutrient: { en: 'Probiotics', de: 'Probiotika' },
				why: {
					en: 'More bacterial strains than yogurt.',
					de: 'Mehr Bakterienstämme als Joghurt.'
				}
			}
		}
	},
	{
		name: { en: 'Sauerkraut', de: 'Sauerkraut' },
		vegan: true,
		benefits: {
			gut: {
				nutrient: { en: 'Probiotics', de: 'Probiotika' },
				why: {
					en: 'Buy it raw; heat kills the live cultures.',
					de: 'Roh kaufen; Hitze tötet die lebenden Kulturen.'
				}
			}
		}
	},
	{
		name: { en: 'Kimchi', de: 'Kimchi' },
		vegan: false,
		benefits: {
			gut: {
				nutrient: { en: 'Probiotics', de: 'Probiotika' },
				why: {
					en: 'Fermented vegetables; most recipes use fish sauce.',
					de: 'Fermentiertes Gemüse; die meisten Rezepte nutzen Fischsauce.'
				}
			}
		}
	},
	{
		name: { en: 'Garlic and onions', de: 'Knoblauch und Zwiebeln' },
		vegan: true,
		benefits: {
			gut: {
				nutrient: { en: 'Inulin', de: 'Inulin' },
				why: {
					en: 'A prebiotic fibre that feeds good bacteria.',
					de: 'Ein präbiotischer Ballaststoff, der gute Bakterien ernährt.'
				}
			}
		}
	},
	{
		name: { en: 'Kiwi', de: 'Kiwi' },
		vegan: true,
		benefits: {
			gut: {
				nutrient: { en: 'Fibre, actinidin', de: 'Ballaststoffe, Actinidin' },
				why: {
					en: 'Two a day keep digestion regular.',
					de: 'Zwei am Tag halten die Verdauung in Schwung.'
				}
			},
			skin: {
				nutrient: { en: 'Vitamin C', de: 'Vitamin C' },
				why: {
					en: 'One kiwi covers most of a day’s vitamin C.',
					de: 'Eine Kiwi deckt den Großteil des Tagesbedarfs an Vitamin C.'
				}
			}
		}
	},
	{
		name: { en: 'Nutritional yeast', de: 'Hefeflocken' },
		vegan: true,
		benefits: {
			brain: {
				nutrient: { en: 'Vitamin B12', de: 'Vitamin B12' },
				why: {
					en: 'Fortified flakes supply the B12 nerves need and plants lack.',
					de: 'Angereicherte Flocken liefern das B12, das Nerven brauchen und Pflanzen fehlt.'
				}
			}
		}
	},
	{
		name: { en: 'Leafy greens', de: 'Blattgemüse' },
		vegan: true,
		plate: 'vegetables',
		benefits: {
			brain: {
				nutrient: { en: 'Folate, lutein', de: 'Folat, Lutein' },
				why: {
					en: 'A daily serving is linked to slower cognitive ageing.',
					de: 'Eine tägliche Portion geht mit langsamerem geistigem Altern einher.'
				}
			},
			bones: {
				nutrient: { en: 'Vitamin K, calcium', de: 'Vitamin K, Calcium' },
				why: {
					en: 'Vitamin K helps bind calcium into bone.',
					de: 'Vitamin K hilft, Calcium in den Knochen einzubauen.'
				}
			},
			sides: {
				nutrient: { en: 'Vitamin K, folate', de: 'Vitamin K, Folat' },
				why: {
					en: 'Few calories, with vitamin K for bones and folate for cell renewal.',
					de: 'Wenig Kalorien, dazu Vitamin K für die Knochen und Folat für die Zellerneuerung.'
				}
			}
		}
	},
	{
		name: { en: 'Sardines', de: 'Sardinen' },
		vegan: false,
		benefits: {
			bones: {
				nutrient: { en: 'Calcium, vitamin D', de: 'Calcium, Vitamin D' },
				why: {
					en: 'Eaten with their soft bones, a calcium source.',
					de: 'Mit den weichen Gräten gegessen eine Calciumquelle.'
				}
			}
		}
	},
	{
		name: { en: 'Hard cheese', de: 'Hartkäse' },
		vegan: false,
		benefits: {
			bones: {
				nutrient: { en: 'Calcium', de: 'Calcium' },
				why: {
					en: '30 g of Parmesan covers a third of daily calcium.',
					de: '30 g Parmesan decken ein Drittel des täglichen Calciums.'
				}
			}
		}
	},
	{
		name: { en: 'Fortified soy milk', de: 'Angereicherte Sojamilch' },
		vegan: true,
		benefits: {
			bones: {
				nutrient: { en: 'Calcium, vitamin D', de: 'Calcium, Vitamin D' },
				why: {
					en: 'Matches cow’s milk for calcium when fortified.',
					de: 'Angereichert so calciumreich wie Kuhmilch.'
				}
			}
		}
	},
	{
		name: { en: 'Tahini', de: 'Tahin' },
		vegan: true,
		benefits: {
			bones: {
				nutrient: { en: 'Calcium', de: 'Calcium' },
				why: {
					en: 'Sesame paste with calcium; unhulled has the most.',
					de: 'Sesammus mit Calcium; ungeschält enthält es am meisten.'
				}
			}
		}
	},
	{
		name: { en: 'Red bell peppers', de: 'Rote Paprika' },
		vegan: true,
		benefits: {
			bones: {
				nutrient: { en: 'Vitamin C', de: 'Vitamin C' },
				why: {
					en: 'Tendons and cartilage need it to make collagen.',
					de: 'Sehnen und Knorpel brauchen es, um Kollagen zu bilden.'
				}
			},
			skin: {
				nutrient: { en: 'Vitamin C', de: 'Vitamin C' },
				why: {
					en: 'More vitamin C than an orange, for skin collagen.',
					de: 'Mehr Vitamin C als eine Orange, für das Kollagen der Haut.'
				}
			}
		}
	},
	{
		name: { en: 'Sunflower seeds', de: 'Sonnenblumenkerne' },
		vegan: true,
		benefits: {
			skin: {
				nutrient: { en: 'Vitamin E', de: 'Vitamin E' },
				why: {
					en: 'A handful covers most of a day’s vitamin E.',
					de: 'Eine Handvoll deckt den Großteil des Tagesbedarfs an Vitamin E.'
				}
			}
		}
	},
	{
		name: { en: 'Tomatoes', de: 'Tomaten' },
		vegan: true,
		benefits: {
			skin: {
				nutrient: { en: 'Lycopene', de: 'Lycopin' },
				why: {
					en: 'Cooked with oil, it offers mild protection from sun damage.',
					de: 'Mit Öl gekocht bietet es leichten Schutz vor Sonnenschäden.'
				}
			}
		}
	}
];

export function countGoals(food: Food) {
	return GOALS.filter(({ id }) => food.benefits[id]).length;
}

/** Picks a small set of foods that together cover every goal, taking the most useful food first. */
export function coverGoals(foods: Food[]) {
	const picks: Food[] = [];
	let open = GOALS;

	while (open.length) {
		const gain = (food: Food) => open.filter(({ id }) => food.benefits[id]).length;
		const best = foods.reduce((a, b) => (gain(b) > gain(a) ? b : a));
		if (!gain(best)) break;

		picks.push(best);
		open = open.filter(({ id }) => !best.benefits[id]);
	}

	return picks;
}

function normalize(text: string) {
	const plain = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ß', 'ss');
	return ` ${plain.replace(/[^\p{L}\p{N}]+/gu, ' ').trim()}`;
}

/** Names match anywhere so "reis" finds "Naturreis"; other text matches from the start of a word. */
export function searchFoods(foods: Food[], query: string) {
	const word = normalize(query);

	const both = (text: Text) => LANGS.map((lang) => normalize(text[lang]));
	const rank = ({ name, benefits }: Food) => {
		const reasons = Object.values(benefits);
		if (both(name).some((text) => text.includes(word.trim()))) return 0;
		if (reasons.some(({ nutrient }) => both(nutrient).some((text) => text.includes(word))))
			return 1;
		if (reasons.some(({ why }) => both(why).some((text) => text.includes(word)))) return 2;
		return 3;
	};

	return foods
		.map((food) => ({ food, rank: rank(food) }))
		.filter((match) => match.rank < 3)
		.sort((a, b) => a.rank - b.rank)
		.map(({ food }) => food);
}
