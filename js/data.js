/**
 * H&H Boutique — Static Sample Catalog & Editorial Data (Frontend Demo)
 */
(function (global) {
  'use strict';

  const CATEGORIES = [
    {
      id: 'ethnic-wear',
      name: 'Ethnic Wear',
      subtitle: 'Handcrafted silk silhouettes & zari heirlooms',
      image: 'assets/images/cat-ethnic.jpg',
      span: 'large'
    },
    {
      id: 'western-wear',
      name: 'Western Wear',
      subtitle: 'Fluid modern tailoring & effortless poise',
      image: 'assets/images/cat-dresses.jpg',
      span: 'standard'
    },
    {
      id: 'dresses',
      name: 'Dresses',
      subtitle: 'Luminous bias-cut satin & evening drapes',
      image: 'assets/images/cat-party.jpg',
      span: 'standard'
    },
    {
      id: 'kurtis',
      name: 'Kurtis',
      subtitle: 'Breathable handloom chanderi & tonal threadwork',
      image: 'assets/images/cat-kurtis.jpg',
      span: 'standard'
    },
    {
      id: 'party-wear',
      name: 'Party Wear',
      subtitle: 'Sculptural couture for candlelit soirées',
      image: 'assets/images/featured-collection.jpg',
      span: 'large'
    },
    {
      id: 'accessories',
      name: 'Accessories',
      subtitle: 'Artisanal dupattas, kundan accents & silk finishes',
      image: 'assets/images/detail-zari.jpg',
      span: 'standard'
    }
  ];

  const PRODUCTS = [
    {
      id: 'noor-ivory-zari-anarkali',
      name: 'Noor Ivory Zari Anarkali Set',
      category: 'ethnic-wear',
      categoryLabel: 'Ethnic Wear',
      price: 14800,
      originalPrice: 17500,
      badge: 'New Arrival',
      isNewArrival: true,
      isBestSeller: true,
      image: 'assets/images/cat-ethnic.jpg',
      hoverImage: 'assets/images/detail-zari.jpg',
      gallery: [
        'assets/images/cat-ethnic.jpg',
        'assets/images/detail-zari.jpg',
        'assets/images/prod-organza.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Warm Ivory', hex: '#FAF7F1' },
        { name: 'Champagne', hex: '#E8D2B5' }
      ],
      description:
        'Woven from luminous Mulberry raw silk, the Noor Anarkali flows into graceful architectural panels finished with antique gold zari embroidery along the neckline, cuffs, and scalloped organza dupatta.',
      details: [
        '100% pure raw silk bodice with breathable cotton-mul lining',
        'Hand-worked antique gold marodi & resham botanical motifs',
        'Includes flared Anarkali kurta, tailored churidar & scalloped organza dupatta',
        'Relaxed empire-line drape designed for effortless movement'
      ],
      care: 'Dry clean only. Store folded inside a breathable muslin garment bag away from direct moisture.',
      delivery: 'Complimentary insured courier delivery across India within 4–6 business days.'
    },
    {
      id: 'saira-champagne-bias-dress',
      name: 'Saira Champagne Bias Satin Dress',
      category: 'dresses',
      categoryLabel: 'Dresses',
      price: 8900,
      originalPrice: null,
      badge: 'New Arrival',
      isNewArrival: true,
      isBestSeller: false,
      image: 'assets/images/cat-dresses.jpg',
      hoverImage: 'assets/images/detail-silk-drape.jpg',
      gallery: [
        'assets/images/cat-dresses.jpg',
        'assets/images/detail-silk-drape.jpg',
        'assets/images/cat-party.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Champagne', hex: '#E8D2B5' },
        { name: 'Warm Espresso', hex: '#211B19' }
      ],
      description:
        'Cut on a true 45-degree bias for fluid movement, the Saira Midi Dress drapes softly across the collarbone with a quiet cowl neckline and liquid-gold sheen.',
      details: [
        'Heavyweight Italian-weave silk-cupro satin',
        'Soft cowl neckline with concealed side seam finishing',
        'French seams for a refined interior finish',
        'Midi length falling gracefully below the calf'
      ],
      care: 'Gentle dry clean or cold hand wash inside-out. Steam lightly on low silk setting.',
      delivery: 'Dispatches within 48 hours; complimentary express delivery on orders above ₹7,500.'
    },
    {
      id: 'aaradhya-espresso-silk-drape',
      name: 'Aaradhya Espresso Gold Silk Drape',
      category: 'party-wear',
      categoryLabel: 'Party Wear',
      price: 18500,
      originalPrice: 21000,
      badge: 'New Arrival',
      isNewArrival: true,
      isBestSeller: true,
      image: 'assets/images/featured-collection.jpg',
      hoverImage: 'assets/images/detail-espresso-silk.jpg',
      gallery: [
        'assets/images/featured-collection.jpg',
        'assets/images/detail-espresso-silk.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Deep Espresso', hex: '#211B19' },
        { name: 'Antique Gold', hex: '#B88A52' }
      ],
      description:
        'An ode to sculptural quiet luxury. The Aaradhya Pre-Draped Saree Gown pairs a structured cap-sleeve corset bodice with fluid espresso-gold tissue silk pleats.',
      details: [
        'Pre-stitched pleated silhouette for effortless 60-second wear',
        'Hand-woven metallic zari tissue pallu in antique gold',
        'Sculpted sweetheart bodice with concealed side zip',
        'Lined in pure soft crepe for all-evening comfort'
      ],
      care: 'Specialist dry clean only. Air dry flat after wear before storing in cotton wrap.',
      delivery: 'Made-to-order finishing in 5–7 business days with complimentary white-glove shipping.'
    },
    {
      id: 'meher-chanderi-kurti',
      name: 'Meher Handloom Chanderi Kurti',
      category: 'kurtis',
      categoryLabel: 'Kurtis',
      price: 5400,
      originalPrice: null,
      badge: 'New Arrival',
      isNewArrival: true,
      isBestSeller: true,
      image: 'assets/images/cat-kurtis.jpg',
      hoverImage: 'assets/images/detail-chanderi.jpg',
      gallery: [
        'assets/images/cat-kurtis.jpg',
        'assets/images/brand-story.jpg',
        'assets/images/detail-chanderi.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Soft Cream', hex: '#F1EADF' },
        { name: 'Muted Taupe', hex: '#8C8176' }
      ],
      description:
        'Tailored from featherlight handloom Chanderi silk-cotton, the Meher Kurti showcases delicate tonal dabka and antique zari embroidery around a clean split-round neckline.',
      details: [
        'Handspun Chanderi silk-cotton blend with soft voile lining',
        'Intricate artisanal placket and cuff embroidery',
        'Straight-cut silhouette with subtle side slits',
        'Breathable all-day luxury for intimate gatherings & workdays'
      ],
      care: 'Dry clean recommended for first wash; gentle cold hand wash thereafter.',
      delivery: 'In stock — ships within 24–48 business hours across India.'
    },
    {
      id: 'vanya-travertine-evening-gown',
      name: 'Vanya Travertine Silk Evening Gown',
      category: 'party-wear',
      categoryLabel: 'Party Wear',
      price: 16200,
      originalPrice: null,
      badge: 'Limited',
      isNewArrival: true,
      isBestSeller: false,
      image: 'assets/images/cat-party.jpg',
      hoverImage: 'assets/images/detail-silk-drape.jpg',
      gallery: [
        'assets/images/cat-party.jpg',
        'assets/images/promo-banner.jpg',
        'assets/images/detail-silk-drape.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Champagne', hex: '#E8D2B5' },
        { name: 'Warm Ivory', hex: '#FAF7F1' }
      ],
      description:
        'Designed to catch golden-hour light with every step, the Vanya Gown features slender rouleau straps, a softly draped neckline, and a sweeping floor-skimming train.',
      details: [
        'Pure mulberry silk charmeuse with silk-georgette lining',
        'Bias-cut skirt engineered for graceful fluid drape',
        'Adjustable delicate shoulder straps',
        'Sweep hem tailored for evening heels'
      ],
      care: 'Dry clean only. Hang on padded silk hanger.',
      delivery: 'Delivered in signature H&H keepsake garment box within 3–5 business days.'
    },
    {
      id: 'zoya-ivory-organza-ensemble',
      name: 'Zoya Ivory Organza Couture Ensemble',
      category: 'ethnic-wear',
      categoryLabel: 'Ethnic Wear',
      price: 22400,
      originalPrice: 25800,
      badge: 'New Arrival',
      isNewArrival: true,
      isBestSeller: false,
      image: 'assets/images/prod-organza.jpg',
      hoverImage: 'assets/images/detail-zari.jpg',
      gallery: [
        'assets/images/prod-organza.jpg',
        'assets/images/hero-editorial.jpg',
        'assets/images/detail-zari.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Warm Ivory', hex: '#FAF7F1' },
        { name: 'Antique Gold', hex: '#B88A52' }
      ],
      description:
        'Our signature campaign silhouette. Layers of gossamer silk organza dance over an embroidered raw-silk kalidar skirt, framed by delicate champagne zardozi borders.',
      details: [
        'Hand-embroidered silk organza jacket & flared lehenga skirt',
        '24-kali architectural flare for dramatic yet weightless drape',
        'Includes sheer hand-bordered organza dupatta',
        'Crafted over 90 artisan hours in our atelier'
      ],
      care: 'Specialist dry clean only. Store flat wrapped in acid-free tissue.',
      delivery: 'Ships within 5–7 business days with complimentary insured delivery.'
    },
    {
      id: 'elena-minimalist-slip-ensemble',
      name: 'Elena Minimalist Silk Slip Ensemble',
      category: 'western-wear',
      categoryLabel: 'Western Wear',
      price: 9600,
      originalPrice: null,
      badge: 'New Arrival',
      isNewArrival: true,
      isBestSeller: false,
      image: 'assets/images/cat-dresses.jpg',
      hoverImage: 'assets/images/cat-party.jpg',
      gallery: [
        'assets/images/cat-dresses.jpg',
        'assets/images/detail-silk-drape.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Warm Ivory', hex: '#FAF7F1' },
        { name: 'Champagne', hex: '#E8D2B5' }
      ],
      description:
        'Effortless contemporary tailoring meets luminous silk satin. Wear solo with sculptural gold earrings or layered beneath a structured linen blazer.',
      details: [
        'Matte-lustre pure silk-blend satin',
        'Clean architectural neckline with darted waist shaping',
        'Double-lined bust for opacity and structure',
        'Versatile day-to-evening silhouette'
      ],
      care: 'Dry clean or delicate cold wash. Cool iron on reverse.',
      delivery: 'Ships within 2–4 business days across India.'
    },
    {
      id: 'kundan-gold-cuff-accent',
      name: 'Aurelia Antique Gold Heritage Cuff',
      category: 'accessories',
      categoryLabel: 'Accessories',
      price: 3850,
      originalPrice: 4500,
      badge: 'New Arrival',
      isNewArrival: true,
      isBestSeller: true,
      image: 'assets/images/detail-zari.jpg',
      hoverImage: 'assets/images/detail-espresso-silk.jpg',
      gallery: [
        'assets/images/detail-zari.jpg',
        'assets/images/detail-espresso-silk.jpg'
      ],
      sizes: ['Free Size'],
      colors: [
        { name: 'Antique Gold', hex: '#B88A52' },
        { name: 'Champagne', hex: '#E8D2B5' }
      ],
      description:
        'Handcrafted brass finished in 22k antique matte gold plating with micro-pearl edging, designed to elevate both heirloom ethnic wear and sleek evening satin.',
      details: [
        'Nickel-free artisanal brass base with 22k matte gold micron plating',
        'Subtle hand-set freshwater seed pearl detailing',
        'Hinged comfort clasp fits most wrist sizes',
        'Presented in a velvet-lined H&H jewellery box'
      ],
      care: 'Keep away from perfume and moisture. Wipe gently with a soft dry cloth after wear.',
      delivery: 'Ready to ship — delivers in 2–4 business days.'
    },
    {
      id: 'amara-raw-silk-kurta-set',
      name: 'Amara Raw Silk Festive Kurta Set',
      category: 'ethnic-wear',
      categoryLabel: 'Ethnic Wear',
      price: 11900,
      originalPrice: null,
      badge: 'Best Seller',
      isNewArrival: false,
      isBestSeller: true,
      image: 'assets/images/cat-ethnic.jpg',
      hoverImage: 'assets/images/prod-organza.jpg',
      gallery: [
        'assets/images/cat-ethnic.jpg',
        'assets/images/detail-zari.jpg'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Warm Ivory', hex: '#FAF7F1' },
        { name: 'Soft Cream', hex: '#F1EADF' }
      ],
      description:
        'A timeless festive classic featuring tailored sleeves, finely worked neckline motifs, and a whisper-light organza dupatta edged in antique gold.',
      details: [
        'Pure Bangalore silk exterior with soft cotton lining',
        'Hand-embroidered cuffs and sweetheart collar trim',
        'Paired with tapered straight silk trousers',
        'Includes 2.5m scalloped organza dupatta'
      ],
      care: 'Dry clean only.',
      delivery: 'Dispatches within 48 hours.'
    },
    {
      id: 'celeste-champagne-column-midi',
      name: 'Celeste Champagne Column Midi',
      category: 'dresses',
      categoryLabel: 'Dresses',
      price: 10400,
      originalPrice: 12200,
      badge: 'Best Seller',
      isNewArrival: false,
      isBestSeller: true,
      image: 'assets/images/cat-party.jpg',
      hoverImage: 'assets/images/cat-dresses.jpg',
      gallery: [
        'assets/images/cat-party.jpg',
        'assets/images/cat-dresses.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Champagne', hex: '#E8D2B5' },
        { name: 'Deep Espresso', hex: '#211B19' }
      ],
      description:
        'Clean architectural poise in luminous champagne silk. Designed for cocktail evenings, destination weddings, and gallery receptions.',
      details: [
        '100% pure silk satin weave',
        'Elongated column silhouette with subtle flare at the hem',
        'Breathable cupro half-lining',
        'Invisible back zip closure'
      ],
      care: 'Dry clean only.',
      delivery: 'Complimentary delivery in 3–5 business days.'
    },
    {
      id: 'tara-linen-atelier-kurti',
      name: 'Tara Atelier Embroidered Linen Kurti',
      category: 'western-wear',
      categoryLabel: 'Western Wear',
      price: 8200,
      originalPrice: null,
      badge: 'Best Seller',
      isNewArrival: false,
      isBestSeller: true,
      image: 'assets/images/brand-story.jpg',
      hoverImage: 'assets/images/detail-chanderi.jpg',
      gallery: [
        'assets/images/brand-story.jpg',
        'assets/images/detail-chanderi.jpg'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Soft Cream', hex: '#F1EADF' },
        { name: 'Warm Ivory', hex: '#FAF7F1' }
      ],
      description:
        'Bridging refined Indian craft with modern minimalist tailoring. Crisp European flax-linen meets quiet antique gold hand-embroidery.',
      details: [
        'Pure Belgian linen-silk blend',
        'Minimalist notched neckline with fine zari embroidery',
        'Relaxed tailored fit with three-quarter sleeves',
        'Pairs seamlessly with wide-leg trousers or denim'
      ],
      care: 'Gentle cold hand wash or dry clean. Steam while slightly damp.',
      delivery: 'Ships in 2–4 business days.'
    },
    {
      id: 'ruhani-espresso-gold-stole',
      name: 'Ruhani Zari Tissue Silk Stole',
      category: 'accessories',
      categoryLabel: 'Accessories',
      price: 4600,
      originalPrice: null,
      badge: 'Best Seller',
      isNewArrival: false,
      isBestSeller: true,
      image: 'assets/images/detail-espresso-silk.jpg',
      hoverImage: 'assets/images/featured-collection.jpg',
      gallery: [
        'assets/images/detail-espresso-silk.jpg',
        'assets/images/featured-collection.jpg'
      ],
      sizes: ['Free Size'],
      colors: [
        { name: 'Deep Espresso', hex: '#211B19' },
        { name: 'Antique Gold', hex: '#B88A52' }
      ],
      description:
        'Handwoven Banarasi tissue silk stole blending deep espresso warp threads with luminous antique gold weft, finished with hand-knotted tassels.',
      details: [
        'Handwoven mulberry silk and tested zari tissue',
        'Generous 2.2m × 0.75m drape proportions',
        'Hand-knotted silk fringe detailing',
        'Versatile shawl or evening wrap'
      ],
      care: 'Dry clean only.',
      delivery: 'Ready to ship — delivers in 2–4 business days.'
    }
  ];

  const TESTIMONIALS = [
    {
      quote:
        'The Noor Anarkali arrived in a keepsake linen box, and the hand-worked antique gold embroidery looks even more exquisite in natural daylight than on screen. Truly heirloom quality.',
      name: 'Ananya Deshmukh',
      location: 'Mumbai',
      item: 'Noor Ivory Zari Anarkali Set',
      rating: 5
    },
    {
      quote:
        'I wore the Aaradhya Espresso Gold Drape to my sister’s sangeet reception. It felt weightless, stayed impeccably pleated all night, and drew compliments from everyone.',
      name: 'Meera Kapoor',
      location: 'New Delhi',
      item: 'Aaradhya Espresso Gold Silk Drape',
      rating: 5
    },
    {
      quote:
        'Finally a boutique that understands quiet luxury—impeccable bias cuts, breathable pure silks, and refined neutral tones without loud embellishments.',
      name: 'Kavya Nair',
      location: 'Bengaluru',
      item: 'Saira Champagne Bias Satin Dress',
      rating: 5
    },
    {
      quote:
        'The Meher Chanderi Kurti has become my absolute favourite for gallery openings and family lunches. The fabric drapes like a dream and feels wonderfully soft.',
      name: 'Rhea Malhotra',
      location: 'Jaipur',
      item: 'Meher Handloom Chanderi Kurti',
      rating: 5
    }
  ];

  const INSTAGRAM_POSTS = [
    { image: 'assets/images/cat-ethnic.jpg', caption: 'Ivory & antique gold — handcrafted in small batches.' },
    { image: 'assets/images/featured-collection.jpg', caption: 'Sculptural espresso silk at golden hour.' },
    { image: 'assets/images/cat-dresses.jpg', caption: 'Liquid bias-cut satin for timeless evenings.' },
    { image: 'assets/images/brand-story.jpg', caption: 'Inside the H&H atelier: every stitch tells a story.' },
    { image: 'assets/images/cat-party.jpg', caption: 'Grace in motion — The Travertine Edit.' },
    { image: 'assets/images/prod-organza.jpg', caption: 'Gossamer silk organza for celebratory moments.' }
  ];

  global.HHData = {
    CATEGORIES,
    PRODUCTS,
    TESTIMONIALS,
    INSTAGRAM_POSTS,
    formatINR: function (amount) {
      return '₹' + Number(amount).toLocaleString('en-IN');
    },
    getProductById: function (id) {
      return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
    }
  };
})(window);
