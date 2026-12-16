// Shared site configuration. Override SITE_URL when building for a custom domain.
const SITE_URL = (process.env.SITE_URL || 'https://favsherbsplants.vercel.app').replace(/\/+$/, '');

module.exports = {
  siteUrl: SITE_URL,
  name: 'FAVs HERBS/PLANTs',
  description: 'Herbs, flowers, fruit trees and indoor plants, hand-picked in Ghana. Browse the collection, read plant care guides and order on WhatsApp.',
  phoneDisplay: ['0247 394 924', '050 556 6600'],
  phoneIntl: '233531288146',
  whatsappNumber: '053 128 8146',
  email: null,
  areaServed: 'Ghana',
  logo: 'assets/images/logo.jpg',
  favicon: 'assets/images/favicon.png',
  year: '2026',

  categories: {
    herbs: 'Herbs & Wellness',
    flowers: 'Flowers & Tea',
    fruits: 'Fruits & Trees',
    indoor: 'Indoor & Ornamental'
  },
  categoriesOrder: ['herbs', 'flowers', 'fruits', 'indoor'],
  categoryShortLabels: {
    herbs: 'Herbs',
    flowers: 'Flowers',
    fruits: 'Fruits',
    indoor: 'Indoor'
  },

  faqs: [
    {
      question: 'How often should I water my plant?',
      answer: 'Check the top 3 to 5 cm of soil first. Water when it feels dry. Plants that need “regular water” usually like the soil to stay lightly moist. Plants that need “low water” prefer to dry out between drinks.'
    },
    {
      question: 'Why are my leaves turning yellow?',
      answer: 'The most common cause is too much water or poor drainage. Check that the pot has holes, let the top soil dry, and remove yellow leaves. Send us a photo on WhatsApp if it keeps happening.'
    },
    {
      question: 'Can I keep my plant indoors?',
      answer: 'Some plants love indoor life, such as ZZ Plant, Snake Plant, Lucky Bamboo and Pothos. Sun-loving herbs and fruit trees do better on a sunny balcony or in the garden.'
    },
    {
      question: 'Are any of your plants toxic to pets or children?',
      answer: 'Yes. Several plants, such as Oleander, Yellow Oleander, Crown of Thorns, Night-blooming Jasmine, Bellyache Bush, Jetrofa and Croton, have safety notes on their cards. Open a plant care page to see its note, keep toxic plants out of reach of children and pets, and read the safety section above.'
    },
    {
      question: 'How do I order?',
      answer: 'Add plants to your order list on the shop page, then send the list on WhatsApp. You can also message us about one plant or call 0247 394 924 or 050 556 6600. We confirm price, pot size and pickup or delivery.'
    },
    {
      question: 'My plant looks stressed after delivery. What should I do?',
      answer: 'A little drooping after travel is normal. Place it in a calm, shaded spot, check the soil moisture, and water only if it is dry. Avoid fertiliser for the first two weeks. Send us a photo on WhatsApp and we will help.'
    }
  ]
};
