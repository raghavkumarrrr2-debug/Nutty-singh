/**
 * Nutty Singh – Knowledge Base
 * Paradise Nuts Customer Assistant
 * ─────────────────────────────────────────────────────────
 * Rule-based Q&A knowledge store.
 * Each entry has:
 *   id       – unique identifier
 *   patterns – array of substrings/keywords to match against user input
 *   answer   – markdown-lite HTML response string
 *   weight   – optional priority (higher = preferred when tied)
 * ─────────────────────────────────────────────────────────
 * Source: paradise-nuts.vercel.app (verified May 2026)
 */

window.NUTTY_KNOWLEDGE_BASE = [

  /* ── Greetings ─────────────────────────────────── */
  {
    id: 'greeting',
    weight: 10,
    patterns: ['hello', 'hi ', 'hey', 'namaste', 'good morning', 'good afternoon',
                'good evening', 'howdy', 'greetings', 'hola', 'start', 'help me'],
    answer: `Namaste! 🙏 I'm <strong>Nutty Singh</strong>, your Paradise Nuts assistant.<br><br>
I can help you with products, ordering, quality, gifting, contact details and more.
What would you like to know today?`
  },

  /* ── All Products Overview ──────────────────────── */
  {
    id: 'all-products',
    weight: 9,
    patterns: ['what do you sell', 'what do you offer', 'what products', 'all products',
                'product range', 'product list', 'your products', 'range of products',
                'collection', 'what have you got', 'what is available', 'show me', 'catalogue'],
    answer: `Paradise Nuts offers a premium range of dry fruits and nuts 🌰<br><br>
<strong>🥜 Nuts</strong><br>
&nbsp;• Almonds &nbsp;• Cashews &nbsp;• Pistachios<br><br>
<strong>🍇 Dried Fruits</strong><br>
&nbsp;• Figs &nbsp;• Raisins<br><br>
All sourced directly from the finest farms for maximum freshness and nutrition.
<br><br>👉 <a href="https://paradise-nuts.vercel.app/catalog.html" target="_blank">Browse the full Shop</a>`
  },

  /* ── Almonds ────────────────────────────────────── */
  {
    id: 'almonds',
    weight: 8,
    patterns: ['almond', 'badam'],
    answer: `Yes! 🌰 Paradise Nuts stocks <strong>premium almonds</strong> sourced directly from the finest farms.<br><br>
Our almonds are 100% authentic, farm-fresh, and carefully packaged to preserve maximum nutrients.<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html?category=Nuts" target="_blank">Shop Almonds</a>`
  },

  /* ── Cashews ────────────────────────────────────── */
  {
    id: 'cashews',
    weight: 8,
    patterns: ['cashew', 'kaju'],
    answer: `Absolutely! 🥜 We carry <strong>premium cashews</strong> at Paradise Nuts — crisp, naturally rich, and
sourced from top farms globally.<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html?category=Nuts" target="_blank">Shop Cashews</a>`
  },

  /* ── Pistachios ─────────────────────────────────── */
  {
    id: 'pistachios',
    weight: 8,
    patterns: ['pistachio', 'pista'],
    answer: `Yes! 🫚 Paradise Nuts carries <strong>premium pistachios</strong> — hand-selected from the finest sources
for superior taste and quality.<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html?category=Nuts" target="_blank">Shop Pistachios</a>`
  },

  /* ── Walnuts ────────────────────────────────────── */
  {
    id: 'walnuts',
    weight: 8,
    patterns: ['walnut', 'akhrot'],
    answer: `Walnuts are part of Paradise Nuts' premium dry-fruit family 🌰<br><br>
For the most up-to-date stock availability, please visit our shop or contact us directly.<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html?category=Nuts" target="_blank">Browse Nuts</a>
&nbsp;|&nbsp; <a href="https://paradise-nuts.vercel.app/contact.html" target="_blank">Contact Us</a>`
  },

  /* ── Figs ───────────────────────────────────────── */
  {
    id: 'figs',
    weight: 8,
    patterns: ['fig', 'anjeer'],
    answer: `Yes! 🫐 We offer <strong>premium dried figs</strong> — naturally sweet, highly nutritious, and
sourced from quality farms.<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html?category=Dried+Fruits" target="_blank">Shop Dried Fruits</a>`
  },

  /* ── Raisins ────────────────────────────────────── */
  {
    id: 'raisins',
    weight: 8,
    patterns: ['raisin', 'kishmish', 'dried grape', 'sultana'],
    answer: `Yes! 🍇 Paradise Nuts stocks <strong>sun-dried raisins</strong> full of natural sweetness and flavour.<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html?category=Dried+Fruits" target="_blank">Shop Dried Fruits</a>`
  },

  /* ── Dried Fruits (category) ────────────────────── */
  {
    id: 'dried-fruits',
    weight: 7,
    patterns: ['dried fruit', 'dry fruit', 'dryfruit'],
    answer: `Paradise Nuts specialises in <strong>premium dried fruits</strong> 🌿<br><br>
Our dried-fruit range includes figs, raisins, and more — all sourced from the finest farms globally.<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html?category=Dried+Fruits" target="_blank">Explore Dried Fruits</a>`
  },

  /* ── Nuts (category) ────────────────────────────── */
  {
    id: 'nuts-category',
    weight: 7,
    patterns: ['premium nuts', 'all nuts', 'types of nuts', 'nut category', 'nuts category'],
    answer: `Our <strong>Nuts collection</strong> includes almonds, cashews, and pistachios — all premium quality,
farm-fresh, and 100% authentic 🌰<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html?category=Nuts" target="_blank">Shop All Nuts</a>`
  },

  /* ── Quality ────────────────────────────────────── */
  {
    id: 'quality',
    weight: 8,
    patterns: ['quality', 'authentic', 'original', 'genuine', 'pure', 'fresh', 'natural',
                'organic', 'farm fresh', 'sourcing', 'source', 'trustworthy', 'safe',
                'certified', 'guarantee'],
    answer: `Quality is at the heart of everything we do at Paradise Nuts ✨<br><br>
✅ <strong>100% Authentic</strong> — Uncompromising quality with rigorous sourcing standards<br>
🌾 <strong>Farm Fresh</strong> — Delivered straight from farms to preserve maximum nutrients<br>
🔒 <strong>Secure Platform</strong> — Shop with absolute peace of mind on our encrypted platform<br><br>
We source only the finest premium dry fruits and nuts globally — no shortcuts, no compromises.`
  },

  /* ── Packaging ──────────────────────────────────── */
  {
    id: 'packaging',
    weight: 7,
    patterns: ['packag', 'packed', 'packing', 'seal', 'sealed', 'container', 'box',
                'bag', 'wrapper', 'how is it packed', 'how are they packed'],
    answer: `Paradise Nuts products are carefully packaged to preserve freshness, nutrients,
and natural flavour 📦<br><br>
Our packaging is designed to maintain farm-fresh quality from source right to your doorstep.
For specific packaging details or bulk packaging enquiries, reach out to us at
<strong>info@paradisenuts.com</strong>.`
  },

  /* ── How to Order ───────────────────────────────── */
  {
    id: 'order',
    weight: 8,
    patterns: ['how to order', 'place an order', 'place order', 'how do i buy',
                'how can i buy', 'ordering process', 'steps to order', 'how to purchase',
                'checkout', 'add to cart'],
    answer: `Ordering from Paradise Nuts is simple 🛒<br><br>
<strong>1.</strong> Visit the <a href="https://paradise-nuts.vercel.app/catalog.html" target="_blank">Shop</a><br>
<strong>2.</strong> Browse our premium nuts & dried fruits<br>
<strong>3.</strong> Add your favourites to the cart<br>
<strong>4.</strong> Proceed to secure checkout<br><br>
Need help? Call <strong>+91-98765-43210</strong> or email <strong>info@paradisenuts.com</strong>`
  },

  /* ── Buy / Purchase (simple) ────────────────────── */
  {
    id: 'buy',
    weight: 6,
    patterns: [' buy ', ' buy?', 'purchase', 'i want to buy', 'want to order',
                'interested in buying', 'want to purchase'],
    answer: `You can browse and buy directly from our online shop 🛒<br><br>
👉 <a href="https://paradise-nuts.vercel.app/catalog.html" target="_blank">Visit the Paradise Nuts Shop</a><br><br>
If you need any assistance, contact us at <strong>info@paradisenuts.com</strong> or <strong>+91-98765-43210</strong>.`
  },

  /* ── Contact ────────────────────────────────────── */
  {
    id: 'contact',
    weight: 9,
    patterns: ['contact', 'reach', ' call ', 'phone', 'email', 'mail', 'message',
                'get in touch', 'customer support', 'customer care', 'helpline',
                'speak to', 'talk to'],
    answer: `Here's how to reach Paradise Nuts 📞<br><br>
📍 <strong>Address:</strong> Sector 11 GT Road, Panipat, Haryana<br>
📞 <strong>Phone:</strong> +91-98765-43210<br>
📧 <strong>Email:</strong> info@paradisenuts.com<br>
🌐 <strong>Website:</strong> <a href="https://paradise-nuts.vercel.app" target="_blank">paradise-nuts.vercel.app</a><br><br>
Or use our <a href="https://paradise-nuts.vercel.app/contact.html" target="_blank">Contact Form</a> — we'll get back to you shortly!`
  },

  /* ── Location ───────────────────────────────────── */
  {
    id: 'location',
    weight: 9,
    patterns: ['location', 'address', 'where are you', 'situated', 'based in',
                'panipat', 'haryana', 'head office', 'office', 'store location',
                'shop address', 'where is paradise'],
    answer: `Paradise Nuts is headquartered at 📍<br><br>
<strong>Sector 11 GT Road, Panipat, Haryana</strong><br><br>
📞 <strong>+91-98765-43210</strong><br>
📧 <strong>info@paradisenuts.com</strong><br><br>
You can also reach us via our <a href="https://paradise-nuts.vercel.app/contact.html" target="_blank">Contact Page</a>.`
  },

  /* ── Bulk Orders ────────────────────────────────── */
  {
    id: 'bulk',
    weight: 8,
    patterns: ['bulk', 'wholesale', 'large order', 'large quantity', 'big order',
                'corporate order', 'trade', 'b2b', 'resell', 'reseller', 'distributor'],
    answer: `Interested in bulk or wholesale orders? 📦 We'd love to help!<br><br>
For bulk enquiries please contact our team directly:<br><br>
📞 <strong>Phone:</strong> +91-98765-43210<br>
📧 <strong>Email:</strong> info@paradisenuts.com<br><br>
Or use our <a href="https://paradise-nuts.vercel.app/contact.html" target="_blank">Contact Form</a>
and mention your bulk requirement. Our team will respond promptly.`
  },

  /* ── Gifting ────────────────────────────────────── */
  {
    id: 'gifting',
    weight: 8,
    patterns: ['gift', 'hamper', 'present', 'occasion', 'diwali', 'eid', 'wedding',
                'festival', 'corporate gift', 'festive', 'gifting', 'gift pack',
                'gift box', 'christmas', 'anniversary'],
    answer: `Premium dry fruits make the most thoughtful and elegant gifts 🎁<br><br>
Paradise Nuts products are perfect for:<br><br>
✨ Festive hampers (Diwali, Eid, Christmas)<br>
💍 Wedding favours & return gifts<br>
🏢 Corporate gifting<br>
🎂 Special occasions & celebrations<br><br>
For gift packaging or custom hamper enquiries, contact us at <strong>info@paradisenuts.com</strong>.`
  },

  /* ── Pricing ────────────────────────────────────── */
  {
    id: 'price',
    weight: 7,
    patterns: ['price', 'prices', 'pricing', 'cost', 'rate ', 'how much',
                'cheap', 'expensive', 'affordable', 'discount', 'deal', 'offer'],
    answer: `For the latest pricing on our premium nuts and dried fruits, please visit our
<a href="https://paradise-nuts.vercel.app/catalog.html" target="_blank">Shop</a>
where all current prices are listed 💰<br><br>
For special bulk or wholesale pricing, contact us at <strong>info@paradisenuts.com</strong>
or <strong>+91-98765-43210</strong>.`
  },

  /* ── Shipping / Delivery ────────────────────────── */
  {
    id: 'shipping',
    weight: 7,
    patterns: ['shipping', 'delivery', 'deliver', 'dispatch', 'courier', 'ship',
                'how long', 'how many days', 'track', 'tracking', 'express', 'arrive',
                'when will', 'transit'],
    answer: `For up-to-date shipping and delivery information, please check our
<strong>Shipping Policy</strong> on the website, or contact our team 🚚<br><br>
📞 <strong>+91-98765-43210</strong><br>
📧 <strong>info@paradisenuts.com</strong><br><br>
We'll be happy to share delivery timelines and available options for your area.`
  },

  /* ── Returns & Refunds ──────────────────────────── */
  {
    id: 'returns',
    weight: 7,
    patterns: ['return', 'refund', 'exchange', 'replace', 'replacement', 'complaint',
                'damaged', 'wrong item', 'cancel', 'cancellation', 'money back'],
    answer: `We want you to be completely happy with every Paradise Nuts purchase 😊<br><br>
For returns, refunds, or any product concerns, please reach our team:<br><br>
📞 <strong>+91-98765-43210</strong><br>
📧 <strong>info@paradisenuts.com</strong><br><br>
You can also refer to our <strong>Returns &amp; Refunds Policy</strong> on the website.
Our team will assist you as quickly as possible.`
  },

  /* ── Nutrition / Health ─────────────────────────── */
  {
    id: 'nutrition',
    weight: 6,
    patterns: ['nutrition', 'nutritious', 'healthy', 'health benefit', 'protein',
                'calories', 'calorie', 'vitamin', 'mineral', 'good for', 'benefit'],
    answer: `Dry fruits and nuts are among nature's most nutritious foods 🌿<br><br>
They are naturally rich in healthy fats, proteins, fibre, vitamins, and minerals —
making them a great daily snack for all ages.<br><br>
For specific nutritional details about a product, please check the product listing in
our <a href="https://paradise-nuts.vercel.app/catalog.html" target="_blank">Shop</a>
or contact us at <strong>info@paradisenuts.com</strong>.`
  },

  /* ── About the Company ──────────────────────────── */
  {
    id: 'about',
    weight: 7,
    patterns: ['about', 'who are you', 'paradise nuts', 'about paradise', 'brand',
                'company', 'story', 'mission', 'vision', 'founded', 'since when',
                'tell me about'],
    answer: `<strong>Paradise Nuts</strong> — <em>Pure Bliss in Every Bite</em> 🌰<br><br>
We source the finest premium dry fruits and nuts globally, with an unwavering focus on:<br><br>
✅ 100% Authentic products<br>
🌾 Farm-fresh direct sourcing<br>
🔒 A secure, trustworthy shopping experience<br><br>
Our range covers almonds, cashews, pistachios, figs, raisins and more.<br><br>
👉 <a href="https://paradise-nuts.vercel.app" target="_blank">Visit paradise-nuts.vercel.app</a>`
  },

  /* ── Thank You ──────────────────────────────────── */
  {
    id: 'thanks',
    weight: 5,
    patterns: ['thank you', 'thankyou', 'thanks', 'appreciate', 'helpful', 'great help',
                'awesome', 'wonderful', 'perfect', 'brilliant'],
    answer: `You're most welcome! 😊 It's my pleasure to help.<br><br>
If you have any more questions about Paradise Nuts, feel free to ask anytime. Happy shopping! 🌰✨`
  },

  /* ── Farewell ───────────────────────────────────── */
  {
    id: 'bye',
    weight: 5,
    patterns: ['bye', 'goodbye', 'good bye', 'see you', 'see ya', 'later', 'take care',
                'that\'s all', 'nothing else', 'no more questions'],
    answer: `Thank you for visiting Paradise Nuts! 🌰<br><br>
Have a wonderful day, and enjoy the <em>Pure Bliss in Every Bite</em>. Come back anytime! 😊`
  }

];

/* ─────────────────────────────────────────────────────────
   Quick Reply Chip Suggestions
   Shown below the welcome message for fast user access
───────────────────────────────────────────────────────── */
window.NUTTY_QUICK_REPLIES = [
  { label: '🌰 Products',       text: 'What products do you offer?' },
  { label: '🛒 How to Order',   text: 'How do I place an order?' },
  { label: '📦 Bulk Orders',    text: 'Do you offer bulk orders?' },
  { label: '🎁 Gifting',        text: 'Are your products good for gifting?' },
  { label: '📞 Contact',        text: 'How can I contact Paradise Nuts?' },
  { label: '📍 Location',       text: 'Where is Paradise Nuts located?' },
  { label: '✅ Quality',        text: 'Are your products authentic and fresh?' },
  { label: '🚚 Delivery',       text: 'What are your delivery / shipping options?' }
];
