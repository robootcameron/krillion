/* KRILLION (fan-made) · answer bank
 * Edit this file to add prompts, answers or aliases.
 * Each prompt has 6 tiers, from 0 (most common, 10 pts) to 5 (rarest, 100 pts).
 * An entry is a string, or an array: the first item is shown, the others are aliases.
 * Matching ignores capitals, accents, punctuation, a leading "the" and a trailing "s".
 */
window.KRILLION_BANK = {
  packs: [
    { id: 'food',    name: 'Food & Drink',   blurb: 'Things you eat, sip and argue about.' },
    { id: 'animals', name: 'Wild Things',    blurb: 'Beasts with fins, feathers and stripes.' },
    { id: 'world',   name: 'World & Places', blurb: 'Countries, cities, rivers and peaks.' },
    { id: 'science', name: 'Science & Space', blurb: 'Elements, moons, bones and lights.' },
    { id: 'screens', name: 'Screens & Songs', blurb: 'Films, cartoons, heroes and instruments.' },
    { id: 'play',    name: 'Everyday & Play', blurb: 'Games, jobs, colours and the kitchen sink.' }
  ],

  prompts: [
    /* ================= FOOD & DRINK ================= */
    { id: 'veg', pack: 'food', q: 'Name a vegetable', tiers: [
      ['Carrot', 'Potato', 'Onion', 'Tomato', 'Lettuce', 'Broccoli'],
      ['Celery', 'Cucumber', 'Pumpkin', 'Spinach', 'Cabbage', 'Peas', 'Mushroom', 'Sweet potato', ['Zucchini', 'Courgette'], 'Green beans', 'Kale', 'Garlic'],
      ['Cauliflower', ['Eggplant', 'Aubergine'], ['Bell pepper', 'Pepper', 'Capsicum', 'Sweet pepper'], 'Radish', ['Beetroot', 'Beet'], 'Corn', 'Bok choy', 'Brussels sprouts', 'Spring onion', ['Green onion', 'Scallion'], 'Shallot', 'Yam', 'Avocado', 'Pickle'],
      ['Artichoke', 'Parsnip', 'Okra', 'Asparagus', 'Leek', 'Turnip', ['Chilli', 'Chili'], 'Watercress', ['Arugula', 'Rocket'], 'Olives', 'Snow peas', 'Bean sprouts', 'Collard greens', 'Chard'],
      ['Kohlrabi', 'Daikon', 'Salsify', 'Celeriac', 'Swiss chard', 'Fennel', 'Jerusalem artichoke', 'Cassava', 'Endive', 'Rutabaga', 'Sugar snap peas', 'Napa cabbage', 'Bamboo shoots', 'Lotus root', 'Mustard greens', 'Seaweed', 'Hearts of palm', 'Romanesco'],
      ['Oca', 'Skirret', 'Scorzonera', 'Samphire', 'Fiddlehead', 'Jicama', 'Taro', 'Ube', 'Water chestnut', 'Nori', 'Kelp', 'Dulse', 'Chayote', 'Bitter melon']
    ]},
    { id: 'fruit', pack: 'food', q: 'Name a fruit', tiers: [
      ['Apple', 'Banana', 'Orange', 'Strawberry', 'Grape', 'Watermelon'],
      ['Mango', 'Pineapple', 'Pear', 'Peach', 'Cherry', 'Lemon', 'Lime', 'Avocado'],
      ['Blueberry', 'Raspberry', ['Kiwi', 'Kiwi fruit'], 'Plum', 'Coconut', 'Pomegranate', 'Melon', 'Blackberry', 'Grapefruit', 'Mandarin', 'Clementine', 'Satsuma', 'Olive', 'Blackcurrant', 'Gooseberry', 'Mulberry'],
      ['Apricot', 'Fig', 'Papaya', 'Lychee', ['Passion fruit', 'Passionfruit'], 'Guava', 'Tangerine', 'Nectarine', 'Date', 'Cranberry', 'Cantaloupe', 'Elderberry', 'Jackfruit', 'Pomelo', 'Kumquat', 'Yuzu', 'Redcurrant', 'Honeydew'],
      ['Persimmon', ['Dragon fruit', 'Dragonfruit', 'Pitaya'], ['Star fruit', 'Starfruit', 'Carambola'], 'Durian', 'Quince', 'Tamarind', 'Plantain', 'Blood orange', 'Boysenberry', 'Loganberry', 'Longan', 'Loquat', 'Soursop', ['Custard apple', 'Sugar apple'], 'Breadfruit', 'Tomato', 'Medlar'],
      ['Rambutan', 'Mangosteen', 'Cherimoya', 'Feijoa', 'Salak', 'Jabuticaba', 'Cloudberry', 'Ackee', 'Sapodilla', 'Miracle fruit', 'Langsat', 'Rose apple', 'Eggfruit', 'Marionberry']
    ]},
    { id: 'cheese', pack: 'food', q: 'Name a cheese', tiers: [
      ['Cheddar', 'Mozzarella', ['Parmesan', 'Parmigiano Reggiano', 'Parmigiano'], 'Swiss', 'Cream cheese', 'Feta'],
      ['Brie', 'Gouda', 'Blue cheese', 'Ricotta', 'Camembert', 'Goat cheese', 'Cottage cheese', 'Paneer', 'Mascarpone', 'Monterey Jack', 'Pepper Jack', 'Colby'],
      ['Havarti', 'Edam', 'Gorgonzola', 'Provolone', ['Muenster', 'Munster'], 'Halloumi', 'Raclette', 'Queso fresco', 'American cheese', 'Velveeta', 'Red Leicester'],
      ['Gruyere', 'Manchego', 'Roquefort', 'Stilton', 'Fontina', 'Pecorino', 'Burrata', 'Jarlsberg', 'Asiago', 'Wensleydale', 'Cheshire', 'Double Gloucester', 'Lancashire', 'Cantal', 'Grana Padano', 'Cotija'],
      ['Taleggio', 'Comte', 'Emmental', 'Vacherin', 'Reblochon', 'Epoisses', 'Abondance', 'Beaufort', 'Caerphilly', 'Derby', 'Dunlop', 'Appenzeller', 'Tete de Moine', 'Sbrinz', "Bleu d'Auvergne", 'Neufchatel'],
      ['Mimolette', 'Ossau-Iraty', 'Cabrales', 'Stinking Bishop', 'Casu marzu', 'Livarot', 'Piave', 'Gjetost', 'Brunost', 'Cheez Whiz', 'Queso Oaxaca', 'Chihuahua cheese', 'Kasseri']
    ]},
    { id: 'breakfast', pack: 'food', q: 'Name a food people eat for breakfast', tiers: [
      [['Cereal', 'Cornflakes'], 'Toast', ['Eggs', 'Scrambled eggs', 'Fried eggs', 'Boiled eggs'], 'Pancakes', 'Bacon', 'Oatmeal'],
      ['Waffles', 'Bagel', 'Croissant', ['Yogurt', 'Yoghurt'], 'Sausage', 'Muffin', 'Cinnamon roll', 'Breakfast burrito', 'Porridge', ['Omelette', 'Omelet'], 'Scone', 'Biscuit', 'Hash browns', 'Fruit', 'Banana', 'Granola', 'English muffin', 'Breakfast sandwich'],
      ['French toast', 'Smoothie', 'Crepe', 'Pain au chocolat', 'Crumpet', 'Sausage roll', 'Muesli', 'Yogurt parfait', 'Breakfast bowl', 'Granola bar', 'Bacon sandwich', 'Egg sandwich', 'Blueberry muffin', 'Toast and jam'],
      ['Huevos rancheros', 'Shakshuka', 'Congee', 'Chilaquiles', 'Avocado toast', 'Kedgeree', 'Eggs Benedict', 'Full English breakfast', 'Dim sum', 'Fried rice', 'Nasi goreng', 'Corned beef hash', 'Biscuits and gravy', 'Spanish omelette', 'Tortilla espanola', 'Menemen', 'Labneh'],
      ['Bircher muesli', 'Kaya toast', 'Ful medames', 'Arepas', 'Tamago gohan', 'Vegemite toast', ['Pop-Tart', 'Toaster pastry'], 'Toaster strudel', 'Weetabix', 'Kipper', 'Onigiri', 'Miso soup', 'Black pudding', 'Potato scone', 'Jianbing'],
      ['Syrniki', 'Jok', 'Malawach', 'Champurrado', 'Dosa', 'Idli', 'Upma', 'Poha', 'You tiao', 'Haggis', 'White pudding', 'Foul medames', 'Cheela', 'Mbaazi']
    ]},
    { id: 'hotdrink', pack: 'food', q: 'Name a drink usually served hot', tiers: [
      ['Coffee', 'Tea', ['Hot chocolate', 'Chocolate', 'Hot cocoa', 'Cocoa'], ['Hot milk', 'Warm milk'], 'Herbal tea'],
      ['Cappuccino', 'Latte', 'Espresso', 'Chai', ['Mulled wine', 'Gluhwein'], 'Apple cider', 'Flat white', 'Americano', 'Green tea', 'Black tea', 'Earl Grey', 'Chamomile', 'Peppermint tea'],
      ['Matcha', 'Mocha', 'Hot toddy', 'Irish coffee', 'Cortado', 'Yerba mate', 'Rooibos', 'Chai latte', 'Macchiato', 'Milo', 'Oolong', 'Eggnog', 'Pumpkin spice latte', 'Turkish tea', 'Lemon tea', 'Ginger tea'],
      ['Turkish coffee', 'Butter tea', 'Masala chai', 'Mulled cider', 'Sahlab', 'Egg coffee', 'Hot buttered rum', 'White tea', 'Cafe au lait', 'Vienna coffee', 'Affogato', 'Horlicks', 'Ovaltine', 'Bovril', 'Ristretto', 'Lungo', 'Hot lemonade', 'Spiced cider', 'Karak chai'],
      ['Bicerin', 'Atole', 'Champurrado', 'Ponche', ['Kashmiri pink tea', 'Noon chai'], 'Grog', 'Wassail', 'Jagertee', 'Barley tea', 'Genmaicha', 'Hojicha', 'Gyokuro', 'Pu-erh', 'Lapsang souchong', 'Darjeeling', 'Assam tea', 'English breakfast tea', 'Bone broth', 'Mulled apple juice'],
      ['Suutei tsai', 'Bandrek', 'Bajigur', 'Qishr', 'Mate cocido', 'Shorba']
    ]},
    { id: 'pasta', pack: 'food', q: 'Name a type of pasta', tiers: [
      ['Spaghetti', 'Macaroni', 'Penne', 'Lasagna', 'Ravioli', 'Linguine'],
      ['Fettuccine', 'Rigatoni', 'Fusilli', 'Tortellini', 'Tagliatelle', 'Farfalle', 'Spaghettini'],
      ['Pappardelle', 'Orecchiette', 'Conchiglie', ['Cannelloni', 'Manicotti'], 'Rotini', 'Orzo', 'Gnocchi', 'Tagliolini', 'Ziti', 'Vermicelli', 'Egg noodles', 'Ramen', 'Udon'],
      ['Bucatini', ['Capellini', 'Angel hair'], 'Gemelli', 'Cavatappi', 'Campanelle', 'Ditalini', 'Cavatelli', 'Mafaldine', 'Soba', 'Rice noodles', 'Rotelle', 'Spätzle', 'Paccheri', 'Lumache', 'Fideo'],
      ['Radiatori', 'Fregola', 'Strozzapreti', 'Malloreddus', 'Trofie', 'Pastina', 'Sagnarelli', 'Alphabet pasta', 'Stelline', 'Acini di pepe', 'Anelli', 'Creste di gallo'],
      ['Filindeu', 'Ciriole', 'Tonnarelli', 'Cencioni', 'Capunti', 'Mostaccioli', 'Tortiglioni', 'Dischi volanti', 'Strascinati']
    ]},
    { id: 'topping', pack: 'food', q: 'Name a pizza topping', tiers: [
      [['Pepperoni', 'Pepperoni sausage'], ['Cheese', 'Extra cheese'], 'Mushroom', 'Onion', 'Sausage', 'Tomato'],
      ['Olives', ['Bell peppers', 'Capsicum', 'Pepper', 'Sweet peppers'], 'Ham', 'Pineapple', 'Bacon', 'Basil', 'Salami', 'Red onion', 'Garlic', 'Oregano', 'Cherry tomatoes', 'Pesto'],
      ['Jalapenos', 'Spinach', 'Chicken', ['Anchovies', 'Anchovy'], 'Sweetcorn', 'Artichoke', 'BBQ chicken', 'Beef', 'Feta', 'Mozzarella', 'Broccoli', 'Tuna'],
      ['Prosciutto', ['Parma ham'], ['Arugula', 'Rocket'], 'Goat cheese', 'Capers', 'Figs', 'Tofu', 'Lamb', 'Sun-dried tomatoes', 'Kale', ['Prawns', 'Shrimp'], 'Meatballs', ['Eggplant', 'Aubergine'], ['Zucchini', 'Courgette'], 'Blue cheese', 'Halloumi', 'Olive oil', ['Chilli flakes', 'Chili flakes', 'Red pepper flakes'], 'Hot sauce', 'Ranch', 'BBQ sauce', 'Truffle', 'Pine nuts', 'Caramelized onions'],
      ['Mortadella', 'Nduja', 'Gorgonzola', 'Bresaola', 'Pear', 'Potato', 'Smoked salmon', 'Brie', 'Sweet potato', 'Apple', 'Avocado', 'Pancetta', 'Speck', 'Guanciale', 'Ricotta', 'Burrata', 'Camembert', 'Sauerkraut', 'Kimchi', 'Banana peppers', 'Buffalo chicken', 'Pulled pork'],
      ['Reindeer', 'Kangaroo', 'Bottarga', 'Lardo', 'Black garlic', 'Cricket', 'Haggis', 'Alligator', 'Wagyu', 'Caviar', 'Gold leaf', 'Escargot', 'Frog legs', 'Durian', 'Chocolate', 'Strawberries', 'Peanut butter', 'Ostrich', 'Venison']
    ]},
    { id: 'dessert', pack: 'food', q: 'Name a dessert', tiers: [
      ['Ice cream', 'Cake', 'Cookie', 'Brownie', 'Pie', ['Donut', 'Doughnut']],
      ['Cheesecake', 'Cupcake', 'Chocolate cake', 'Apple pie', 'Pudding', 'Tiramisu', 'Custard', 'Mousse', 'Eclair', 'Macaron', 'Churros', 'Sundae', 'Gelato', 'Sorbet', 'Crumble', 'Trifle', 'Mochi', 'Waffle'],
      ['Crème brûlée', 'Panna cotta', 'Baklava', 'Pavlova', 'Cannoli', 'Flan', 'Banoffee pie', 'Lava cake', 'Red velvet cake', 'Carrot cake', 'Lemon tart', 'Key lime pie', 'Bread pudding', 'Rice pudding', 'Profiteroles', 'Mille-feuille', 'Basque cheesecake', 'Pastel de nata', 'Gulab jamun', 'Black forest gateau', 'Sticky toffee pudding', 'Treacle tart', 'Peach cobbler', 'Jelly roll'],
      ['Opera cake', 'Tarte tatin', 'Clafoutis', 'Madeleine', 'Financier', 'Baked Alaska', 'Croquembouche', 'Zabaglione', 'Bananas Foster', ['Knafeh', 'Kunafa'], 'Basbousa', 'Halo-halo', 'Bingsu', 'Tanghulu', 'Lamington', 'Sachertorte', 'Kouign-amann', 'Prinsesstårna', 'Paris-Brest', 'Religieuse', 'Kladdkaka', 'Torta caprese', 'Cassata', 'Eton mess', 'Sussex pond pudding'],
      ['Tarte tropézienne', 'Bombe glacée', 'Peach Melba', 'Diplomat pudding', 'Zuccotto', "Ma'amoul", 'Kulfi', 'Falooda', 'Prekmurska gibanica', 'Kremšnita', 'Pão de ló', 'Tocino de cielo', 'Tarta de Santiago', 'Tres leches cake', 'Bienenstich', 'Dampfnudel', 'Kaiserschmarrn', 'Ras malai', 'Shrikhand', 'Sandesh', 'Mishti doi', 'Cendol', 'Ais kacang', 'Kue lapis', 'Klepon'],
      ['Serradura', 'Bolo de bolacha', 'Cocada amarela', 'Chhena poda', 'Phirni', 'Sheer khurma', 'Es teler', 'Buko pandan', 'Oeufs à la neige', 'Île flottante', 'Puits d’amour', 'Omelette surprise', 'Khabeesa', 'Chakery', 'Sagu', 'Toucinho do céu', 'Pudim Abade de Priscos', 'Arroz doce', 'Tarta de la abuela']
    ]},

    /* ================= ANIMALS ================= */
    { id: 'waterbird', pack: 'animals', q: 'Name a bird that lives in or by water', tiers: [
      ['Duck', 'Swan', 'Pelican', 'Seagull', 'Penguin', 'Flamingo'],
      ['Heron', 'Kingfisher', 'Stork', 'Cormorant', 'Puffin', 'Osprey'],
      ['Albatross', 'Loon', 'Coot', 'Grebe', 'Gannet', 'Crane', 'Mallard', 'Teal'],
      ['Spoonbill', 'Avocet', 'Ibis', 'Petrel', 'Shearwater', 'Merganser', 'Oystercatcher', 'Sandpiper', 'Plover'],
      ['Skua', 'Booby', 'Frigatebird', 'Anhinga', 'Jacana', 'Dipper', 'Curlew', 'Godwit', 'Turnstone'],
      ['Shoebill', 'Sunbittern', 'Torrent duck', 'Ibisbill', 'Finfoot']
    ]},
    { id: 'wildcat', pack: 'animals', q: 'Name a wild cat species', tiers: [
      ['Lion', 'Tiger', 'Leopard', 'Cheetah', 'Jaguar', ['Cougar', 'Puma', 'Mountain lion']],
      ['Lynx', 'Bobcat', 'Panther', 'Snow leopard', 'Ocelot', 'Serval'],
      ['Caracal', 'Clouded leopard', 'Fishing cat', 'Margay', ["Pallas's cat"], 'European wildcat', 'Jungle cat'],
      ['Flat-headed cat', 'Rusty-spotted cat', 'Black-footed cat', 'Andean mountain cat', 'Oncilla', 'Pampas cat', 'Iberian lynx'],
      ['Jaguarundi', 'Marbled cat', 'Bornean bay cat', 'Asiatic golden cat', 'Leopard cat', 'Chinese mountain cat'],
      ['Kodkod', ['Guigna'], 'Iriomote cat', 'Sunda leopard cat']
    ]},
    { id: 'stripes', pack: 'animals', q: 'Name an animal with stripes', tiers: [
      ['Zebra', 'Tiger', 'Skunk', 'Bumblebee', 'Clownfish', 'Chipmunk'],
      ['Hyena', 'Okapi', 'Tapir', 'Coral snake', 'Zebra finch', 'Garter snake'],
      ['Lionfish', 'Numbat', 'Emperor angelfish', 'Striped marlin', 'Banded mongoose', 'Wasp', 'King snake'],
      ['Thylacine', 'Zebra shark', 'Tiger barb', 'Striped possum', 'Zebra duiker', 'Banded krait'],
      ['Striped pyjama squid', 'Zebra pleco', 'Bumblebee goby', 'Zebra moray', 'Zebra mussel', 'Banded archerfish'],
      ['Zebra mantis shrimp', 'Striped raphael catfish', 'Bumblebee millipede', 'Zebra nerite']
    ]},
    { id: 'marsupial', pack: 'animals', q: 'Name a marsupial', tiers: [
      ['Kangaroo', 'Koala', 'Possum', 'Wallaby', 'Wombat', 'Opossum'],
      ['Tasmanian devil', 'Sugar glider', 'Quokka', 'Wallaroo', 'Bilby', 'Bandicoot'],
      ['Tree kangaroo', 'Quoll', 'Pademelon', 'Bettong', 'Numbat', 'Ringtail possum', 'Rock-wallaby'],
      ['Antechinus', 'Dunnart', 'Cuscus', 'Potoroo', 'Feathertail glider', 'Planigale'],
      ['Kultarr', 'Kowari', 'Mulgara', 'Monito del monte', 'Musky rat-kangaroo', ['Water opossum', 'Yapok']],
      ['Kaluta', 'Ningaui', 'Dibbler', "Gilbert's potoroo", 'Red-tailed phascogale']
    ]},
    { id: 'farm', pack: 'animals', q: 'Name an animal you would find on a farm', tiers: [
      ['Cow', 'Pig', 'Chicken', 'Sheep', 'Horse', 'Goat'],
      ['Duck', 'Dog', 'Cat', 'Donkey', 'Turkey', 'Rooster', 'Bull', 'Calf'],
      ['Llama', 'Alpaca', 'Goose', 'Rabbit', 'Ox', ['Bee', 'Honey bee']],
      ['Quail', 'Pheasant', 'Mule', 'Water buffalo', 'Guinea fowl', 'Peacock'],
      ['Yak', 'Emu', 'Ostrich', 'Guinea pig', 'Zebu', 'Bactrian camel'],
      [['Mithun', 'Gayal'], 'Poitou donkey', 'Soay sheep', 'Mangalitsa']
    ]},
    { id: 'reptile', pack: 'animals', q: 'Name a reptile', tiers: [
      ['Snake', 'Lizard', 'Turtle', 'Crocodile', 'Alligator', 'Gecko'],
      ['Komodo dragon', 'Chameleon', 'Iguana', 'Tortoise', 'Cobra', 'Python'],
      ['Anaconda', 'Rattlesnake', 'Monitor lizard', 'Skink', 'Caiman', ['Boa constrictor', 'Boa']],
      ['Tuatara', 'Gharial', 'Slow worm', 'Basilisk', 'Gila monster', 'Caiman lizard', ['Water moccasin', 'Cottonmouth'], 'Copperhead'],
      ['Thorny devil', 'Sungazer', 'Beaded lizard', 'Mata mata', 'Armadillo girdled lizard', 'Flying dragon', 'Frilled lizard', 'Leatherback sea turtle'],
      ['Pinocchio lizard', "Parson's chameleon", 'Satanic leaf-tailed gecko', "Jackson's chameleon"]
    ]},
    { id: 'desert', pack: 'animals', q: 'Name an animal that lives in the desert', tiers: [
      ['Camel', 'Snake', 'Scorpion', 'Lizard', 'Coyote', 'Rattlesnake'],
      ['Fennec fox', 'Meerkat', 'Kangaroo rat', 'Roadrunner', 'Jackrabbit', 'Tortoise', 'Dromedary'],
      ['Gila monster', 'Jerboa', 'Addax', 'Oryx', 'Ostrich', 'Hyena'],
      ['Thorny devil', 'Sand cat', 'Sidewinder', 'Chuckwalla', 'Kit fox', 'Spadefoot toad'],
      ['Saiga antelope', 'Namib sand gecko', 'Palmato gecko', 'Shovel-snouted lizard', 'Golden mole', ['Camel spider', 'Solifugid']],
      ['Gundi', 'Rhim gazelle', 'Desert pupfish', "Cuvier's gazelle"]
    ]},    { id: 'insect', pack: 'animals', q: 'Name an insect', tiers: [
      ['Ant', 'Bee', 'Butterfly', 'Fly', 'Mosquito', 'Beetle'],
      ['Wasp', 'Moth', 'Ladybug', 'Dragonfly', 'Grasshopper', 'Cricket', 'Cockroach', 'Bumblebee', 'Caterpillar', 'Termite', 'Firefly', 'Praying mantis', 'Hornet', 'Cicada', 'Aphid'],
      ['Stick insect', 'Locust', 'Earwig', 'Weevil', 'Stink bug', 'June bug', 'Silverfish', 'Mayfly', 'Caddisfly', 'Lacewing', 'Katydid', 'Leafhopper', 'Planthopper', 'Treehopper', 'Froghopper', 'Water strider', 'Dung beetle', 'Scarab', 'Stag beetle', 'Monarch butterfly', 'Yellowjacket', 'Bullet ant', 'Assassin bug', 'Bedbug', 'Head louse', 'Flea', 'Mantis', 'Carpenter ant'],
      ['Goliath beetle', 'Hercules beetle', 'Atlas moth', 'Luna moth', "Death's-head hawkmoth", 'Spotted lanternfly', 'Dobsonfly', 'Velvet ant', 'Fig wasp', 'Ichneumon wasp', 'Tarantula hawk', 'Honeypot ant', 'Army ant', 'Leafcutter ant', 'Carpenter bee', 'Orchid bee', 'Sweat bee', 'Hoverfly', 'Robber fly', 'Bee fly', 'Scorpionfly', 'Snakefly', 'Stonefly', 'Booklouse', 'Barklouse', 'Thrips', 'Giant water bug', 'Tsetse fly', 'Botfly', 'Cuckoo wasp', 'Jewel wasp', 'Emerald cockroach wasp', 'Giant silk moth', 'Comet moth', 'Madagascan moon moth'],
      ['Giraffe weevil', 'Picasso bug', 'Thorn bug', "Devil's flower mantis", 'Orchid mantis', 'Spiny flower mantis', 'Hercules moth', 'White witch moth', 'Bocydium globulare', 'Exploding ant', 'Turtle ant', 'Cicada killer', 'Giant ichneumon wasp', 'Sabre wasp', 'Panda ant', 'Blue morpho', 'Peacock butterfly', 'Hickory horned devil', 'Saddleback caterpillar', 'Io moth', 'Rosy maple moth', 'Puss moth', 'Dragon mantis', "Devil's coach horse"],
      ["Wallace's giant bee", 'Titan beetle', 'Giant burrowing cockroach', 'Little Barrier Island giant weta', 'Cook Strait giant weta', 'Sia ferox', 'Giant palo verde beetle', 'Mormon cricket', 'Umbonia crassicornis', 'Camponotus saundersi', 'Cephalotes atratus', 'Euderus set', 'Dinocampus coccinellae', 'Glyptapanteles']
    ]},

    /* ================= WORLD & PLACES ================= */
    { id: 'desertworld', pack: 'world', q: 'Name a desert', tiers: [
      ['Sahara', 'Gobi', 'Mojave', 'Kalahari', 'Sonoran', 'Arabian'],
      ['Atacama', 'Thar', 'Namib', 'Syrian', 'Patagonian', 'Great Victoria', 'Great Sandy', 'Chihuahuan', 'Taklamakan', ['Rub al Khali', "Rub' al Khali", 'Empty Quarter'], 'Great Basin', 'Karakum', 'Kyzylkum'],
      ['Dasht-e Kavir', 'Dasht-e Lut', 'Lut Desert', 'Badain Jaran', 'Tengger', 'Simpson', 'Gibson', 'Tanami', 'Colorado Desert', 'Baja California desert', 'Sechura', 'Monte', 'Registan', 'Thal', 'Chalbi', 'Danakil', 'Nubian', 'Libyan Desert', 'Eastern Desert', 'Ogaden', 'Kgalagadi', 'Karoo', 'Ustyurt', 'Saryesik-Atyrau', 'Muyunkum', 'Ténéré'],
      ['White Sands', 'Black Rock Desert', 'Alvord', 'Carcross', 'Lençóis Maranhenses', 'Sossusvlei', 'Ferlo', 'Bayuda', 'Richtersveld', 'Sperrgebiet', 'Dasht-e Margo', 'Kharan', 'Lop Desert', 'Kumtag', 'Hami', 'Gurbantünggüt', 'Mu Us', 'Horqin', 'Kubuqi', 'Ulan Buh', 'Qaidam', 'Ordos', 'Dzungaria', 'Moyynkum', 'Taukum', 'Cholistan'],
      ['Arava', 'Judean Desert', 'Sinai', 'Negev', 'Sistan', 'Tanezrouft', 'Erg Chebbi', 'Erg Chigaga', 'Grand Erg Oriental', 'Grand Erg Occidental', 'Idehan Ubari', 'Murzuq', 'Jufra', 'Kufra', 'Rig-e Jenn', 'Hamada el Hamra', 'Rebiana', 'Selima', 'La Guajira', 'Puna de Atacama', 'Hamada de Tinrhert', 'Tademait', 'Tidikelt'],
      ['Aral Karakum', 'Arys Karakum', 'Pribalkhash', 'Sarygamysh', 'Dasht-e Khash', 'Dasht-e Naomid', 'Erg Iguidi', 'Erg Raoui', 'Erg Berabish', 'Erg Sheren', 'Azaouad', 'Sahara el Beyda', 'Hamada al-Hamra', 'Serir']
    ]},
    { id: 'eu', pack: 'world', q: 'Name a country in Europe', tiers: [
      ['France', 'Germany', 'Italy', 'Spain', 'United Kingdom', 'Portugal'],
      ['Greece', 'Netherlands', 'Sweden', 'Norway', 'Poland', 'Ireland', 'Ukraine', 'Russia'],
      ['Switzerland', 'Belgium', 'Austria', 'Denmark', 'Finland', ['Czech Republic', 'Czechia'], 'Belarus', 'Slovakia', 'Slovenia'],
      ['Croatia', 'Iceland', 'Hungary', 'Romania', 'Bulgaria', 'Serbia', 'Albania', ['Bosnia and Herzegovina', 'Bosnia'], 'Lithuania', 'Cyprus', 'Turkey'],
      ['Luxembourg', 'Montenegro', 'North Macedonia', 'Moldova', 'Estonia', 'Latvia'],
      ['Liechtenstein', 'San Marino', 'Andorra', 'Monaco', 'Vatican City', 'Malta', 'Kosovo']
    ]},
    { id: 'africa', pack: 'world', q: 'Name a country in Africa', tiers: [
      ['Egypt', 'South Africa', 'Nigeria', 'Kenya', 'Morocco', 'Ethiopia'],
      ['Algeria', 'Ghana', 'Tanzania', 'Uganda', 'Tunisia', 'Zimbabwe', 'Angola'],
      ['Senegal', 'Namibia', 'Botswana', 'Madagascar', 'Libya', 'Sudan', 'Niger', 'Chad', 'Guinea', 'Sierra Leone', 'South Sudan', ['Ivory Coast', "Côte d'Ivoire"]],
      ['Rwanda', 'Mali', 'Zambia', 'Cameroon', 'Mozambique', 'Somalia', 'Benin', 'Burkina Faso', 'Liberia', 'Malawi'],
      ['Eswatini', 'Lesotho', 'Djibouti', 'Gabon', 'Mauritania', 'Togo', 'Gambia', 'Eritrea', ['Republic of the Congo', 'Congo-Brazzaville'], ['Democratic Republic of the Congo', 'DR Congo', 'Congo-Kinshasa']],
      ['Sao Tome and Principe', 'Comoros', 'Guinea-Bissau', 'Equatorial Guinea', 'Burundi', ['Cape Verde', 'Cabo Verde']]
    ]},
    { id: 'asia', pack: 'world', q: 'Name a country in Asia', tiers: [
      ['China', 'Japan', 'India', 'South Korea', 'Thailand', 'Vietnam'],
      ['Indonesia', 'Philippines', 'Malaysia', 'Pakistan', 'Saudi Arabia', 'Turkey'],
      ['Iran', 'Israel', 'Iraq', 'Kazakhstan', 'Singapore', 'Sri Lanka', 'Syria', 'Jordan', 'Lebanon'],
      ['Nepal', 'Cambodia', 'Mongolia', 'Myanmar', 'Bangladesh', 'Uzbekistan', 'Afghanistan', 'North Korea', 'Oman', 'Yemen'],
      ['Bhutan', 'Laos', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan', 'Azerbaijan', 'Kuwait', 'Georgia', 'Armenia', 'Taiwan'],
      ['Brunei', 'Timor-Leste', 'Maldives', 'Bahrain', 'Qatar']
    ]},
    { id: 'usstate', pack: 'world', q: 'Name a US state', tiers: [
      ['California', 'Texas', 'Florida', 'New York', 'Hawaii', 'Alaska'],
      ['Ohio', 'Illinois', 'Georgia', 'Arizona', 'Washington', 'Colorado'],
      ['Nevada', 'Michigan', 'Oregon', 'Pennsylvania', 'Massachusetts', 'Tennessee', 'Virginia', 'New Jersey', 'North Carolina'],
      ['Montana', 'Utah', 'Kansas', 'Iowa', 'Mississippi', 'Alabama', 'Louisiana', 'Kentucky', 'Minnesota'],
      ['Vermont', 'Delaware', 'Wyoming', 'North Dakota', 'New Hampshire', 'Rhode Island', 'Missouri', 'Maryland', 'Wisconsin', 'Indiana', 'West Virginia'],
      ['South Dakota', 'Nebraska', 'Idaho', 'Arkansas', 'Connecticut', 'Oklahoma', 'New Mexico']
    ]},
    { id: 'river', pack: 'world', q: 'Name a river', tiers: [
      ['Nile', 'Amazon', 'Mississippi', 'Thames', 'Yangtze', 'Danube'],
      ['Ganges', 'Seine', 'Rhine', 'Colorado', 'Volga', 'Mekong'],
      ['Tigris', 'Euphrates', 'Congo', 'Niger', 'Indus', 'Yellow River', 'Missouri', 'Ohio', 'Rio Grande', 'Brahmaputra'],
      ['Orinoco', 'Zambezi', 'Murray', 'Rhone', 'Loire', 'Elbe', 'Irrawaddy', ['St. Lawrence', 'Saint Lawrence']],
      ['Ob', 'Lena', 'Yenisei', 'Amur', 'Parana', 'Mackenzie'],
      ['Salween', 'Omo', 'Aldan', 'Vilyuy', 'Kama', 'Benue']
    ]},
    { id: 'mountain', pack: 'world', q: 'Name a mountain', tiers: [
      ['Mount Everest', 'Mount Kilimanjaro', 'Mont Blanc', 'Mount Fuji', 'Mount Olympus', 'Ben Nevis'],
      ['K2', ['Denali', 'Mount McKinley'], 'Matterhorn', 'Mount Etna', 'Mount Sinai', 'Table Mountain'],
      ['Mount Rainier', 'Mount Vesuvius', 'Mount Elbrus', 'Aconcagua', 'Mount Cook', 'Mount Rushmore', 'Mount St. Helens'],
      ['Mount Kenya', 'Mount Whitney', 'Mount Kosciuszko', 'Mount Teide', 'Mount Ararat', 'Mount Cameroon', 'Mount Hood', 'Mount Logan'],
      ['Mount Vinson', 'Mount Thor', 'Mount Erebus', 'Popocatepetl', 'Cerro Torre', 'Mount Fitz Roy', 'Half Dome'],
      ['Chimborazo', 'Mount Roraima', 'Mount Mabu', 'Mount Waddington']
    ]},
    { id: 'auscity', pack: 'world', q: 'Name a city in Australia', tiers: [
      ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra'],
      ['Gold Coast', 'Hobart', 'Darwin', 'Newcastle', 'Cairns', 'Wollongong', 'Sunshine Coast', 'Central Coast'],
      ['Geelong', 'Townsville', 'Toowoomba', 'Ballarat', 'Bendigo', 'Alice Springs', 'Port Macquarie', 'Bathurst'],
      ['Launceston', 'Mackay', 'Rockhampton', 'Bunbury', 'Coffs Harbour', 'Wagga Wagga', 'Mandurah', 'Shepparton', 'Mildura'],
      ['Kalgoorlie', 'Broome', 'Byron Bay', 'Port Augusta', 'Mount Isa', 'Karratha', 'Geraldton', 'Esperance', 'Exmouth'],
      ['Oodnadatta', 'Longreach', 'Birdsville', 'Coober Pedy', 'Yackandandah']
    ]},

    /* ================= SCIENCE & SPACE ================= */
    { id: 'element', pack: 'science', q: 'Name a chemical element', tiers: [
      ['Hydrogen', 'Oxygen', 'Carbon', 'Gold', 'Silver', 'Iron'],
      ['Helium', 'Nitrogen', 'Sodium', 'Calcium', 'Copper', ['Aluminum', 'Aluminium'], 'Tin', 'Neon', 'Lead', 'Zinc'],
      ['Potassium', 'Magnesium', 'Mercury', 'Fluorine', 'Phosphorus', 'Chlorine', ['Sulfur', 'Sulphur'], 'Silicon', 'Uranium', 'Titanium', 'Platinum', 'Nickel'],
      ['Lithium', 'Bromine', 'Argon', 'Iodine', 'Cobalt', 'Manganese', 'Chromium', 'Tungsten', 'Vanadium', 'Barium', 'Boron', 'Beryllium', 'Selenium', 'Radium'],
      ['Palladium', 'Plutonium', 'Krypton', 'Xenon', 'Radon', 'Bismuth', 'Cadmium', ['Cesium', 'Caesium'], 'Gallium', 'Germanium', 'Hafnium', 'Indium', 'Antimony', 'Molybdenum', 'Niobium', 'Osmium', 'Rhodium', 'Ruthenium', 'Scandium', 'Strontium', 'Tantalum', 'Tellurium', 'Thallium', 'Thorium', 'Yttrium', 'Zirconium', 'Arsenic', 'Rubidium', 'Iridium', 'Rhenium'],
      ['Polonium', 'Astatine', 'Francium', 'Actinium', 'Protactinium', 'Neptunium', 'Americium', 'Curium', 'Berkelium', 'Californium', 'Einsteinium', 'Fermium', 'Mendelevium', 'Nobelium', 'Lawrencium', 'Rutherfordium', 'Dubnium', 'Seaborgium', 'Bohrium', 'Hassium', 'Meitnerium', 'Darmstadtium', 'Roentgenium', 'Copernicium', 'Nihonium', 'Flerovium', 'Moscovium', 'Livermorium', 'Tennessine', 'Oganesson', 'Lanthanum', 'Cerium', 'Praseodymium', 'Neodymium', 'Promethium', 'Samarium', 'Europium', 'Gadolinium', 'Terbium', 'Dysprosium', 'Holmium', 'Erbium', 'Thulium', 'Ytterbium', 'Lutetium', 'Technetium']
    ]},
    { id: 'moon', pack: 'science', q: 'Name a moon of a planet in our solar system', tiers: [
      [['Moon', 'Luna'], 'Io', 'Europa', 'Ganymede', 'Callisto', 'Titan'],
      ['Enceladus', 'Triton', 'Phobos', 'Deimos', 'Charon', 'Rhea'],
      ['Iapetus', 'Dione', 'Tethys', 'Mimas', 'Titania', 'Oberon'],
      ['Miranda', 'Umbriel', 'Ariel', 'Hyperion', 'Phoebe', 'Nereid', 'Nix', 'Hydra'],
      ['Proteus', 'Amalthea', 'Metis', 'Caliban', 'Sycorax', 'Larissa', 'Kerberos', 'Styx'],
      ['Kiviuq', 'Paaliaq', 'Ijiraq', 'Thrymr', 'Fenrir', 'Trinculo']
    ]},
    { id: 'dino', pack: 'science', q: 'Name a dinosaur', tiers: [
      [['Tyrannosaurus rex', 'T. rex', 'Tyrannosaurus'], 'Triceratops', 'Velociraptor', 'Stegosaurus', 'Brachiosaurus', 'Diplodocus'],
      ['Spinosaurus', 'Ankylosaurus', 'Allosaurus', 'Iguanodon', 'Parasaurolophus', 'Brontosaurus', 'Apatosaurus'],
      ['Therizinosaurus', 'Carnotaurus', 'Dilophosaurus', 'Gallimimus', 'Deinonychus', 'Pachycephalosaurus', 'Baryonyx'],
      ['Archaeopteryx', 'Compsognathus', 'Utahraptor', 'Ceratosaurus', 'Maiasaura', 'Citipati', 'Kentrosaurus', 'Corythosaurus'],
      ['Cryolophosaurus', 'Mamenchisaurus', 'Concavenator', 'Amargasaurus', 'Microraptor', 'Nigersaurus', 'Ouranosaurus'],
      ['Yi qi', 'Halszkaraptor', 'Zhenyuanlong', 'Deinocheirus', 'Bajadasaurus']
    ]},
    { id: 'bone', pack: 'science', q: 'Name a bone in the human body', tiers: [
      ['Skull', 'Rib', 'Femur', ['Spine', 'Backbone', 'Vertebral column'], 'Pelvis', 'Jaw'],
      [['Collarbone', 'Clavicle'], ['Shoulder blade', 'Scapula'], 'Tibia', 'Fibula', 'Humerus', 'Radius'],
      ['Ulna', 'Sternum', ['Patella', 'Kneecap'], ['Mandible', 'Jawbone'], 'Carpal', 'Tarsal'],
      ['Coccyx', 'Hyoid', 'Vomer', 'Talus', ['Calcaneus', 'Heel bone'], ['Zygomatic bone', 'Cheekbone']],
      ['Malleus', 'Incus', 'Stapes', 'Ethmoid bone', 'Sphenoid bone', 'Lacrimal bone'],
      ['Pisiform', 'Triquetrum', 'Hamate', 'Capitate', 'Trapezoid bone']
    ]},
    { id: 'graphy', pack: 'science', q: 'Name a field of study that ends in -graphy', tiers: [
      ['Geography', 'Photography', 'Cartography', 'Oceanography', 'Typography', 'Calligraphy'],
      ['Biography', 'Choreography', 'Cryptography', 'Demography', 'Bibliography', 'Radiography', 'Mammography'],
      ['Hydrography', 'Topography', 'Graphology', 'Orthography', 'Metallography', 'Historiography', 'Sonography'],
      ['Lexicography', 'Epigraphy', 'Paleogeography', 'Ethnography', 'Chromatography', 'Tomography', 'Iconography'],
      ['Selenography', 'Uranography', 'Xylography', 'Chalcography', 'Petrography', 'Spectrography'],
      ['Areography', 'Anemography', 'Seismography', 'Xerography', 'Chromolithography']
    ]},
    { id: 'rock', pack: 'science', q: 'Name a type of rock', tiers: [
      ['Granite', 'Marble', 'Limestone', 'Sandstone', 'Basalt', 'Obsidian'],
      ['Quartzite', 'Slate', 'Chalk', 'Pumice', 'Shale', 'Flint', 'Coal'],
      ['Gneiss', 'Gabbro', 'Diorite', 'Rhyolite', 'Andesite', 'Conglomerate', 'Mudstone', 'Siltstone'],
      ['Schist', 'Peridotite', 'Pegmatite', 'Tuff', 'Breccia', ['Dolerite', 'Diabase']],
      ['Kimberlite', 'Dunite', 'Eclogite', 'Anorthosite', 'Serpentinite', 'Greywacke', 'Hornfels'],
      ['Carbonatite', 'Lamproite', 'Larvikite', 'Migmatite', 'Trondhjemite']
    ]},
    { id: 'light', pack: 'science', q: 'Name something that produces light', tiers: [
      [['Sun', 'Sunlight'], 'Fire', ['Light bulb', 'Bulb'], 'Candle', 'Lightning', 'Star'],
      ['Torch', 'Lamp', 'Flashlight', ['Firefly', 'Fireflies', 'Lightning bug'], 'Bonfire', 'Lantern', 'Phone', ['Phone screen', 'Screen'], 'TV', ['Computer monitor', 'Monitor'], 'Match', 'Lighter', 'Fireworks', 'Fireplace', 'Campfire', ['Street light', 'Street lamp', 'Streetlight'], 'Fairy lights', 'Christmas lights'],
      ['Glow stick', 'Neon sign', ['Neon light', 'Neon'], 'Laser', 'Sparkler', 'Lava', ['Headlight', 'Car headlights'], 'LED', ['Fluorescent lamp', 'Fluorescent light'], 'Moon', 'Meteor', 'Comet', 'Oil lamp', 'Gas lamp', 'Spotlight', 'Searchlight', 'Strobe light', 'Traffic light', 'Flare', 'Firecracker', 'Ember', 'Sparks', 'Plasma ball', 'Blacklight'],
      ['Anglerfish', ['Angler fish'], 'Jellyfish', 'Firefly squid', ['Glow worm', 'Glowworm'], ['Phosphorescent plankton', 'Bioluminescent plankton'], 'Aurora', 'Northern lights', 'Welding arc', 'Fiber optic cable', 'Glow in the dark paint'],
      ['Foxfire', 'Railroad worm', "Jack-o'-lantern mushroom", 'Bioluminescent bacteria', 'Lanternfish', 'Dinoflagellate', 'Arc lamp', 'Mercury vapor lamp', 'Sodium lamp', 'Glow-in-the-dark stars'],
      ['Crystal jelly', 'Sea firefly', 'Pholas dactylus', 'Pyrophorus', 'Latia neritoides', 'Cherenkov radiation']
    ]},    { id: 'constellation', pack: 'science', q: 'Name a constellation', tiers: [
      ['Orion', 'Ursa Major', 'Cassiopeia', 'Leo', 'Taurus', 'Scorpius'],
      ['Gemini', 'Virgo', 'Libra', 'Sagittarius', 'Aquarius', 'Pisces', 'Cancer', 'Aries', 'Capricorn', 'Canis Major', 'Cygnus', 'Pegasus', 'Ursa Minor', 'Draco'],
      ['Andromeda', 'Perseus', 'Lyra', 'Aquila', 'Centaurus', 'Crux', 'Carina', 'Boötes', 'Hercules', 'Ophiuchus', 'Cetus', 'Hydra', 'Canis Minor', 'Auriga', 'Phoenix', 'Pavo', 'Grus', 'Tucana'],
      ['Serpens', 'Lepus', 'Corvus', 'Crater', 'Corona Borealis', 'Delphinus', 'Sagitta', 'Vulpecula', 'Lacerta', 'Cepheus', 'Camelopardalis', 'Lynx', 'Triangulum', 'Coma Berenices', 'Canes Venatici', 'Vela', 'Puppis', 'Columba'],
      ['Monoceros', 'Triangulum Australe', 'Circinus', 'Norma', 'Ara', 'Telescopium', 'Indus', 'Microscopium', 'Sculptor', 'Fornax', 'Caelum', 'Horologium', 'Reticulum', 'Dorado', 'Volans', 'Musca'],
      ['Chamaeleon', 'Apus', 'Octans', 'Mensa', 'Equuleus', 'Antlia', 'Pyxis', 'Pictor', 'Scutum', 'Leo Minor', 'Corona Australis', 'Serpens Cauda', 'Serpens Caput']
    ]},

    /* ================= SCREENS & SONGS ================= */
    { id: 'pixar', pack: 'screens', q: 'Name a Pixar film', tiers: [
      ['Toy Story', 'Finding Nemo', 'Cars', 'Up', 'Monsters Inc', 'Inside Out'],
      ['Wall-E', 'Ratatouille', 'The Incredibles', 'Coco', 'Brave', "A Bug's Life"],
      ['Soul', 'Luca', 'Turning Red', 'Elemental', 'Onward', 'Finding Dory', 'Toy Story 2', 'Toy Story 3', 'Inside Out 2'],
      ['The Good Dinosaur', 'Lightyear', 'Cars 2', 'Cars 3', 'Toy Story 4', 'Incredibles 2', 'Monsters University', 'Elio'],
      ['Bao', 'Piper', 'La Luna', 'Purl', 'Day & Night', 'One Man Band', 'Burrow', 'Lava'],
      ['Float', 'Wind', 'Kitbull', "Sanjay's Super Team", 'The Blue Umbrella', 'Smash and Grab', 'Twenty Something', 'Nona', 'Self', 'Out']
    ]},
    { id: 'disney', pack: 'screens', q: 'Name a Disney animated film', tiers: [
      ['Frozen', 'The Lion King', 'Aladdin', 'Cinderella', 'Moana', 'Beauty and the Beast'],
      ['Mulan', 'Tangled', 'The Little Mermaid', ['Snow White', 'Snow White and the Seven Dwarfs'], 'Peter Pan', 'Dumbo', 'Alice in Wonderland', 'Big Hero 6', 'Zootopia'],
      ['Encanto', 'Bambi', 'Pinocchio', 'The Jungle Book', 'Tarzan', 'Sleeping Beauty', 'Fantasia', 'Lady and the Tramp', ['101 Dalmatians', 'One Hundred and One Dalmatians'], 'Frozen II', 'Frozen 2', 'Pocahontas', "The Emperor's New Groove", 'Moana 2'],
      ['The Princess and the Frog', 'Atlantis: The Lost Empire', 'Atlantis', 'Treasure Planet', 'Robin Hood', 'Hercules', 'Lilo & Stitch', 'The Aristocats', 'The Fox and the Hound', 'The Hunchback of Notre Dame', 'Wreck-It Ralph', 'Raya and the Last Dragon', 'Raya', 'Bolt', 'Wish', 'Ralph Breaks the Internet', 'Meet the Robinsons', 'Chicken Little', 'Dinosaur'],
      ['The Black Cauldron', 'The Sword in the Stone', 'The Rescuers', 'Brother Bear', 'Home on the Range', 'Oliver & Company', 'The Rescuers Down Under', 'The Great Mouse Detective', 'The Many Adventures of Winnie the Pooh', 'Fantasia 2000', 'Strange World', 'Frankenweenie', 'The Wild'],
      ['Make Mine Music', 'Melody Time', 'Fun and Fancy Free', 'Saludos Amigos', 'The Three Caballeros', 'The Adventures of Ichabod and Mr. Toad', 'Winnie the Pooh', 'Planes', 'Mars Needs Moms', 'Once Upon a Studio']
    ]},
    { id: 'superhero', pack: 'screens', q: 'Name a superhero', tiers: [
      ['Superman', 'Batman', 'Spider-Man', 'Iron Man', 'Wonder Woman', 'Captain America'],
      ['Hulk', 'Thor', 'Flash', 'Aquaman', 'Black Widow', 'Wolverine', 'Supergirl', 'Robin', 'Spider-Gwen', 'Miles Morales', 'Loki', 'Jean Grey', 'Cyclops', 'Rogue', 'Wasp', 'Vision', 'Falcon'],
      ['Green Lantern', 'Doctor Strange', 'Black Panther', 'Captain Marvel', 'Deadpool', 'Hawkeye', 'Star-Lord', 'Groot', 'Daredevil', 'Rocket Raccoon', 'Ms. Marvel', 'Kamala Khan', 'Shang-Chi', 'Blade', 'Ghost Rider', 'Punisher', 'Luke Cage', 'Jessica Jones', 'Iron Fist', 'Cyborg', 'Raven', 'Starfire', 'Beast Boy', 'Shazam', 'Black Adam', 'Static Shock', 'Zatanna', 'Constantine', 'Hawkman', 'Batwoman', 'Nightwing', 'Red Hood'],
      ['Ant-Man', 'Scarlet Witch', 'Nightcrawler', 'Storm', 'Silver Surfer', 'Green Arrow', 'Batgirl', 'War Machine', 'Magneto', 'Professor X', 'Charles Xavier', 'Beast', 'Iceman', 'Jubilee', 'Psylocke', 'Colossus', 'Cable', 'Domino', 'X-23', 'Gamora', 'Drax', 'Mantis', 'Nebula', 'Yondu', 'Shuri', 'Okoye', 'Bucky Barnes', 'Sam Wilson', 'Hank Pym', 'Janet Van Dyne', 'Scott Lang', 'Hope Van Dyne', 'Black Canary', 'Martian Manhunter', 'Teen Titans', 'Invincible', 'Omni-Man', 'Starlight', 'Homelander', 'Billy Butcher', 'A-Train', 'Queen Maeve', 'Black Noir', 'Soldier Boy', 'Kimiko', 'Frenchie', 'Hughie'],
      ['Blue Beetle', 'Booster Gold', 'Squirrel Girl', 'Moon Knight', 'She-Hulk', 'Hawkgirl', 'Venom', 'Carnage', 'Green Goblin', 'Doctor Octopus', 'Doc Ock', 'Sandman', 'Electro', 'Mysterio', 'Vulture', 'Lizard', 'Rhino', 'Kingpin', 'Thanos', 'Hela', 'Odin', 'Mr. Fantastic', 'Invisible Woman', 'Human Torch', 'The Thing', 'Galactus', 'Doctor Doom', 'Rorschach', 'Dr. Manhattan', 'Ozymandias', 'The Comedian', 'Nite Owl', 'Silk Spectre', 'Peter Parker', 'Bruce Wayne', 'Clark Kent', 'Diana Prince', 'Tony Stark', 'Steve Rogers', 'Natasha Romanoff', 'Clint Barton', 'Bruce Banner', 'Gwen Stacy'],
      ['Matter-Eater Lad', 'Arm-Fall-Off-Boy', 'Dogwelder', 'Color Kid', 'Stone Boy', 'Ambush Bug', 'Watchmen', 'The Boys', 'Fantastic Four', 'X-Men', 'Justice League', 'Avengers']
    ]},
    { id: 'instrument', pack: 'screens', q: 'Name a musical instrument', tiers: [
      [['Guitar', 'Electric guitar', 'Acoustic guitar'], 'Piano', 'Drums', 'Violin', 'Flute', 'Trumpet'],
      ['Saxophone', 'Cello', 'Clarinet', 'Bass guitar', 'Trombone', 'Ukulele', 'Viola', 'Harmonica', 'Keyboard', ['Organ', 'Pipe organ'], 'Triangle', 'Cymbals', 'Gong', 'Xylophone', 'Bongos', 'Fiddle'],
      ['Harp', 'Banjo', 'Oboe', 'French horn', 'Tuba', 'Accordion', 'Tambourine', 'Recorder', 'Synthesizer', 'Snare drum', 'Bass drum', 'Congas', 'Timpani', 'Glockenspiel', 'Bugle', 'Electric piano', 'Keytar', 'Turntable', 'Drum machine', 'Sampler', 'Maracas', 'Cowbell', 'Castanets', ['Pan flute', 'Panpipes'], 'Tin whistle', 'Whistle', 'Sousaphone', 'Euphonium', 'Alto saxophone', 'Tenor saxophone'],
      ['Mandolin', 'Vibraphone', 'Harpsichord', 'Bassoon', 'Marimba', ['Bagpipes', 'Highland bagpipes'], 'Lute', 'Cornet', 'Piccolo', 'Celesta', 'Clavichord', 'Pump organ', 'Flugelhorn', 'Baritone saxophone', 'Soprano saxophone', 'English horn', ['Dulcimer', 'Hammered dulcimer'], 'Djembe', 'Tabla', 'Koto', 'Shamisen', 'Erhu', 'Guzheng', 'Pipa', 'Oud', 'Bodhran', 'Uilleann pipes', 'Low whistle', 'Jaw harp', 'Handpan', 'Hang drum', 'Steel drum', 'Guiro', 'Claves', 'Tubular bells', 'Wind chimes', 'Balalaika', 'Kora'],
      ['Sitar', 'Theremin', 'Ocarina', 'Kalimba', 'Didgeridoo', 'Zither', 'Bouzouki', 'Veena', 'Sarangi', 'Sarod', 'Santoor', 'Mbira', 'Qanun', 'Hulusi', 'Sheng', 'Bawu', 'Xiao', 'Dizi', 'Taiko', 'Shakuhachi', 'Biwa', 'Morin khuur', 'Charango', 'Bandoneon', 'Concertina', 'Melodica'],
      ['Nyckelharpa', 'Theorbo', 'Ondes Martenot', 'Glass harmonica', 'Sackbut', 'Serpent', 'Cristal baschet', 'Waterphone', 'Telharmonium', 'Trautonium', 'Stylophone', 'Otamatone', 'Archlute', 'Chitarrone', 'Viola organista']
    ]},
    { id: 'genre', pack: 'screens', q: 'Name a music genre', tiers: [
      ['Rock', 'Pop', ['Hip hop', 'Rap'], 'Jazz', 'Classical', 'Country'],
      ['Blues', 'Reggae', ['Metal', 'Heavy metal'], 'Punk', ['Electronic', 'EDM'], 'R&B', 'Dance', 'Dance pop', 'Electropop', 'Rock and roll', ['Alternative rock', 'Alt-rock'], 'Indie rock', 'Hard rock', 'Classic rock', 'Pop rock'],
      ['Folk', 'Funk', 'Disco', 'Soul', 'Techno', 'House', 'K-pop', 'Indie', 'Trap', 'Drill', 'Grime', 'Synth-pop', 'New wave', 'Indie pop', 'Bedroom pop', 'Britpop', 'Psychedelic rock', 'Progressive rock', 'Prog rock', 'Southern rock', 'Blues rock', 'Garage rock', 'Surf rock', 'Pop punk', 'Nu metal', 'Death metal', 'Thrash metal', 'J-pop', 'Latin pop', 'Reggaeton', 'Salsa', 'Bossa nova', 'Samba', 'Neo soul', 'Contemporary R&B', 'Country pop', 'Folk rock', 'Singer-songwriter', 'Acoustic'],
      ['Bluegrass', 'Ska', 'Grunge', 'Opera', 'Gospel', 'Ambient', 'Afrobeats', 'Emo', 'Highlife', 'Amapiano', 'Dancehall', 'Dub', 'Rocksteady', 'Calypso', 'Soca', 'Bachata', 'Merengue', 'Cumbia', 'Tango', 'Flamenco', 'Mariachi', 'Americana', 'Motown', 'Doo-wop', 'Rockabilly', 'Swing', 'Big band', 'Bebop', 'Smooth jazz', 'Dixieland', 'Baroque', 'Romantic', 'Choral', 'Orchestral', 'Deep house', 'Tech house', 'Trance', 'Dubstep', 'Drum and bass', 'Jungle', 'Breakbeat', 'Downtempo', 'Chillwave', 'Future bass', 'Hardstyle', 'Hyperpop', 'Phonk', 'Klezmer', 'Polka', 'Waltz', 'March', 'Gamelan', 'Taiko', 'C-pop', 'Cantopop', 'Enka', 'Bollywood', 'Filmi', 'Qawwali', 'Sufi', 'Fado'],
      ['Shoegaze', 'Krautrock', 'City pop', 'Vaporwave', 'Dream pop', 'Trip hop', 'Post-punk', 'Math rock', 'Synthwave', 'Post-rock', 'Post-hardcore', 'Metalcore', 'Deathcore', 'Screamo', 'Riot grrrl', 'Noise rock', 'No wave', 'Industrial', 'EBM', 'IDM', 'Glitch', 'Breakcore', 'Speedcore', 'Witch house', 'Darkwave', 'Coldwave', 'Ethereal wave', 'Neoclassical', 'Minimalism', 'Drone', 'New age', 'Exotica', 'Lounge', 'Mambo', 'Bolero', 'Ranchera', 'Tejano', 'Zydeco', 'Cajun', 'Delta blues', 'Chicago blues', 'Boogie-woogie', 'Jump blues', 'Ragtime', 'Stride', 'Cool jazz', 'Free jazz', 'Jazz fusion', 'Acid jazz', 'Nu jazz', 'Gypsy jazz', 'Balkan brass', 'Turbo-folk', 'Chalga', 'Arab pop', 'Khaleeji', 'Gnawa', 'Mbalax', 'Soukous', 'Son cubano', 'Timba', 'Bachaton', 'Roots reggae', 'Ragga'],
      ['Zeuhl', 'Dungeon synth', 'Bardcore', 'Skweee', 'Extratone', 'Wizard rock', 'Nintendocore', 'Crunkcore', 'Crabcore', 'Pirate metal', 'Viking metal', 'Folk metal', 'Power metal', 'Symphonic metal', 'Doom metal', 'Sludge metal', 'Stoner rock', 'Drone metal', 'Blackgaze', 'Lowercase', 'Musique concrete', 'Harsh noise wall', 'Power electronics', 'Death industrial', 'Martial industrial', 'Neofolk', 'Dark cabaret', 'Music hall', 'Vaudeville', 'Barbershop', 'Sea shanty', 'Yodeling', 'Tuvan throat singing']
    ]},
    { id: 'cartoon', pack: 'screens', q: 'Name a cartoon character', tiers: [
      ['Mickey Mouse', ['SpongeBob', 'SpongeBob SquarePants'], 'Homer Simpson', 'Bugs Bunny', 'Tom and Jerry', 'Bart Simpson'],
      [['Patrick Star', 'Patrick'], 'Dora the Explorer', ['Scooby-Doo', 'Scooby'], 'Pikachu', 'Rick Sanchez', 'Morty Smith', 'Squidward', 'Mr. Krabs', 'Sandy Cheeks', 'Elsa', 'Olaf', 'Simba', 'Lisa Simpson', 'Marge Simpson', 'Goofy', 'Pluto', 'Minnie Mouse', 'Shaggy', 'Peppa Pig', 'Bluey'],
      ['Shrek', 'Popeye', 'Pink Panther', 'Winnie the Pooh', 'Donald Duck', 'Daffy Duck', 'Woody Woodpecker', 'Fred Flintstone', 'Barney Rubble', 'George Jetson', 'Daisy Duck', 'Chip and Dale', 'Velma', 'Daphne', 'Yogi Bear', 'Snoopy', 'Charlie Brown', 'Tweety', 'Porky Pig', 'Road Runner', 'Taz', 'Sylvester'],
      ['Wile E. Coyote', 'Samurai Jack', 'Johnny Bravo', 'Maggie Simpson', 'Ned Flanders', 'Mr. Burns', 'Krusty the Clown', 'Milhouse', 'Yosemite Sam', 'Marvin the Martian', 'Foghorn Leghorn', 'Speedy Gonzales', 'Pepe Le Pew', 'Elmer Fudd', 'Buzz Lightyear', 'Woody', 'Mr. Potato Head', 'Sulley', 'Mike Wazowski', 'Elastigirl', 'Mr. Incredible', 'Anna', 'Maui', 'Moana', 'Ariel', 'Belle', 'Jasmine', 'Aladdin', 'Mulan', 'Peter Pan', 'Tinker Bell'],
      ['Betty Boop', 'Felix the Cat', 'Casper', 'Richie Rich', 'Fat Albert', 'He-Man', 'Skeletor', 'She-Ra', 'Optimus Prime', 'Megatron', 'Leonardo', 'Michelangelo', 'Donatello', 'Raphael', 'Dee Dee', 'Blossom', 'Bubbles', 'Buttercup', 'Zim', 'Gir', 'Danny Phantom', ['Avatar Aang', 'Aang'], 'Zuko', 'Katara', 'Toph', 'Sokka', 'Korra', 'Naruto', 'Goku', 'Vegeta', 'Luffy', 'Zoro', 'Ichigo', 'Totoro', 'Ash Ketchum', 'Meowth', 'Charizard', 'Bulbasaur', 'Squirtle', 'Jigglypuff', 'Eevee', 'Dipper Pines', 'Mabel Pines', 'Bill Cipher', 'Steven Universe', 'Star Butterfly', 'Finn', 'Jake', 'Mordecai', 'Rigby', 'Ed', 'Edd', 'Eddy'],
      ['Courage the Cowardly Dog', 'Rocko', 'Ren Hoek', 'Stimpy', 'Gumball Watterson', 'Freakazoid', 'Dexter', 'Koko the Clown', 'Bosko', 'Fritz the Cat', 'Tom Terrific', 'Meatwad', 'Master Shake', 'Frylock']
    ]},
    { id: 'sitcom', pack: 'screens', q: 'Name a sitcom', tiers: [
      ['Friends', 'The Office', 'Seinfeld', 'How I Met Your Mother', 'The Big Bang Theory', 'Brooklyn Nine-Nine'],
      ['Frasier', 'Cheers', 'Modern Family', 'The Simpsons', 'Parks and Recreation', 'Two and a Half Men', 'Young Sheldon', 'The Goldbergs', 'Black-ish', 'Home Improvement', 'Roseanne', 'Married... with Children', 'The King of Queens', 'Last Man Standing', 'Fresh Off the Boat', 'Mom', 'The Middle'],
      ['Scrubs', 'Community', 'New Girl', 'The Fresh Prince of Bel-Air', 'Full House', 'Everybody Loves Raymond', 'Will & Grace', 'The Nanny', 'Taxi', 'M*A*S*H', 'Happy Days', 'Laverne & Shirley', "Three's Company", 'The Golden Girls', 'Designing Women', 'Murphy Brown', 'NewsRadio', 'Just Shoot Me!', 'Dharma & Greg', 'The Drew Carey Show', 'Family Matters', 'Step by Step', 'Perfect Strangers', 'Growing Pains', "Who's the Boss?", 'ALF', 'Boy Meets World', 'Sabrina the Teenage Witch', 'Saved by the Bell', 'Family Ties', 'Hannah Montana', "That's So Raven", 'iCarly', 'Drake & Josh', 'Zoey 101', 'Sister, Sister', 'Smart Guy', '2 Broke Girls', 'Baby Daddy'],
      ['Arrested Development', '30 Rock', 'Malcolm in the Middle', 'The IT Crowd', "Schitt's Creek", 'Ted Lasso', 'Superstore', 'The Good Place', 'Curb Your Enthusiasm', 'Veep', 'Silicon Valley', 'Barry', 'Atlanta', 'Fleabag', 'Derry Girls', 'The Inbetweeners', 'Gavin & Stacey', 'Outnumbered', 'The Vicar of Dibley', 'Blackadder', 'Yes Minister', 'The Young Ones', 'Bottom', 'Father Ted', 'Moone Boy', 'The Royle Family', 'Phoenix Nights', "I'm Alan Partridge", 'Still Game', "Mrs. Brown's Boys", "Kim's Convenience", 'Trailer Park Boys', 'Letterkenny', 'Corner Gas', 'Abbott Elementary', 'Ghosts', 'What We Do in the Shadows', 'Our Flag Means Death', 'Only Murders in the Building', 'Shrinking', 'Hacks', 'The Marvelous Mrs. Maisel', 'Reservation Dogs', 'Master of None', 'Catastrophe', 'Episodes', 'Extras', 'The Thick of It'],
      ['Peep Show', 'Black Books', 'Spaced', 'Flight of the Conchords', 'Party Down', 'Better Off Ted', 'Fawlty Towers', 'Only Fools and Horses', 'Summer Heights High', "Garth Marenghi's Darkplace", 'Look Around You', 'Snuff Box', 'The Mighty Boosh', 'Nathan Barley', 'Big Train', 'Green Wing', 'The League of Gentlemen', 'Psychoville', 'Inside No. 9', 'Toast of London'],
      ['Police Squad!', 'Sledge Hammer!', 'Get a Life', "Hi Honey, I'm Home!", 'Woops!', 'The Larry Sanders Show', 'Soap', 'Bosom Buddies', 'Angie', 'It’s a Living']
    ]},
    { id: 'villain', pack: 'screens', q: 'Name a movie villain', tiers: [
      ['Darth Vader', 'Joker', 'Thanos', 'Voldemort', 'Loki', 'Scar'],
      ['Hannibal Lecter', 'Gollum', 'Sauron', 'Darth Maul', 'Kylo Ren', 'The Grinch', 'Cruella de Vil', 'Maleficent', 'Magneto', 'Lex Luthor', 'Bane', 'Lord Farquaad', 'Ursula', 'Captain Hook', 'Jafar', 'Gaston', 'Agent Smith'],
      ['Saruman', 'Palpatine', 'Darth Sidious', 'Two-Face', 'The Penguin', 'Riddler', 'Green Goblin', 'Doc Ock', 'Doctor Octopus', 'Venom', 'Carnage', 'Red Skull', 'Killmonger', 'Hela', 'General Zod', 'Khan Noonien Singh', 'Hans Gruber', 'Norman Bates', 'Jack Torrance', 'Freddy Krueger', 'Jason Voorhees', 'Michael Myers', 'Pennywise', 'Chucky', 'Leatherface', 'Ghostface', 'Jigsaw', 'Anton Chigurh', 'Alex DeLarge', 'HAL 9000', 'Nurse Ratched', 'Biff Tannen', 'Mr. Potter', 'Syndrome', 'Lotso', 'Randall Boggs'],
      ['Keyser Söze', 'Pinhead', 'Candyman', 'Jabba the Hutt', 'Grand Moff Tarkin', 'Boba Fett', 'Count Dooku', 'General Grievous', 'Orson Krennic', 'Grand Admiral Thrawn', 'Mystique', 'Sabretooth', 'Sinestro', 'Reverse-Flash', "Ra's al Ghul", 'Scarecrow', 'Mr. Freeze', 'Poison Ivy', 'Clayface', 'Black Mask', 'Deadshot', 'Doctor Doom', 'Galactus', 'Ozymandias', 'Frank Booth', 'Annie Wilkes', 'Buffalo Bill', 'Clarence Boddicker', 'The Kurgan', 'Shao Kahn', 'M. Bison', 'Immortan Joe', 'Lord Humungus', 'Top Dollar'],
      ['Baron Harkonnen', 'Max Cady', 'Bill the Butcher', 'Angel Eyes', 'Noah Cross', 'Tommy DeVito', 'Mr. Blonde', 'Ordell Robbie', 'John Ryder', 'Harry Powell', 'Drexl Spivey', 'Stansfield', 'Zorg', 'Dr. Szell', 'Christian Szell', 'Liberty Valance', 'Bobby Peru'],
      ['Dr. Caligari', 'Count Orlok', 'Dr. Mabuse', 'Fantômas', 'Irma Vep', 'Vincenzo Coccotti', 'Gaear Grimsrud', 'Dr. Phibes', 'Fu Manchu', 'Ming the Merciless', 'Ernst Stavro Blofeld', 'Auric Goldfinger', 'Dr. No', 'Emilio Largo']
    ]},

    /* ================= EVERYDAY & PLAY ================= */
    { id: 'boardgame', pack: 'play', q: 'Name a board game', tiers: [
      ['Monopoly', 'Chess', ['Checkers', 'Draughts', 'Chinese Checkers'], 'Scrabble', ['Clue', 'Cluedo'], 'Uno'],
      ['Connect Four', 'Connect 4', ['Catan', 'Settlers of Catan'], 'Risk', 'Sorry', 'Trouble', 'Battleship', 'Ludo', 'Dominoes', 'Boggle', 'Operation', 'Perfection', 'KerPlunk', 'Bingo', 'Tic-tac-toe', 'Rummikub', 'Mancala', 'Parcheesi', ['Snakes and Ladders', 'Chutes and Ladders'], 'Hi Ho Cherry-O'],
      ['Ticket to Ride', 'Codenames', 'Pictionary', 'Yahtzee', 'Jenga', ['Othello', 'Reversi'], 'Guess Who', 'Mouse Trap', 'Candy Land', 'Taboo', 'Charades', 'Hedbanz', 'Twister', 'Upwords', 'Balderdash', 'Apples to Apples', 'Farkle'],
      ['Backgammon', 'Mahjong', 'Stratego', 'Carcassonne', 'Pandemic', 'Blokus', 'Dixit', 'Love Letter', ['7 Wonders', 'Seven Wonders'], 'Go', 'Shogi', 'Xiangqi', 'Diplomacy', 'Axis & Allies', 'Power Grid', 'Agricola', 'Puerto Rico', 'Dominion', 'Small World', 'King of Tokyo', 'Patchwork', 'Everdell', 'Scythe', 'Terra Mystica', 'Concordia', 'Ark Nova', 'Cascadia', 'Warhammer', 'Blood Bowl', 'HeroQuest'],
      ['Wingspan', 'Azul', 'Splendor', 'Terraforming Mars', 'Gloomhaven', 'Root', ['Brass: Birmingham', 'Brass'], 'Spirit Island', 'Twilight Struggle', 'Gaia Project', 'Orleans', 'Viticulture', 'Caverna', 'Le Havre', 'Heat', 'Calico', 'Tapestry', 'Barrage', 'Lisboa', 'Kanban', 'The Gallerist', 'Food Chain Magnate', 'Cosmic Encounter', 'Twilight Imperium', 'Warhammer 40,000', 'Memoir 44', 'Caylus', 'Takenoko', 'Rack-O', 'Cards Against Humanity', 'Betrayal at House on the Hill', 'Mansions of Madness'],
      ['The Campaign for North Africa', 'Advanced Squad Leader', 'High Frontier', '1830', 'Republic of Rome', 'Europa', 'Case Blue', 'Empire of the Sun', 'PanzerBlitz']
    ]},
    { id: 'videogame', pack: 'play', q: 'Name a video game', tiers: [
      ['Minecraft', ['Super Mario', 'Mario'], 'Fortnite', ['Grand Theft Auto', 'GTA'], 'Tetris', 'Roblox'],
      [['The Legend of Zelda', 'Zelda'], ['Call of Duty', 'COD'], 'Pokemon', 'Among Us', ['Sonic the Hedgehog', 'Sonic'], 'Candy Crush', 'Mario Kart', 'The Sims', 'Pac-Man', 'Space Invaders', 'Pong', 'Angry Birds', 'FIFA', 'Madden', 'Super Mario Bros', 'Flappy Bird', 'Cut the Rope', 'Mario Party'],
      ['Halo', 'God of War', 'The Witcher 3', 'Red Dead Redemption', 'Animal Crossing', 'Overwatch', 'Resident Evil', "Assassin's Creed", 'Final Fantasy', 'Apex Legends', 'Valorant', 'League of Legends', 'Dota 2', ['Counter-Strike', 'CS GO', 'CSGO'], 'Rocket League', 'Fall Guys', 'Genshin Impact', 'PUBG', 'Clash Royale', 'Clash of Clans', 'Brawl Stars', 'Subway Surfers', 'Temple Run', 'Plants vs Zombies', 'Fruit Ninja', 'Geometry Dash', 'Terraria', ['Skyrim', 'The Elder Scrolls V Skyrim'], 'Fallout', 'Doom', 'Half-Life', 'The Last of Us', 'Uncharted', 'Cyberpunk 2077', 'World of Warcraft', 'StarCraft', 'Warcraft', 'Age of Empires', 'Civilization', 'NBA 2K', ['Call of Duty Warzone', 'Warzone'], 'Rainbow Six Siege', 'Dota'],
      ['Dark Souls', 'Hollow Knight', 'Stardew Valley', 'Celeste', 'Undertale', 'Elden Ring', 'BioShock', 'Portal', 'Mass Effect', 'Portal 2', 'Half-Life 2', 'Team Fortress 2', 'Left 4 Dead', "Garry's Mod", ['Breath of the Wild', 'The Legend of Zelda Breath of the Wild'], 'Tears of the Kingdom', 'Ocarina of Time', 'Super Mario 64', 'Super Mario Odyssey', 'Pokemon Go', 'Mario Kart 8', 'Donkey Kong', 'Metroid', 'Kirby', 'Splatoon', 'Fire Emblem', 'Kingdom Hearts', ['Final Fantasy VII', 'Final Fantasy 7'], 'God of War Ragnarok', "Marvel's Spider-Man", 'Uncharted 4', 'Red Dead Redemption 2', 'Horizon Zero Dawn', 'Ghost of Tsushima', 'Death Stranding', 'Fallout: New Vegas', 'Fallout 4', 'Doom Eternal', 'Quake', 'Dishonored', 'Deus Ex', 'Titanfall 2', 'Battlefield', 'Street Fighter', 'Mortal Kombat', 'Tekken', 'Super Smash Bros', 'Crash Bandicoot', 'Spyro', 'Rayman', ['Five Nights at Freddy\'s', 'FNAF'], 'Dead by Daylight', 'Silent Hill', 'Resident Evil 4', 'Subnautica', ["No Man's Sky"], 'Rust', 'ARK', 'Sea of Thieves', 'Destiny', 'Destiny 2', 'Warframe', 'Monster Hunter', 'Dark Souls 3', 'Nioh', 'It Takes Two', 'Overcooked', 'Pokemon Emerald', 'Pokemon Red', 'SimCity', 'Cities Skylines', 'RollerCoaster Tycoon', 'Theme Park', 'Zoo Tycoon', 'Wordle', 'Runescape'],
      ['Disco Elysium', 'Outer Wilds', 'Hades', 'Bloodborne', 'Sekiro', "Baldur's Gate 3", 'Papers, Please', 'What Remains of Edith Finch', 'Deltarune', 'Cuphead', 'Shovel Knight', 'Ori and the Blind Forest', 'Limbo', 'Inside', 'Little Nightmares', 'Dead Cells', 'Slay the Spire', 'Return of the Obra Dinn', 'Kentucky Route Zero', 'Night in the Woods', 'Firewatch', 'Gone Home', 'The Stanley Parable', 'Superhot', 'Baba Is You', 'Fez', 'Braid', 'Hyper Light Drifter', 'Katana Zero', 'Tunic', 'Factorio', 'RimWorld', 'Kerbal Space Program', 'Dwarf Fortress', 'Inscryption', 'Pizza Tower', 'Vampire Survivors', 'Satisfactory'],
      ['Pathologic', 'Cruelty Squad', 'Hylics', 'LSD: Dream Emulator', 'The Sea Will Claim Everything', 'Eastern Mind: The Lost Souls of Tong Nou', 'Hylics 2', 'Space Funeral']
    ]},
    { id: 'olympic', pack: 'play', q: 'Name a sport in the Olympics', tiers: [
      [['Swimming', 'Freestyle'], 'Running', 'Basketball', ['Football', 'Soccer'], 'Tennis', 'Gymnastics'],
      ['Boxing', 'Cycling', 'Rowing', 'Archery', 'Volleyball', 'Judo', 'Wrestling', 'Golf', 'Baseball', 'Ice hockey', 'Figure skating', 'Field hockey', 'Triathlon', 'Snowboarding', 'Skiing'],
      ['Fencing', 'Diving', 'Weightlifting', 'Table tennis', 'Badminton', ['Kayaking', 'Canoeing'], 'Softball', 'Skateboarding', 'Surfing', 'Rhythmic gymnastics', 'Speed skating', 'Shooting', 'Biathlon', 'Cross-country skiing', 'Alpine skiing', 'Curling', 'Track cycling', 'Road cycling', 'BMX', 'Mountain biking'],
      ['Taekwondo', 'Handball', 'Water polo', ['Equestrian', 'Horse riding'], 'Sailing', 'Canoe slalom', 'Rugby sevens', 'Rugby', 'Karate', 'Sport climbing', 'High jump', 'Long jump', 'Pole vault', 'Shot put', 'Discus', 'Javelin', 'Hammer throw', 'Sprint', '100m sprint', 'Relay', 'Hurdles', 'Steeplechase', 'Decathlon', 'Heptathlon', 'Dressage', 'Eventing', 'Show jumping', 'Ski jumping', 'Skeleton', 'Bobsleigh', 'Luge', 'Short track speed skating', 'Freestyle wrestling', 'Greco-Roman wrestling', 'Canoe sprint', 'Marathon', 'Race walking', 'Squash', 'Cricket', 'Flag football', 'Lacrosse'],
      ['Modern pentathlon', 'Trampoline', ['Artistic swimming', 'Synchronised swimming'], 'Beach volleyball', 'Breaking', 'Tug of war', 'Nordic combined', 'Freestyle skiing', 'Ski mountaineering', '3x3 basketball', 'BMX freestyle', 'Skeet', 'Trap shooting', 'Polo', 'Artistic gymnastics'],
      ['Roque', 'Croquet', 'Basque pelota', 'Jeu de paume', 'Live pigeon shooting', 'Art competitions', 'Military patrol', 'Plunge for distance', 'One-handed weightlifting', 'Standing high jump', 'Rope climbing', 'Club swinging', 'Motor boating']
    ]},
    { id: 'kitchen', pack: 'play', q: 'Name something found in a kitchen', tiers: [
      [['Fridge', 'Refrigerator'], 'Oven', 'Stove', 'Sink', 'Knife', 'Kettle'],
      ['Microwave', 'Toaster', 'Spoon', 'Fork', 'Frying pan', 'Cupboard', 'Plate', 'Bowl', 'Mug', 'Glass', 'Cup', 'Freezer', ['Tap', 'Faucet'], 'Wok', 'Salt', 'Pepper'],
      ['Blender', 'Cutting board', 'Chopping board', 'Dishwasher', 'Mixing bowl', 'Spatula', 'Whisk', 'Pot', 'Saucepan', 'Apron', 'Oven mitt', ['Kitchen towel', 'Tea towel', 'Dish towel', 'Dishcloth'], 'Sponge', 'Dish soap', 'Bin', ['Trash can', 'Rubbish bin'], 'Timer', 'Kitchen scales', ['Recipe book', 'Cookbook'], 'Foil', ['Tin foil', 'Aluminum foil'], ['Cling film', 'Plastic wrap', 'Saran wrap'], ['Container', 'Tupperware', 'Food container'], 'Jar', 'Table', 'Chair', 'Window', 'Paper towel'],
      ['Colander', 'Grater', 'Rolling pin', 'Peeler', 'Tongs', 'Measuring cup', 'Sieve', 'Can opener', 'Corkscrew', 'Ladle', 'Garlic press', ['Baking tray', 'Baking sheet', 'Cookie sheet'], 'Cake tin', 'Muffin tin', 'Loaf tin', 'Piping bag', 'Pastry brush', 'Kitchen scissors', 'Bottle opener', 'Ice cube tray', 'Teapot', 'Coffee maker', ['Coffee machine', 'Espresso machine'], 'Electric kettle', 'Toaster oven', 'Air fryer', 'Slow cooker', 'Pressure cooker', 'Rice cooker', 'Stand mixer', 'Hand mixer', 'Food processor', 'Juicer', ['Sandwich press', 'Panini press'], 'Waffle iron', 'Deep fryer', 'Bread bin', 'Egg timer', 'Thermometer', ['Dish rack', 'Drying rack'], ['Range hood', 'Extractor hood'], 'Stockpot', 'Light bulb', 'Drain', 'Soap dispenser'],
      ['Mandoline', 'Mortar and pestle', 'Zester', 'Dutch oven', 'Potato ricer', 'Trivet', 'Bread knife', 'Paring knife', 'Cleaver', 'Santoku', 'Microplane', 'Pastry wheel', 'Ravioli maker', 'Pasta machine', 'Apple corer', 'Melon baller', 'Lemon squeezer', 'Funnel', 'Jigger', 'Cocktail shaker', 'Muddler', 'Strainer', 'Slotted spoon', 'Serving spoon', 'Carving fork', 'Meat thermometer', 'Candy thermometer', 'Chinois', 'Wine rack', 'Spice rack', 'Knife block', 'Magnetic knife strip', 'Utensil holder', 'Cutlery tray', 'Kitchen torch', 'Salamander', 'Sous-vide', 'Tortilla press', 'Tagine', 'Molcajete'],
      ['Spurtle', 'Mezzaluna', 'Cherry pitter', 'Bench scraper', 'Gnocchi board', 'Tamis', 'Raclette grill', 'Spätzle press', 'Pierogi maker', 'Couscoussier', 'Donabe', 'Tetsubin', 'Suribachi', 'Hangiri', 'Makisu', 'Deba bocho', 'Yanagiba', 'Nakiri', 'Katsuobushi kezuriki', 'Chitarra']
    ]},
    { id: 'color', pack: 'play', q: 'Name a colour', tiers: [
      ['Red', 'Blue', 'Green', 'Yellow', 'Black', 'White'],
      ['Orange', 'Purple', 'Pink', 'Brown', ['Grey', 'Gray'], 'Violet'],
      ['Turquoise', 'Magenta', 'Beige', 'Gold', 'Silver', 'Indigo', 'Cyan', 'Lime', 'Aqua', 'Teal', 'Navy', 'Maroon'],
      ['Crimson', 'Lavender', 'Olive', 'Burgundy', 'Tan', 'Peach', 'Mint', 'Ivory', 'Khaki', 'Lilac', 'Rose', 'Ruby', 'Emerald', 'Charcoal', 'Cream', 'Bronze', 'Coral', 'Salmon', 'Plum', 'Wine', 'Mustard', 'Sapphire', 'Sky blue', 'Hot pink'],
      ['Chartreuse', 'Cerulean', 'Amber', 'Scarlet', 'Mauve', 'Ochre', 'Ultramarine', 'Periwinkle', 'Aquamarine', 'Azure', 'Fuchsia', 'Rust', 'Sage', 'Taupe', 'Terracotta', 'Sepia', 'Slate', 'Cobalt', 'Copper', 'Denim', 'Eggshell', 'Pearl', 'Baby blue', 'Baby pink', 'Royal blue', 'Forest green', 'Lime green', 'Mint green', 'Neon green', 'Midnight blue', 'Burnt orange', 'Electric blue', 'Powder blue', 'Rose gold', 'Sea green', 'Kelly green'],
      ['Vermilion', 'Gamboge', 'Puce', 'Zaffre', 'Glaucous', 'Falu red', 'Bole', 'Caput mortuum', 'Cinereous', 'Coquelicot', 'Feldgrau', 'Fulvous', 'Heliotrope', 'Isabelline', 'Malachite', 'Myrtle green', 'Nyanza', 'Olivine', 'Onyx', 'Persimmon', 'Phthalo green', 'Pistachio', 'Smaragdine', 'Spring bud', 'Titian', 'Trypan blue', 'Verdigris', 'Wenge', 'Xanadu', 'Zinnwaldite']
    ]},
    { id: 'job', pack: 'play', q: 'Name a job', tiers: [
      [['Doctor', 'Physician'], 'Teacher', ['Police officer', 'Policeman', 'Policewoman', 'Cop'], ['Firefighter', 'Fireman'], 'Nurse', ['Chef', 'Cook']],
      ['Engineer', 'Lawyer', 'Pilot', 'Farmer', 'Artist', 'Dentist', ['Veterinarian', 'Vet'], 'Cashier', ['Waiter', 'Waitress'], 'Bus driver', 'Soldier', 'Singer', ['Actor', 'Actress'], 'Builder', 'Mechanic', 'Barber', 'Baker', 'Cleaner', 'Gardener', 'Hairdresser'],
      ['Architect', 'Accountant', 'Plumber', 'Electrician', 'Journalist', 'Reporter', 'Scientist', 'Programmer', ['Software engineer', 'Developer', 'Coder'], 'Web developer', 'Truck driver', 'Astronaut', 'Designer', 'Photographer', 'Musician', 'Dancer', ['Writer', 'Author'], 'Editor', 'Professor', 'Pharmacist', 'Optician', 'Sailor', 'Captain', 'Barista', 'Bartender', 'Butcher', 'Carpenter', 'Painter', ['Postman', 'Mail carrier'], 'Lifeguard', 'Security guard', 'Coach', 'Referee', 'Librarian', 'Flight attendant', 'Taxi driver', 'Delivery driver', 'Surgeon', 'Psychologist', 'Therapist', 'Social worker', 'Judge', 'Banker', 'Manager', 'Receptionist', 'Secretary', 'Salesperson', ['Shop assistant', 'Retail worker'], 'Factory worker', 'Welder', 'Roofer', 'Miner', 'Fisherman', 'YouTuber', 'Streamer', 'Influencer', 'Athlete', 'Footballer', 'Model', 'Magician', 'Comedian', 'DJ'],
      ['Archaeologist', 'Marine biologist', 'Locksmith', 'Tailor', 'Florist', 'Paramedic', ['Physiotherapist', 'Physio'], 'Zookeeper', 'Babysitter', 'Nanny', 'Train driver', 'Stuntman', 'Rapper', 'Optometrist', 'Midwife', 'Care worker', 'Chemist', 'Physicist', 'Biologist', 'Mathematician', 'Astronomer', 'Meteorologist', 'Graphic designer', 'Interior designer', 'Event planner', 'Travel agent', 'Tour guide', 'Hotel manager', 'Air traffic controller', 'Long-haul trucker', 'Chauffeur', 'Lumberjack', 'Window cleaner', 'Street cleaner', ['Garbage collector', 'Bin man'], 'Landscaper', 'Data scientist', 'Analyst', 'Consultant', 'Statistician', 'Real estate agent', 'Insurance agent', 'Stockbroker', 'Filmmaker', 'Director', 'Producer', 'News anchor', 'Archivist', 'Museum curator', 'Game developer', 'Sound engineer', 'Stagehand', 'Make-up artist', 'Costume designer'],
      ['Actuary', 'Choreographer', 'Sommelier', 'Cartographer', 'Luthier', 'Blacksmith', 'Translator', 'Geologist', 'Economist', 'Astrophysicist', 'Biochemist', 'Neurosurgeon', 'Radiologist', 'Anaesthetist', 'Farrier', 'Stonemason', 'Thatcher', 'Glazier', 'Plasterer', 'Tiler', 'Beekeeper', 'Shepherd', 'Lighthouse keeper', 'Harbour master', 'Bell ringer', 'Organist', 'Conservator', 'Pyrotechnician', 'Linguist', 'Cryptographer', 'Metallurgist', 'Hydrologist', 'Volcanologist', 'Seismologist', 'Palaeontologist', 'Entomologist', 'Ornithologist', 'Herpetologist', 'Mycologist', 'Botanist', 'Zoologist', 'Ecologist', 'Agronomist', 'Oenologist'],
      ['Wainwright', 'Falconer', 'Town crier', 'Chandler', 'Cooper', 'Wheelwright', 'Bowyer', 'Fletcher', 'Tanner', 'Weaver', 'Tinker', 'Lamplighter', 'Knacker', 'Saddler', 'Mudlark']
    ]},
    { id: 'late', pack: 'play', q: 'Name a reason someone might be late', tiers: [
      ['Traffic', ['Traffic jam', 'Stuck in traffic'], ['Oversleeping', 'Overslept', 'Slept in'], ["Alarm didn't go off", 'Alarm did not go off'], 'Bus was late', 'Car broke down', 'Forgot the time', 'Lost track of time'],
      ['Missed the train', 'Lost keys', 'Stuck in a meeting', 'Bad weather', 'Snow', 'Rain', ['Flat tire', 'Flat tyre', 'Puncture'], ["Couldn't find parking", 'No parking'], 'Missed the bus', 'Phone died', ['Ran out of petrol', 'Ran out of gas', 'Ran out of fuel'], ["Car wouldn't start", 'Dead battery'], 'Waiting for a package', 'Delayed flight', 'Snoozed the alarm', 'Hangover', 'Sick'],
      ['Spilled coffee on shirt', 'Locked out of the house', 'Train delay', "Doctor's appointment ran over", 'Wrong bus', 'Caught in the rain', 'Missed my stop', 'Went to the wrong building', 'Forgot my wallet', 'Forgot my phone', 'Bus broke down', 'Taxi never came', 'Lost my bag'],
      ['Train strike', 'Roadworks', 'Wrong address', 'Took the wrong exit', 'Fog at the airport', 'Car accident', 'Road closed', 'Bridge was up', 'Train cancelled', 'Meeting ran late', 'Lost in the parking lot', 'Forgot to charge the car', 'Wrong train'],
      ['Volcano ash cloud', 'Passport expired', 'Lost in a corn maze', 'Cow on the road', 'Wrong time zone', 'Slept through the stop', 'Train derailed', 'Flooding', 'Snowed in', 'Left my ticket at home', 'Herd of sheep on the road', 'Icy runway'],
      ['Bee in the car', 'Ski lift broke down', 'Missed the ferry', 'Locked in the bathroom', 'Waited for a hedgehog to cross', 'Kidnapped by pirates', 'Bumped into the Queen']
    ]},
    { id: 'subject', pack: 'play', q: 'Name a school subject', tiers: [
      ['Math', 'Mathematics', 'English', 'Science', 'History', 'Art'],
      ['Geography', 'Biology', 'Chemistry', 'Physics', 'Music', ['Physical education', 'PE'], 'Spanish', 'French', 'Computer science', 'Social studies'],
      ['Algebra', 'Geometry', 'Calculus', 'Economics', 'Literature', 'Drama', 'Business', 'Statistics', 'German', 'Latin', 'Government', 'Civics', 'Health', 'Cooking', 'Home economics', 'Creative writing', 'Photography', 'Graphic design', 'Woodwork', 'Metalwork', 'Robotics', 'Engineering', 'Accounting', 'Law', 'Psychology', 'Philosophy'],
      ['Astronomy', 'Geology', 'Anatomy', 'Environmental science', 'Mandarin', 'Japanese', 'Arabic', 'Russian', 'Italian', 'Trigonometry', 'Organic chemistry', 'Macroeconomics', 'Microeconomics', 'Anthropology', 'Sociology', 'Archaeology', 'Linguistics', 'Theology', 'Marine biology', 'Genetics', 'Zoology', 'Botany', 'Ecology', 'Ethics', 'Rhetoric', 'Number theory', 'Comparative literature', 'Constitutional law', 'Pharmacology', 'Meteorology', 'Oceanography', 'Physical therapy', 'Sports science', 'Media studies', 'Film studies', 'Political science', 'International relations'],
      ['Astrophysics', 'Biochemistry', 'Neuroscience', 'Quantum mechanics', 'Thermodynamics', 'Topology', 'Abstract algebra', 'Real analysis', 'Complex analysis', 'Differential equations', 'Linear algebra', 'Probability theory', 'Actuarial science', 'Econometrics', 'Criminology', 'Demography', 'Cartography', 'Paleontology', 'Entomology', 'Ornithology', 'Herpetology', 'Mycology', 'Microbiology', 'Immunology', 'Virology', 'Histology', 'Embryology', 'Pathology', 'Radiology', 'Pharmacy', 'Dentistry', 'Veterinary science', 'Architecture', 'Civil engineering', 'Mechanical engineering', 'Electrical engineering', 'Chemical engineering', 'Aerospace engineering', 'Music theory', 'Art history', 'Classical studies', 'Egyptology', 'Medieval studies', 'Gender studies', 'Eastern philosophy'],
      ['Papyrology', 'Codicology', 'Sigillography', 'Epigraphy', 'Paleography', 'Diplomatics', 'Numismatics', 'Sphragistics', 'Oenology', 'Myrmecology', 'Conchology', 'Dendrochronology', 'Pomology', 'Agrostology', 'Bryology', 'Pteridology', 'Ichthyology', 'Malacology', 'Arachnology', 'Carcinology', 'Cetology', 'Speleology', 'Glaciology', 'Pedology', 'Thanatology', 'Assyriology', 'Ethnomusicology', 'Psycholinguistics', 'Sociobiology', 'Biomechanics', 'Bioinformatics', 'Neuroendocrinology', 'Paleoclimatology', 'Geomorphology', 'Mineralogy', 'Petrology', 'Stratigraphy', 'Volcanology', 'Seismology', 'Hydrology']
    ]}
  ]
};
