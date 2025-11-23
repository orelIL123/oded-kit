// Business information and modules data
export const businessInfo = {
  app_name: "Keto Chef",
  name: "Keto Chef – תזונה קטוגנית שפויה",
  address: "האודם 52, אבן יהודה",
  phone: "053-399-3398",
  website: "https://ketochef.co.il",
  description: "הבית שלך לאורח חיים קטוגני שפוי – אוכל, ליווי, מוצרים וקורסים.",
  chef: {
    name: "עודד טלמור",
    story: "אובחן עם קרוהן בגיל 24, ריפא עצמו באמצעות תזונה קטוגנית ופיתח 'תזונה קטוגנית שפויה'. עבד עם Wolfgang Puck וניהל מסעדות יוקרה.",
    quotes: [
      "השף שמשנה לאנשים את הבריאות דרך תזונה קטוגנית.",
      "מוביל תחום ה'קיטו שפוי' בישראל."
    ]
  }
};

export const homeSections = [
  {
    id: 'shop',
    title: 'המעדניה הקטוגנית',
    subtitle: 'משלוחים',
    icon: '🛒',
    gradient: ['#6366f1', '#8b5cf6'],
    description: 'משלוחים של מנות קטוגניות מוכנות עד הבית'
  },
  {
    id: 'book',
    title: "ספר 'שומן הוא חבר'",
    subtitle: 'ספר',
    icon: '📚',
    gradient: ['#ec4899', '#f43f5e'],
    description: 'המדריך המלא לתזונה קטוגנית שפויה'
  },
  {
    id: 'courses',
    title: 'קורס בישול מצולם',
    subtitle: 'וידאו',
    icon: '🎥',
    gradient: ['#f59e0b', '#f97316'],
    description: 'לימוד מעשי להכנת מנות קטוגניות'
  },
  {
    id: 'coaching',
    title: 'ליווי אישי פרימיום',
    subtitle: 'אחד על אחד',
    icon: '👤',
    gradient: ['#10b981', '#059669'],
    description: 'מסלול מותאם אישית בשיטת Keto Chef'
  },
  {
    id: 'events',
    title: 'ערב קיטו',
    subtitle: 'אירוע',
    icon: '🍽️',
    gradient: ['#3b82f6', '#2563eb'],
    description: 'ארוחת 7 מנות, יין והרצאה'
  },
  {
    id: 'recipes',
    title: 'מתכונים',
    subtitle: 'מאגר',
    icon: '🍳',
    gradient: ['#8b5cf6', '#7c3aed'],
    description: 'מאגר מתכונים קטוגניים'
  },
  {
    id: 'calculator',
    title: 'מחשבון קטוגני',
    subtitle: 'כלי',
    icon: '🧮',
    gradient: ['#06b6d4', '#0891b2'],
    description: 'מחשב מאקרו/שומן/חלבון'
  },
  {
    id: 'blog',
    title: 'בלוג',
    subtitle: 'תוכן',
    icon: '📝',
    gradient: ['#a855f7', '#9333ea'],
    description: 'תוכן חינוכי על אורח חיים קטוגני'
  }
];

export const shopCategories = [
  {
    id: '1',
    name: 'מנות מוכנות',
    icon: '🍱',
    description: 'מנות קטוגניות מוכנות לאכילה',
    products: [
      { id: 'p1', name: 'עוף ברוטב קרם', price: 89, image: '🍗' },
      { id: 'p2', name: 'סלמון עם ירקות', price: 95, image: '🐟' },
      { id: 'p3', name: 'קציצות בשר בקר', price: 78, image: '🥩' }
    ]
  },
  {
    id: '2',
    name: 'מאפים קטוגניים',
    icon: '🥐',
    description: 'מאפים ללא סוכר ודל פחמימה',
    products: [
      { id: 'p4', name: 'לחם קטוגני', price: 45, image: '🍞' },
      { id: 'p5', name: 'עוגיות שוקולד', price: 38, image: '🍪' },
      { id: 'p6', name: 'מאפין קטוגני', price: 32, image: '🧁' }
    ]
  },
  {
    id: '3',
    name: 'חומרי גלם',
    icon: '🥑',
    description: 'מצרכים קטוגניים איכותיים',
    products: [
      { id: 'p7', name: 'שמן קוקוס', price: 55, image: '🥥' },
      { id: 'p8', name: 'קמח שקדים', price: 65, image: '🌰' },
      { id: 'p9', name: 'סטיביה', price: 42, image: '🌿' }
    ]
  },
  {
    id: '4',
    name: 'ספרים',
    icon: '📚',
    description: 'ספרים ומדריכים',
    products: [
      { id: 'p10', name: 'שומן הוא חבר', price: 120, image: '📖' }
    ]
  },
  {
    id: '5',
    name: 'מארזים',
    icon: '🎁',
    description: 'מארזים מיוחדים',
    products: [
      { id: 'p11', name: 'מארז התחלה', price: 250, image: '📦' },
      { id: 'p12', name: 'מארז שבועי', price: 450, image: '📦' }
    ]
  }
];

export const courses = [
  {
    id: 'c1',
    name: 'קורס בישול מצולם',
    type: 'וידאו',
    description: 'לימוד מעשי להכנת מנות קטוגניות. כולל 20 שיעורים מצולמים עם הוראות מפורטות.',
    price: 499,
    duration: '20 שיעורים',
    icon: '🎥',
    gradient: ['#f59e0b', '#f97316']
  },
  {
    id: 'c2',
    name: 'ליווי אישי פרימיום',
    type: 'אחד על אחד',
    description: 'מסלול מותאם אישית בשיטת Keto Chef. פגישות שבועיות, תפריט מותאם ומעקב צמוד.',
    price: 1200,
    duration: 'חודש',
    icon: '👤',
    gradient: ['#10b981', '#059669']
  }
];

export const events = [
  {
    id: 'e1',
    title: 'ערב קיטו',
    date: '2024-12-15',
    time: '19:00',
    description: 'אירוע קולינרי פעם בשבועיים עם 7 מנות, יין והרצאה של השף עודד טלמור',
    price: 350,
    menu: [
      'מתאבנים קטוגניים',
      'סלט אבוקדו וסלמון',
      'עוף ברוטב קרם',
      'בשר בקר עם ירקות',
      'קינוח קטוגני',
      'יין קטוגני',
      'הרצאה של השף'
    ],
    location: 'האודם 52, אבן יהודה'
  }
];

export const blogPosts = [
  {
    id: 'b1',
    title: 'מה זה קיטו שפוי?',
    excerpt: 'המדריך המלא לתזונה קטוגנית שפויה - איך להתחיל ולשמור על אורח חיים בריא',
    date: '2024-11-20',
    category: 'תזונה',
    image: '📖'
  },
  {
    id: 'b2',
    title: '10 טיפים להצלחה בקיטו',
    excerpt: 'טיפים מעשיים מהשף עודד טלמור להצלחה בדיאטה הקטוגנית',
    date: '2024-11-15',
    category: 'טיפים',
    image: '💡'
  },
  {
    id: 'b3',
    title: 'מתכון: עוף ברוטב קרם',
    excerpt: 'מתכון מפורט להכנת מנה קטוגנית מושלמת',
    date: '2024-11-10',
    category: 'מתכונים',
    image: '🍗'
  }
];

