// =====================================================================
//  GIBSON RANCH PRODUCTS  —  the one place to add, edit or remove items
// =====================================================================
//  Each product is one block between { and }. To change something,
//  edit the text inside the quotes and save.
//
//    id          short name with dashes, no spaces. It becomes the product's
//                own link: gibson-ranch.vercel.app/?product=summer-bouquet
//                (use that link in your Meta catalog). Don't change it later.
//    title       name shown on the site
//    cat         'flowers', 'sourdough' or 'pottery'  (picks the tab)
//    price       number only, no $  e.g. '35.00'
//    img         photo in the images folder, e.g. 'images/flowers-jars.jpg'
//    available   true = can buy,  false = shows "Sold Out"
//    stripeLink  paste the Stripe Payment Link here (https://buy.stripe.com/...)
//                Leave it '' and the button says "Coming Soon".
//    comingLabel (optional) what the button says while stripeLink is empty,
//                e.g. 'Coming Summer 2027'. Leave it out for "Coming Soon".
//    description the text in the product pop-up
//
//  To add a product: copy a whole block (from { to },), paste it below,
//  and change the details. To remove one: delete its whole block.
// =====================================================================

window.PRODUCTS = [
  {
    id: 'summer-bouquet',
    title: 'Summer Bouquet',
    cat: 'flowers',
    price: '30.00',
    img: 'images/product-summer-bouquet.jpg',
    available: true,
    stripeLink: '',
    comingLabel: 'Coming Summer 2027',
    description: '<p>A hand-gathered bouquet of zinnias, dahlias and whatever else is blooming in our fields, cut fresh the morning you get it. Made by hand at Gibson Ranch, so no two are alike.</p><p>Coming summer 2027.</p>'
  },
  {
    id: 'sourdough-loaf',
    title: 'Sourdough Loaf',
    cat: 'sourdough',
    price: '12.00',
    img: 'images/product-sourdough-loaf.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/9B614naYbcRs9uie5qffy08',
    description: '<p>Our classic sourdough, made with a live starter and slow-fermented for a crisp, crackly crust. Baked fresh in small batches.</p><p>Pre-orders open weekly — order by Thursday for weekend pick-up.</p>'
  },
  {
    id: 'parmesan-garlic-loaf',
    title: 'Parmesan Garlic Loaf',
    cat: 'sourdough',
    price: '15.00',
    img: 'images/product-parmesan-garlic-loaf.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/bJe00jc2f7x8bCq6CYffy09',
    description: '<p>Our sourdough folded with parmesan and garlic and baked until the crust turns golden and crisp. Baked fresh in small batches.</p><p>Pre-orders open weekly — order by Thursday for weekend pick-up.</p>'
  },
  {
    id: 'glazed-stoneware-vase',
    title: 'Glazed Stoneware Vase',
    cat: 'pottery',
    price: '249.00',
    img: 'images/glazed-stoneware-vase.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/fZudR9d6jg3E49Yf9uffy07',
    description: '<p>A handmade stoneware vase glazed like a prairie sunset. Soft peach at the rim melts into pale evening blue, then deepens through olive and earthy brown to a warm rust glow at the base. Made by hand at Gibson Ranch, so no two are alike.</p>'
  },
  {
    id: 'raku-bull-skull',
    title: 'Raku Bull Skull',
    cat: 'pottery',
    price: '55.00',
    img: 'images/raku-bull-skull.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/14AaEX8Q3aJk35Uf9uffy06',
    description: '<p>A little raku bull skull with a crackled turquoise glaze and flashes of copper, purple and blue where the fire touched it. Made by hand at Gibson Ranch, so no two are alike.</p>'
  },
  {
    id: 'raku-christmas-tree',
    title: 'Raku Christmas Tree',
    cat: 'pottery',
    price: '85.00',
    img: 'images/raku-christmas-tree.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/aFaeVdgiv8Bc6i6f9uffy05',
    description: '<p>A tiered raku Christmas tree that shimmers in blue, copper and soft pink as the light moves across it. Made by hand at Gibson Ranch, so no two are alike.</p>'
  },
  {
    id: 'raku-crowned-skull-crackle',
    title: 'Crowned Raku Skull, Crackle Turquoise',
    cat: 'pottery',
    price: '75.00',
    img: 'images/raku-crowned-skull-crackle.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/7sY3cv3vJaJk5e25yUffy04',
    description: '<p>A crowned raku skull covered in a deep crackle turquoise glaze. The crown is open, so it works as a planter or a holder for whatever you like. Made by hand at Gibson Ranch, so no two are alike.</p>'
  },
  {
    id: 'raku-crowned-skull-blue',
    title: 'Crowned Raku Skull, Iridescent Blue',
    cat: 'pottery',
    price: '75.00',
    img: 'images/raku-crowned-skull-blue.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/28EfZh7LZ4kW0XM3qMffy03',
    description: '<p>A crowned raku skull in a smooth blue glaze with iridescent flashes of pink and copper. The crown is open, so it works as a planter or a holder for whatever you like. Made by hand at Gibson Ranch, so no two are alike.</p>'
  },
  {
    id: 'raku-bear',
    title: 'Raku Bear',
    cat: 'pottery',
    price: '85.00',
    img: 'images/raku-bear.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/8x29AT8Q3g3E49Y0eAffy02',
    description: '<p>A raku bear wandering in turquoise, with smoky black and copper-pink flashes from the fire. Made by hand at Gibson Ranch, so no two are alike.</p>'
  },
  {
    id: 'peach-black-planter-pot',
    title: 'Peach and Black Planter Pot',
    cat: 'pottery',
    price: '35.00',
    img: 'images/peach-black-planter-pot.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/dRm6oH3vJdVweOC8L6ffy00',
    description: '<p>A wheel-thrown planter pot with a flared peach rim that deepens into a rich black base, with drips of white and blue running through the middle. It has drainage holes in the bottom, so it is ready for your favorite plant. Made by hand at Gibson Ranch, so no two are alike.</p>'
  },
  {
    id: 'wavy-cream-planter-pot',
    title: 'Wavy Cream and Blue Planter Pot',
    cat: 'pottery',
    price: '55.00',
    img: 'images/wavy-cream-planter-pot.jpg',
    available: true,
    stripeLink: 'https://buy.stripe.com/4gMdR9ean9Fg49Ygdyffy01',
    description: '<p>A wide, deep planter pot with a soft, wavy rim, glazed in creamy blue with speckles of warm brown. It has drainage holes in the bottom and plenty of room for roots, so it is ready for a full plant or a mix of succulents. Made by hand at Gibson Ranch, so no two are alike.</p>'
  }
];
