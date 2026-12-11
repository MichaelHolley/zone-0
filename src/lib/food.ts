export type BenefitId =
	'muscle' | 'fuel' | 'recovery' | 'heart' | 'gut' | 'brain' | 'bones' | 'skin' | 'spices';

export type Benefit = { id: BenefitId; title: string; lead: string };

export type Food = {
	name: string;
	vegan: boolean;
	/** Grams of protein per 100 g, as eaten */
	protein?: number;
	benefits: Partial<Record<BenefitId, { nutrient: string; why: string }>>;
};

export const BENEFITS: Benefit[] = [
	{
		id: 'muscle',
		title: 'Muscle',
		lead: 'Protein builds back what training breaks down. Spread 1.6 g per kg of body weight across the day.'
	},
	{
		id: 'fuel',
		title: 'Endurance fuel',
		lead: 'Carbohydrates fill the glycogen that long rides and runs burn through.'
	},
	{
		id: 'recovery',
		title: 'Recovery',
		lead: 'Omega-3 fats and plant polyphenols calm inflammation and soreness between sessions.'
	},
	{
		id: 'heart',
		title: 'Heart and vessels',
		lead: 'Fibre, unsaturated fats and nitrate keep cholesterol and blood pressure in check.'
	},
	{
		id: 'gut',
		title: 'Gut',
		lead: 'Live cultures add good bacteria; fibre is what keeps them fed.'
	},
	{
		id: 'brain',
		title: 'Brain and mood',
		lead: 'The brain runs on fats, choline, vitamin B12 and the flavonoids in deeply coloured plants.'
	},
	{
		id: 'bones',
		title: 'Bones and joints',
		lead: 'Calcium and vitamins D and K keep bones dense; vitamin C makes the collagen in tendons.'
	},
	{
		id: 'skin',
		title: 'Skin',
		lead: 'Vitamin C, vitamin E, carotenoids and zinc protect and repair skin.'
	},
	{
		id: 'spices',
		title: 'Spices',
		lead: 'A teaspoon adds concentrated plant compounds for almost no calories. Use them daily.'
	}
];

export const FOODS: Food[] = [
	{
		name: 'Hemp seeds',
		vegan: true,
		protein: 32,
		benefits: {
			muscle: {
				nutrient: 'Complete plant protein',
				why: 'All essential amino acids, sprinkled on anything.'
			}
		}
	},
	{
		name: 'Chicken breast',
		vegan: false,
		protein: 31,
		benefits: {
			muscle: { nutrient: 'Lean protein', why: 'Almost pure protein with very little fat.' }
		}
	},
	{
		name: 'Pumpkin seeds',
		vegan: true,
		protein: 30,
		benefits: {
			muscle: { nutrient: 'Plant protein', why: 'One of the richest seeds for protein.' },
			skin: { nutrient: 'Zinc', why: 'Zinc is needed for skin repair and wound healing.' }
		}
	},
	{
		name: 'Lean beef',
		vegan: false,
		protein: 26,
		benefits: {
			muscle: { nutrient: 'Protein, creatine', why: 'Also brings iron, zinc and vitamin B12.' }
		}
	},
	{
		name: 'Seitan',
		vegan: true,
		protein: 25,
		benefits: {
			muscle: { nutrient: 'Wheat protein', why: 'Meaty texture and as much protein as beef.' }
		}
	},
	{
		name: 'Canned tuna',
		vegan: false,
		protein: 25,
		benefits: {
			muscle: { nutrient: 'Lean protein', why: 'Cheap, shelf-stable and ready in a minute.' }
		}
	},
	{
		name: 'Peanut butter',
		vegan: true,
		protein: 22,
		benefits: {
			muscle: { nutrient: 'Plant protein', why: 'Protein and calories for hard training weeks.' }
		}
	},
	{
		name: 'Salmon',
		vegan: false,
		protein: 22,
		benefits: {
			muscle: { nutrient: 'Protein, omega-3', why: 'Protein and healthy fats in one fillet.' },
			recovery: {
				nutrient: 'EPA, DHA',
				why: 'Omega-3 fats damp the inflammation hard training causes.'
			},
			heart: {
				nutrient: 'Omega-3',
				why: 'Lowers triglycerides; two portions of oily fish a week.'
			},
			brain: { nutrient: 'DHA', why: 'DHA is a main building block of brain cell membranes.' },
			bones: { nutrient: 'Vitamin D', why: 'One of the few foods with real vitamin D.' },
			skin: { nutrient: 'Omega-3', why: 'Helps keep the skin barrier hydrated.' }
		}
	},
	{
		name: 'Tempeh',
		vegan: true,
		protein: 20,
		benefits: {
			muscle: {
				nutrient: 'Plant protein',
				why: 'Fermented soy, firmer and higher in protein than tofu.'
			},
			gut: { nutrient: 'Fermented soy', why: 'Fermentation makes soy easier to digest.' }
		}
	},
	{
		name: 'Firm tofu',
		vegan: true,
		protein: 16,
		benefits: {
			muscle: { nutrient: 'Complete plant protein', why: 'Soy has all essential amino acids.' },
			bones: { nutrient: 'Calcium', why: 'Calcium-set tofu rivals milk for calcium.' }
		}
	},
	{
		name: 'Eggs',
		vegan: false,
		protein: 13,
		benefits: {
			muscle: {
				nutrient: 'Complete protein',
				why: 'Rich in leucine, the trigger for muscle repair.'
			},
			brain: { nutrient: 'Choline', why: 'The yolk supplies choline for memory signalling.' }
		}
	},
	{
		name: 'Low-fat quark',
		vegan: false,
		protein: 12,
		benefits: {
			muscle: { nutrient: 'Casein', why: 'Slow-digesting protein, a good evening snack.' }
		}
	},
	{
		name: 'Skyr',
		vegan: false,
		protein: 11,
		benefits: {
			muscle: { nutrient: 'Dairy protein', why: 'Twice the protein of regular yogurt.' },
			gut: { nutrient: 'Live cultures', why: 'Fermented with bacteria that support digestion.' }
		}
	},
	{
		name: 'Cottage cheese',
		vegan: false,
		protein: 11,
		benefits: {
			muscle: { nutrient: 'Casein', why: 'Slow release keeps amino acids flowing for hours.' }
		}
	},
	{
		name: 'Edamame',
		vegan: true,
		protein: 11,
		benefits: {
			muscle: { nutrient: 'Plant protein', why: 'Young soybeans with fibre and folate.' }
		}
	},
	{
		name: 'Lentils',
		vegan: true,
		protein: 9,
		benefits: {
			muscle: { nutrient: 'Plant protein', why: 'Protein and fibre for very little money.' },
			heart: {
				nutrient: 'Fibre, potassium',
				why: 'Regular legumes are linked to lower LDL cholesterol.'
			},
			gut: { nutrient: 'Prebiotic fibre', why: 'Resistant starch feeds gut bacteria.' }
		}
	},
	{
		name: 'Chickpeas',
		vegan: true,
		protein: 9,
		benefits: {
			muscle: { nutrient: 'Plant protein', why: 'Pair with grains to cover every amino acid.' },
			gut: { nutrient: 'Fibre', why: 'Fibre that keeps digestion regular and bacteria fed.' }
		}
	},
	{
		name: 'Black beans',
		vegan: true,
		protein: 9,
		benefits: {
			muscle: { nutrient: 'Plant protein', why: 'Protein with iron and plenty of fibre.' },
			heart: {
				nutrient: 'Fibre, anthocyanins',
				why: 'Fibre and dark-skin pigments that support vessels.'
			}
		}
	},
	{
		name: 'Oats',
		vegan: true,
		benefits: {
			fuel: { nutrient: 'Slow carbs', why: 'Steady energy before a long session.' },
			heart: { nutrient: 'Beta-glucan', why: 'Three grams a day lowers LDL cholesterol.' },
			gut: { nutrient: 'Beta-glucan', why: 'Soluble fibre that gut bacteria ferment.' }
		}
	},
	{
		name: 'Rice',
		vegan: true,
		benefits: {
			fuel: { nutrient: 'Fast carbs', why: 'Easy to digest the evening before a big ride.' }
		}
	},
	{
		name: 'Quinoa',
		vegan: true,
		benefits: {
			fuel: {
				nutrient: 'Carbs, complete protein',
				why: 'Fuel that also brings every essential amino acid.'
			}
		}
	},
	{
		name: 'Bananas',
		vegan: true,
		benefits: {
			fuel: { nutrient: 'Carbs, potassium', why: 'Gentle on the stomach in a jersey pocket.' }
		}
	},
	{
		name: 'Dates',
		vegan: true,
		benefits: {
			fuel: { nutrient: 'Natural sugar', why: 'Dense, portable fuel during long efforts.' }
		}
	},
	{
		name: 'Sweet potatoes',
		vegan: true,
		benefits: {
			fuel: { nutrient: 'Carbs', why: 'Refills glycogen with fibre and potassium.' },
			skin: { nutrient: 'Beta-carotene', why: 'Turned into vitamin A, which renews skin cells.' }
		}
	},
	{
		name: 'Beetroot',
		vegan: true,
		benefits: {
			fuel: { nutrient: 'Nitrate', why: 'Can lower the oxygen cost of steady efforts.' },
			heart: { nutrient: 'Nitrate', why: 'Widens blood vessels and lowers blood pressure.' }
		}
	},
	{
		name: 'Tart cherries',
		vegan: true,
		benefits: {
			recovery: {
				nutrient: 'Anthocyanins',
				why: 'Studied for less muscle soreness after hard sessions.'
			}
		}
	},
	{
		name: 'Blueberries',
		vegan: true,
		benefits: {
			recovery: { nutrient: 'Anthocyanins', why: 'Antioxidants that ease exercise stress.' },
			brain: { nutrient: 'Flavonoids', why: 'Linked to better memory in older adults.' }
		}
	},
	{
		name: 'Algae oil',
		vegan: true,
		benefits: {
			recovery: {
				nutrient: 'EPA, DHA',
				why: 'Where fish get their omega-3 from, without the fish.'
			},
			brain: { nutrient: 'DHA', why: 'The only plant source of DHA itself.' }
		}
	},
	{
		name: 'Turmeric',
		vegan: true,
		benefits: {
			spices: {
				nutrient: 'Curcumin',
				why: 'Anti-inflammatory; absorbs far better with black pepper and fat.'
			},
			recovery: {
				nutrient: 'Curcumin',
				why: 'Has reduced muscle soreness after hard exercise in trials.'
			}
		}
	},
	{
		name: 'Curry powder',
		vegan: true,
		benefits: {
			spices: {
				nutrient: 'Curcumin, cumin',
				why: 'A blend built on turmeric, cumin and coriander. Bloom it in oil.'
			}
		}
	},
	{
		name: 'Black pepper',
		vegan: true,
		benefits: {
			spices: { nutrient: 'Piperine', why: 'Multiplies how much curcumin the body absorbs.' }
		}
	},
	{
		name: 'Ginger',
		vegan: true,
		benefits: {
			spices: {
				nutrient: 'Gingerols',
				why: 'Fresh or ground, its gingerols act against inflammation.'
			},
			recovery: { nutrient: 'Gingerols', why: 'Daily ginger has eased muscle pain in trials.' },
			gut: { nutrient: 'Gingerols', why: 'Speeds stomach emptying and calms nausea.' }
		}
	},
	{
		name: 'Cinnamon',
		vegan: true,
		benefits: {
			spices: {
				nutrient: 'Cinnamaldehyde',
				why: 'May lower blood sugar slightly. Prefer Ceylon for daily use.'
			}
		}
	},
	{
		name: 'Chili',
		vegan: true,
		benefits: {
			spices: { nutrient: 'Capsaicin', why: 'Slightly raises energy use and curbs appetite.' }
		}
	},
	{
		name: 'Rosemary',
		vegan: true,
		benefits: {
			spices: {
				nutrient: 'Rosmarinic acid',
				why: 'In a marinade, it cuts harmful compounds from grilling.'
			}
		}
	},
	{
		name: 'Oregano',
		vegan: true,
		benefits: {
			spices: { nutrient: 'Carvacrol', why: 'One of the most antioxidant-dense dried herbs.' }
		}
	},
	{
		name: 'Saffron',
		vegan: true,
		benefits: {
			spices: { nutrient: 'Crocin, safranal', why: 'A pinch a day has lifted low mood in trials.' }
		}
	},
	{
		name: 'Walnuts',
		vegan: true,
		benefits: {
			heart: { nutrient: 'ALA omega-3', why: 'The only nut with a real dose of omega-3.' },
			brain: {
				nutrient: 'ALA, polyphenols',
				why: 'Plant omega-3 and polyphenols that protect nerve cells.'
			}
		}
	},
	{
		name: 'Ground flaxseed',
		vegan: true,
		benefits: {
			heart: { nutrient: 'ALA, lignans', why: 'A few spoons a day lower blood pressure.' },
			gut: { nutrient: 'Fibre', why: 'Grind it first; whole seeds pass straight through.' }
		}
	},
	{
		name: 'Chia seeds',
		vegan: true,
		benefits: {
			heart: { nutrient: 'ALA, fibre', why: 'Plant omega-3 and soluble fibre in one spoon.' }
		}
	},
	{
		name: 'Extra virgin olive oil',
		vegan: true,
		benefits: {
			heart: { nutrient: 'Oleic acid', why: 'The core fat of the Mediterranean diet.' }
		}
	},
	{
		name: 'Avocado',
		vegan: true,
		benefits: {
			heart: {
				nutrient: 'Monounsaturated fat',
				why: 'Swapped for saturated fat, it improves cholesterol.'
			},
			skin: { nutrient: 'Vitamin E', why: 'Fat-soluble antioxidant that guards skin cells.' }
		}
	},
	{
		name: 'Dark chocolate',
		vegan: true,
		benefits: {
			heart: { nutrient: 'Flavanols', why: 'At 70% cocoa or more, flavanols help vessels relax.' }
		}
	},
	{
		name: 'Kefir',
		vegan: false,
		benefits: {
			gut: { nutrient: 'Probiotics', why: 'More bacterial strains than yogurt.' }
		}
	},
	{
		name: 'Sauerkraut',
		vegan: true,
		benefits: {
			gut: { nutrient: 'Probiotics', why: 'Buy it raw; heat kills the live cultures.' }
		}
	},
	{
		name: 'Kimchi',
		vegan: false,
		benefits: {
			gut: { nutrient: 'Probiotics', why: 'Fermented vegetables; most recipes use fish sauce.' }
		}
	},
	{
		name: 'Garlic and onions',
		vegan: true,
		benefits: {
			gut: { nutrient: 'Inulin', why: 'A prebiotic fibre that feeds good bacteria.' }
		}
	},
	{
		name: 'Kiwi',
		vegan: true,
		benefits: {
			gut: { nutrient: 'Fibre, actinidin', why: 'Two a day keep digestion regular.' },
			skin: { nutrient: 'Vitamin C', why: 'One kiwi covers most of a day’s vitamin C.' }
		}
	},
	{
		name: 'Nutritional yeast',
		vegan: true,
		benefits: {
			brain: {
				nutrient: 'Vitamin B12',
				why: 'Fortified flakes supply the B12 nerves need and plants lack.'
			}
		}
	},
	{
		name: 'Leafy greens',
		vegan: true,
		benefits: {
			brain: {
				nutrient: 'Folate, lutein',
				why: 'A daily serving is linked to slower cognitive ageing.'
			},
			bones: { nutrient: 'Vitamin K, calcium', why: 'Vitamin K helps bind calcium into bone.' }
		}
	},
	{
		name: 'Sardines',
		vegan: false,
		benefits: {
			bones: {
				nutrient: 'Calcium, vitamin D',
				why: 'Eaten with their soft bones, a calcium source.'
			}
		}
	},
	{
		name: 'Hard cheese',
		vegan: false,
		benefits: {
			bones: { nutrient: 'Calcium', why: '30 g of Parmesan covers a third of daily calcium.' }
		}
	},
	{
		name: 'Fortified soy milk',
		vegan: true,
		benefits: {
			bones: {
				nutrient: 'Calcium, vitamin D',
				why: 'Matches cow’s milk for calcium when fortified.'
			}
		}
	},
	{
		name: 'Tahini',
		vegan: true,
		benefits: {
			bones: { nutrient: 'Calcium', why: 'Sesame paste with calcium; unhulled has the most.' }
		}
	},
	{
		name: 'Almonds',
		vegan: true,
		benefits: {
			bones: {
				nutrient: 'Calcium, magnesium',
				why: 'Magnesium is part of the bone mineral itself.'
			},
			skin: { nutrient: 'Vitamin E', why: 'A handful covers about half a day’s vitamin E.' }
		}
	},
	{
		name: 'Red bell peppers',
		vegan: true,
		benefits: {
			bones: { nutrient: 'Vitamin C', why: 'Tendons and cartilage need it to make collagen.' },
			skin: { nutrient: 'Vitamin C', why: 'More vitamin C than an orange, for skin collagen.' }
		}
	},
	{
		name: 'Sunflower seeds',
		vegan: true,
		benefits: {
			skin: { nutrient: 'Vitamin E', why: 'A handful covers most of a day’s vitamin E.' }
		}
	},
	{
		name: 'Tomatoes',
		vegan: true,
		benefits: {
			skin: {
				nutrient: 'Lycopene',
				why: 'Cooked with oil, it offers mild protection from sun damage.'
			}
		}
	},
	{
		name: 'Green tea',
		vegan: true,
		benefits: {
			skin: { nutrient: 'EGCG', why: 'Polyphenols that protect skin from UV stress.' }
		}
	}
];
