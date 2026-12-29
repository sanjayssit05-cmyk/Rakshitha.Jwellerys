export const brand = {
  name: 'Rakshitha Jewellery',
  phone: '918525852706',
  displayPhone: '+91 85258 52706',
  email: 'hello@rakshitajewellery.com',
  address: 'T. Nagar, Chennai, Tamil Nadu',
  instagram: 'https://instagram.com/',
}

export const products = [
  { id: 1, name: 'The Lakshmi Haaram', category: 'Gold', purity: '22K · 916', weight: '24.6 g', craft: 'Temple hand-finish', price: 184500, oldPrice: 205000, tag: 'Bestseller', image: 'photo-1617038220319-276d3cfab638', description: 'A temple-inspired heirloom necklace, hand-finished with intricate Lakshmi motifs and a warm antique glow.' },
  { id: 2, name: 'Aarohi Diamond Drops', category: 'Diamond', purity: '18K gold', weight: '3.8 g', craft: 'Brilliant cut', price: 68500, tag: 'New arrival', image: 'photo-1535632066927-ab7c9ab60908', description: 'Light-catching diamond drops designed for celebrations, and every beautiful moment in between.' },
  { id: 3, name: 'Mehr Polki Choker', category: 'Bridal', purity: '22K · 916', weight: '38.2 g', craft: 'Heritage polki', price: 246000, tag: 'Bridal edit', image: 'photo-1599643478518-a784e5dc4c8f', description: 'An heirloom-worthy polki choker with delicate detailing, made to make your wedding day unforgettable.' },
  { id: 4, name: 'Mogra Gold Bangles', category: 'Gold', purity: '22K · 916', weight: '12.4 g / pair', craft: 'Floral engraving', price: 92500, image: 'photo-1611652022419-a9419f74343d', description: 'A graceful pair of sculpted bangles inspired by the soft, timeless beauty of mogra flowers.' },
  { id: 5, name: 'Nila Pearl Necklace', category: 'Diamond', purity: '18K gold', weight: '16.2 g', craft: 'Pearl & diamond', price: 128000, tag: 'Limited', image: 'photo-1599643477877-530eb83abc8e', description: 'Luminous pearls and delicate sparkle come together in a necklace made for treasured evenings.' },
  { id: 6, name: 'Maya Temple Jhumkas', category: 'Bridal', purity: '22K · 916', weight: '18.1 g / pair', craft: 'Temple detailing', price: 78500, image: 'photo-1630019852942-f89202989a59', description: 'Statement temple jhumkas with a lovingly detailed finish and a beautiful heirloom feel.' },
  { id: 7, name: 'Tara Everyday Chain', category: 'Gold', purity: '22K · 916', weight: '6.8 g', craft: 'Everyday classic', price: 54800, tag: 'Everyday', image: 'photo-1611591437281-460bfbe1220a', description: 'A fine, versatile gold chain that brings a little everyday radiance to your jewellery box.' },
  { id: 8, name: 'Ira Diamond Ring', category: 'Diamond', purity: '18K gold', weight: '4.1 g', craft: 'Modern solitaire', price: 112000, tag: 'New arrival', image: 'photo-1605100804763-247f67b3557e', description: 'A modern heirloom with a brilliant centre stone and an elegant, refined silhouette.' },
]

export const collections = [
  { name: 'The Gold Edit', subtitle: 'A glow that stays with you', category: 'Gold', image: 'photo-1617038220319-276d3cfab638' },
  { name: 'Diamonds, Always', subtitle: 'Made for your brightest days', category: 'Diamond', image: 'photo-1535632066927-ab7c9ab60908' },
  { name: 'Bridal Heirlooms', subtitle: 'For the beginning of forever', category: 'Bridal', image: 'photo-1599643478518-a784e5dc4c8f' },
]

export const imageUrl = (id, width = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
export const formatPrice = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
