// Clay menu, copied from dinner_menu_clay_v3.pdf and dessert_menu_clay_v2.pdf.
// Dish names and descriptions stay in English on every language version (as on the printed menu);
// section titles are translated through the dictionaries.
// Prices are in thousand rupiah. Groups split a section into blocks, as on the printed menu.
import type { Translation } from "../i18n";

export interface MenuItem {
	name: string;
	description: string;
	price: string;
}

export interface MenuSection {
	id: string;
	titleKey: keyof Translation;
	noteKey?: keyof Translation;
	groups: MenuItem[][];
}

export const menuSections: MenuSection[] = [
	{
		id: "bread",
		titleKey: "menuSectionBread",
		groups: [[
			{ name: "Clay bread", description: "hand stamped uzbek bread from the wood-fire oven, whipped butter", price: "55" },
			{ name: "Pita bread", description: "warm from the oven", price: "35" },
			{ name: "Za’atar pita", description: "toasted sesame, olive oil", price: "40" },
		]],
	},
	{
		id: "mezze",
		titleKey: "menuSectionMezze",
		noteKey: "menuSectionMezzeNote",
		groups: [[
			{ name: "Classic hummus", description: "whole chickpeas, paprika, olive oil", price: "75" },
			{ name: "Baba ganoush", description: "smoked eggplant, tahini, sesame oil", price: "75" },
			{ name: "Matbucha", description: "slow cooked tomato & pepper, chilli", price: "75" },
			{ name: "Beetroot hummus", description: "chickpeas, roasted beetroot", price: "75" },
			{ name: "Lobio", description: "red & white beans, walnut, herbs", price: "75" },
			{ name: "Muhammara", description: "roasted red pepper, walnut, pomegranate", price: "85" },
			{ name: "Mezze platter for two", description: "all six dips on a copper tray", price: "285" },
		]],
	},
	{
		id: "small-plates",
		titleKey: "menuSectionSmallPlates",
		groups: [
			[
				{ name: "Pumpkin samsa", description: "wood oven pastry, sweet pumpkin, coriander", price: "55" },
				{ name: "Beef samsa", description: "flaky wood oven pastry, onion, cumin, sesame", price: "75" },
			],
			[
				{ name: "Tabbouleh", description: "bulgur, cucumber, mint, parsley, lime", price: "75" },
				{ name: "Charred vegetable salad", description: "eggplant, zucchini, peppers, herbs", price: "85" },
				{ name: "Green salad", description: "baby romaine, asparagus, zucchini, honey mustard", price: "85" },
				{ name: "Crispy eggplant salad", description: "tomato, cream cheese, basil oil, sesame", price: "95" },
				{ name: "Caesar salad", description: "romaine lettuce, tomatoes, grilled chicken breast or king prawns", price: "135 / 165" },
				{ name: "Clay salad", description: "burrata, heirloom tomatoes, basil, pine nuts", price: "165" },
			],
			[
				{ name: "Wood fired mushrooms", description: "mushroom cream, mozzarella, noisette oil", price: "115" },
				{ name: "Roasted bone marrow", description: "lemon & caper sauce, pickled onion, flatbread", price: "165" },
				{ name: "Crispy lamb ribs", description: "pickled shallots, pomegranate", price: "195" },
			],
		],
	},
	{
		id: "mains",
		titleKey: "menuSectionMains",
		groups: [
			[
				{ name: "Chicken thigh skewer", description: "paprika, flatbread, tomato sauce", price: "125" },
				{ name: "Lamb kofta kebab", description: "hand minced, cumin, marinated onion, flatbread", price: "185" },
				{ name: "Whole fish of the day", description: "mint yoghurt, pickled onion, grilled lemon", price: "185" },
				{ name: "Wagyu beef skewer", description: "paprika, red onion, tomato sauce", price: "215" },
				{ name: "Grilled king prawns", description: "garlic butter, parmesan, lime", price: "235" },
			],
			[
				{ name: "Half chicken", description: "crispy skin, garlic butter, tomato sauce, baby potatoes", price: "185" },
				{ name: "Clay pilaf", description: "wagyu beef, basmati rice, carrot, chickpeas, golden raisins, tomato & onion salad", price: "195" },
				{ name: "Baked salmon", description: "zucchini, spinach, mushrooms, garlic & cream", price: "205" },
				{ name: "Lamb chops & golden potatoes", description: "cooked in cast iron, pickled onion, fresh pepper salad", price: "245" },
				{ name: "Slow braised beef", description: "buttery mash, beef jus, herbs", price: "275" },
			],
		],
	},
	{
		id: "dumplings-soups",
		titleKey: "menuSectionDumplingsSoups",
		groups: [
			[
				{ name: "Pumpkin manti", description: "steamed dumplings, sour cream & dill", price: "95" },
				{ name: "Beef manti", description: "steamed dumplings, sour cream & dill", price: "115" },
			],
			[
				{ name: "Chicken soup", description: "quail egg, homemade noodles", price: "95" },
				{ name: "Red lentil soup", description: "sumac, lemon, crisp flatbread", price: "95" },
				{ name: "Beef shurpa", description: "slow simmered broth, potato, chickpeas, clay bread", price: "155" },
			],
		],
	},
	{
		id: "sides",
		titleKey: "menuSectionSides",
		groups: [[
			{ name: "Baby potatoes or french fries", description: "garlic, parmesan", price: "55" },
			{ name: "Mashed potato", description: "butter & cream", price: "55" },
			{ name: "Roasted broccoli", description: "parmesan", price: "65" },
			{ name: "Grilled vegetables", description: "eggplant, peppers, tomato, zucchini", price: "65" },
		]],
	},
	{
		id: "desserts",
		titleKey: "menuSectionDesserts",
		groups: [[
			{ name: "Honey cake", description: "eight layers, sour cream, raspberry, berry compote", price: "95" },
			{ name: "Chak-chak", description: "crisp honey pastry, strawberry sauce", price: "75" },
			{ name: "Pavlova", description: "crisp meringue, baileys, mascarpone cream, mango & passion fruit", price: "95" },
			{ name: "Chocolate fondant", description: "dark chocolate, molten centre, vanilla ice cream, mixed berry compote", price: "95" },
			{ name: "Tiramisu", description: "coffee soaked sponge, vanilla mascarpone", price: "95" },
			{ name: "Saffron crème brûlée", description: "honey & vanilla custard, caramel crust", price: "95" },
		]],
	},
];
