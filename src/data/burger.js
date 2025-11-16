const burger = [
    {
        id: 1,
        img: "/public/images/b1.webp",
        name: 'URDABURGER',
        desc: 'Smoky, melty "pimentón" cheese, crispy jamón serrano, and a savory-sweet aioli top beef patties in this towering tapas-inspired burger from Urdaneta, a popular tapas spot in Portland, Oregon.',
        price: '3.00'
    },
    {
        id: 2,
        img: "/public/images/b2.webp",
        name: 'Next-Level Turkey Burgers with Lemon Aioli',
        desc: "The secret to chef Dan Kluger's super-moist turkey burgers? A quick brown sugar brine. Add a sofrito of onion, garlic, and jalapeño and top with a zingy lemon aioli and sweet barbecue sauce, and you've got a next-level turkey burger.",
        price: '3.00'
    },
    {
        id: 3,
        img: "/public/images/b3.webp",
        name: 'Ultimate Veggie Burgers',
        desc: "These veggie burgers from Food & Wine's Kelsey Jane Youngman hit every satisfying, savory note with a hearty mix of pearl barley, chickpeas, mushrooms, and crispy panko.",
        price: '1.00'
    },
    {
        id: 4,
        img: "/public/images/b4.webp",
        name: 'Hatch Chile Smash Burgers',
        desc: "This spicy, crispy, cheesy, swoon-inducing smash burger will have you going back for seconds thanks to the cheese and salsa that melt into a queso-like moment and take this burger to the next level. Our Hatch Chile Salsa replaces the acidity of ketchup with just enough heat to keep things interesting.",
        price: '5.00'
    },
    {
        id: 5,
        img: "/public/images/b5.webp",
        name: 'Japanese-Style Chili Burgers with Yuzu Mayo',
        desc: "This burger is a two-hander, topped with Japanese-spiced chili, tomatoes, and shredded iceberg lettuce.",
        price: '3.50'
    },
    {
        id: 6,
        img: "/public/images/b6.webp",
        name: 'Rajma (Kidney Bean Curry) Veggie Burgers',
        desc: "Your quest for the perfect veggie burger is over. Mashed rajma (curried kidney beans) or canned beans get an umami burst with the addition of grated Parmesan and a melty slice of sharp cheddar cheese — and don't skimp on the piles of toppings. They make this already wonderful burger even more special.",
        price: '1.50'
    },
    {
        id: 7,
        img: "/public/images/b7.webp",
        name: 'Tavern Burgers with Drunken Mushrooms',
        desc: "We love these thick, pub-style burgers, topped with sautéed mushrooms, white cheddar cheese, and a smear of garlicky mayonnaise, served alongside a frosty beer. Keep the patties chilled, and season them just before they hit the grill for the most tender texture and juiciest bite. ",
        price: '5.00'
    },
    {
        id: 8,
        img: "/public/images/b8.webp",
        name: 'Crispy Comté Frico Cheeseburgers',
        desc: "Salty, buttery, and slightly sharp, Comté cheese crisps similarly to Parmesan, adding an irresistibly crunchy frico layer to these cheeseburgers. ",
        price: '2.00'
    },
    {
        id: 9,
        img: "/public/images/b9.webp",
        name: 'Cheddar-Stuffed Burgers with Pickled Slaw and Fried Shallots',
        desc: 'Chef Kyle Bailey makes these cheese-stuffed "Juicy Lucy" burgers with a custom blend of ground rib eye steak and pork fatback, and serves them on homemade herb-butter rolls. This streamlined version for the home cook calls for ground beef chuck and store-bought brioche buns.',
        price: '2.00'
    },
    {
        id: 10,
        img: "/public/images/b10.webp",
        name: 'Jalapeño-Onion Smash Burgers',
        desc: 'Caramelized onions and jalapeños take these double-stacked smash burgers to the next level. Inspired by Oklahoma onion burgers, this recipe calls for paper-thin slices of onion to be pressed directly into the flattened patties, which sandwich melty American cheese. Jalapeños add just the right amount of heat, while a classic burger sauce of mayo, ketchup, Worcestershire, and spices balances every bite with a sweet, umami-forward flavor. ',
        price: '3.00'
    },
    {
        id: 11,
        img: "/public/images/b11.webp",
        name: 'Caprese Burgers',
        desc: 'The delicious flavors of a caprese salad — basil, tomato, and mozzarella — are captured in these juicy burgers.',
        price: '3.00'
    },
    {
        id: 12,
        img: "/public/images/b12.webp",
        name: 'Juicy Lucy',
        desc: 'Juicy beef, gooey cheese, tangy pickles, and silky caramelized onions come together for an unforgettable burger. Before you ask, extra-melty American cheese is a must for this iconic burger from Minneapolis, which is easier to make than you might think.',
        price: '4.00'
    },
    {
        id: 13,
        img: "/public/images/b13.webp",
        name:"F&W's Ultimate Burger",
        desc: "Meat expert Pat LaFrieda of LaFrieda Meat Purveyors worked with us to create the most delicious homemade burger blend, combining five cuts of meat into the juiciest, beefiest and most consistently delicious burger you'll ever have.",
        price: '1.20'
    },
    {
        id: 14,
        img: "/public/images/b14.webp",
        name:"Bacon-and-Kimchi Burgers",
        desc: "Chef Wesley Genovart makes this over-the-top, Shake Shack–inspired burger with two thin stacked patties, thick-cut bacon, kimchi, and a spicy homemade sauce.",
        price: '5.00'
    },
    {
        id: 15,
        img: "/public/images/b15.webp",
        name:"Cheddar BLT Burgers with Tarragon Russian Dressing",
        desc: "Chef Laurent Tourondel brushes burgers with butter while they're on the grill. The natural sugars caramelize, making the meat on these BLT burgers extra-delicious.",
        price: '3.40'
    },
    {
        id: 16,
        img: "/public/images/b16.webp",
        name:"Ginger-Sesame Pork Burgers with Slaw",
        desc: "Former F&W senior associate recipe developer Melissa Rubel Jacobson adds scallions, fresh ginger, garlic, and sesame oil to ground pork to make juicy burgers. They're ready in just 25 minutes.",
        price: '2.00'
    },
    {
        id: 17,
        img: "/public/images/b17.webp",
        name:"Nacho Burgers",
        desc: "These next-level burgers from Bobby Flay are topped with gooey cheese, salsa, and tortilla chips. Pair them with a bold, berry-rich Zinfandel.",
        price: '3.00'
    },
    {
        id: 18,
        img: "/public/images/b18.webp",
        name:"Umami Burgers with Port and Stilton",
        desc: 'For this burger, resist the urge to pile on classic toppings like lettuce, tomato, and ketchup. "The port is your condiment," Adam Fleischman says. The wine is reduced and drizzled on top of Stilton-topped burgers for flavor-packed results.',
        price: '3.50'
    },
    {
        id: 19,
        img: "/public/images/b19.webp",
        name:"Lamb Burgers with Onion Soup Aioli",
        desc: "Instead of putting caramelized onions on these tasty lamb burgers, Food & Wine's Justin Chapple whisks onion soup mix into mayonnaise for a very playful and delicious spread.",
        price: '2.50'
    },
    {
        id: 20,
        img: "/public/images/b20.webp",
        name:"Shrimp Burgers",
        desc: "This hearty shrimp burger is a nod to the classic New Orleans po'boy, but without the hassle of pulling out the deep fryer. The trick here is putting half the shrimp into a food processor to use as a binder for the burger, meaning that the patty has more shrimp flavor.",
        price: '4.00'
    },
]

export default burger