import express from 'express'

const app = express()

// Task 1
app.get('/greetings/:username', (req, res) => {
    res.send(`<h2>Hello there ${req.params.username}</h2>`)
})

// Task 2
app.get('/roll/:number', (req, res) => {
    const number = Number(req.params.number);
    if (isNaN(number)) {
        res.send(`<h2>You must specify a number</h2>`)
    }
    else {
        const roll = Math.floor(Math.random() * (number + 1));
        res.send(`<h2>You rolled a ${roll}</h2>`)
    }
})

// Task 3

const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];

app.get('/collectibles/:index', (req, res) => {
    if (Number(req.params.index) < collectibles.length) {
        const collectible = collectibles[req.params.index];
        res.send(`<h2>So you want the ${collectible.name}? For £${collectible.price}, it can be yours!</h2>`)
    }
    else {
        res.send('<h2>This item is not yet in stock. Check back soon!</h2>');
    }
})

// Task 4
const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];


app.get('/shoes', (req, res) => {
    const minPrice = req.query['min-price']
    const maxPrice = req.query['max-price']
    const type = req.query['type']

    const filteredArray = shoes
    .filter(shoe => !maxPrice || shoe.price <= Number(maxPrice))
    .filter((shoe) => !minPrice || shoe.price >= Number(minPrice))
    .filter(shoe => (shoe.type === type || !type))
    
    const list = filteredArray.map((shoe) => `<li>Name: ${shoe.name}, Price: ${shoe.price}, Type: ${shoe.type}</li>`);
    res.send(`<ul>${list}</ul>`);
});

app.listen(3000, () => {
    console.log('Listening on port 3000');
})