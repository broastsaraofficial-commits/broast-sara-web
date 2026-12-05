export const menuCategories = [
  { id: "broast", enTitle: "Broast Chicken", arTitle: "بروست الدجاج" },
  { id: "nuggets", enTitle: "Nuggets & Fillets", arTitle: "مسحب وفيليه" },
  { id: "seafood", enTitle: "Seafood", arTitle: "المأكولات البحرية" },
  { id: "burgers", enTitle: "Burgers & Sandwiches", arTitle: "برجر وساندويتشات" },
  { id: "shawarma", enTitle: "Shawarma", arTitle: "شاورما", enNote: "Shawarma is available at Hay Al Bahr, Abyar Al Mashi and Yanbu only.", arNote: "الشاورما متوفرة في فروع حي البحر وأبيار الماشي وينبع فقط." },
  { id: "sides", enTitle: "Sides & Sauces", arTitle: "إضافات وصوصات" },
  { id: "drinks", enTitle: "Beverages", arTitle: "مشروبات" },
  {
    id: "abiar-al-mashi",
    enTitle: "Abyar Al Mashi Exclusive",
    arTitle: "حصريات أبيار الماشي",
    exclusive: true,
    enIntro: "Served only at our Abyar Al Mashi branch, open 24 hours. The full regular menu is also available there around the clock.",
    arIntro: "متوفرة فقط في فرع أبيار الماشي المفتوح على مدار 24 ساعة. القائمة الكاملة متوفرة أيضاً في الفرع طوال اليوم.",
    sections: [
      { id: "abiar-breakfast-plates", enTitle: "Breakfast Plates", arTitle: "صحون الفطور", enNote: "Served daily from 4:30 AM to 12:30 PM", arNote: "تُقدَّم يومياً من 4:30 فجراً حتى 12:30 ظهراً" },
      { id: "abiar-breakfast-sandwiches", enTitle: "Breakfast Sandwiches", arTitle: "ساندويتشات الفطور", enNote: "Served daily from 4:30 AM to 12:30 PM", arNote: "تُقدَّم يومياً من 4:30 فجراً حتى 12:30 ظهراً" },
      { id: "abiar-fresh-juices", enTitle: "Fresh Juices", arTitle: "العصائر الطازجة", enNote: "Available 24 hours", arNote: "متوفرة على مدار 24 ساعة" }
    ]
  }
];

export const menuItems = [
  // --- BROAST CHICKEN ---
  {
    id: "4-piece-original-broast",
    category: "broast",
    price: 19,
    kcal: 1120,
    isSpicy: false,
    img: "4-piece-original-broast-meal.webp",
    en: {
      title: "4 Piece Original Broast Meal",
      description: "Our classic crispy signature broast, perfectly golden. Made with 100% fresh, locally sourced halal chicken. A true Madinah favorite for the whole family!"
    },
    ar: {
      title: "وجبة بروست 4 قطع (أصلي)",
      description: "البروست الكلاسيكي المقرمش باللون الذهبي المثالي. محضر من دجاج محلي طازج وحلال 100٪. وجبة أهل المدينة المفضلة بامتياز!"
    }
  },
  {
    id: "4-piece-spicy-broast",
    category: "broast",
    price: 19,
    kcal: 1150,
    isSpicy: true,
    img: "4-piece-spicy-broast-meal.webp",
    en: {
      title: "4 Piece Spicy Broast Meal",
      description: "For those who love a strong, bold flavor with every bite. Our 100% fresh halal chicken with a secret spicy marinade. Perfectly crispy on the outside, juicy and fiery inside."
    },
    ar: {
      title: "وجبة بروست 4 قطع (حراق)",
      description: "لمحبي النكهة القوية والجريئة مع كل قضمة. دجاجنا الطازج والحلال 100٪ بتتبيلتنا الحارة السرية. مقرمش من الخارج وطري ومليء بالنكهة من الداخل."
    }
  },
  {
    id: "2-piece-original-broast",
    category: "broast",
    price: 10,
    kcal: 650,
    isSpicy: false,
    img: "2-piece-original-broast-meal.webp",
    en: {
      title: "2 Piece Original Broast Meal",
      description: "A quick and satisfying bite of our legendary golden broast. Always fresh, never frozen, and 100% halal. Served piping hot and perfectly crispy."
    },
    ar: {
      title: "وجبة بروست قطعتين (أصلي)",
      description: "وجبة سريعة ومشبعة من البروست الذهبي الأسطوري. طازج دائماً، غير مجمد أبداً، وحلال 100٪. يُقدم ساخناً ومقرمشاً لتجربة لا تُنسى."
    }
  },
  {
    id: "2-piece-spicy-broast",
    category: "broast",
    price: 10,
    kcal: 670,
    isSpicy: true,
    img: "2-piece-spicy-broast-meal.webp",
    en: {
      title: "2 Piece Spicy Broast Meal",
      description: "The perfect spicy kick in a convenient 2-piece size. Prepared daily with our signature hot seasoning. Crispy, fresh, and guaranteed to satisfy your cravings."
    },
    ar: {
      title: "وجبة بروست قطعتين (حراق)",
      description: "النكهة الحارة المثالية في وجبة خفيفة من قطعتين. يُحضر يومياً ببهاراتنا الحارة المميزة. مقرمش وطازج ومضمون لإرضاء ذوقك."
    }
  },

  // --- NUGGETS & FILLETS ---
  {
    id: "8-piece-original-nuggets",
    category: "nuggets",
    price: 16,
    kcal: 410,
    isSpicy: false,
    img: "8-piece-original-chicken-nuggets.webp",
    en: {
      title: "8 Piece Original Chicken Nuggets",
      description: "Bite-sized perfection made from pure, fresh halal chicken. Golden and crispy outside, tender and juicy inside. The ultimate sharing meal for friends and family."
    },
    ar: {
      title: "مسحب دجاج 8 قطعة (عادي)",
      description: "قطع ذهبية مثالية محضرة من دجاج حلال وطازج. مقرمشة من الخارج وطرية وغنية من الداخل. وجبة المشاركة الأروع للأصدقاء والعائلة."
    }
  },
  {
    id: "8-piece-spicy-nuggets",
    category: "nuggets",
    price: 16,
    kcal: 430,
    isSpicy: true,
    img: "8-piece-spicy-chicken-nuggets.webp",
    en: {
      title: "8 Piece Spicy Chicken Nuggets",
      description: "Our famous nuggets turned up a notch with fiery spices. 100% fresh daily chicken, deep-fried to golden perfection. A must-try for spice lovers in Madinah!"
    },
    ar: {
      title: "مسحب دجاج 8 قطعة (حراق)",
      description: "مسحب دجاجنا الشهير بنكهة حارة ومميزة. دجاج طازج 100٪ مقلي ليصبح ذهبياً ومقرمشاً. الخيار الأول لعشاق النكهة الحارة في المدينة!"
    }
  },
  {
    id: "8-piece-original-nuggets-cheese",
    category: "nuggets",
    price: 17,
    kcal: 560,
    isSpicy: false,
    img: "8-piece-original-chicken-nuggets-with-cheese.webp",
    en: {
      title: "8 Piece Original Chicken Nuggets with Cheese",
      description: "Premium fresh chicken nuggets stuffed with rich, melted cheese. A delightful burst of flavor in every crispy bite. A kid-friendly and universally loved classic."
    },
    ar: {
      title: "مسحب دجاج بالجبنة 8 قطعة (عادي)",
      description: "قطع مسحب الدجاج الفاخرة المحشوة بالجبن الذائب. انفجار مذهل للنكهات مع كل قضمة مقرمشة. وجبة محببة للجميع وللأطفال بشكل خاص."
    }
  },
  {
    id: "8-piece-spicy-nuggets-cheese",
    category: "nuggets",
    price: 17,
    kcal: 580,
    isSpicy: true,
    img: "8-piece-spicy-chicken-nuggets-with-cheese.webp",
    en: {
      title: "8 Piece Spicy Chicken Nuggets with Cheese",
      description: "The perfect balance of creamy melted cheese and spicy heat. Golden, crispy, and made with 100% halal fresh chicken. An unforgettable taste experience you will crave."
    },
    ar: {
      title: "مسحب دجاج بالجبنة 8 قطعة (حراق)",
      description: "التوازن المثالي بين الجبن الذائب والحرارة اللذيذة. ذهبي ومقرمش ومحضر من دجاج طازج وحلال 100٪. تجربة تذوق لا تُنسى ستجعلك تطلب المزيد."
    }
  },
  {
    id: "5-piece-original-fillet",
    category: "nuggets",
    price: 19,
    kcal: 720,
    isSpicy: false,
    img: "5-piece-original-chicken-fillet.webp",
    en: {
      title: "5 Piece Original Chicken Fillet",
      description: "Thick, juicy cuts of fresh halal chicken breast. Coated in our signature seasoned breading for maximum crunch. A premium dining experience for chicken lovers."
    },
    ar: {
      title: "فيليه دجاج 5 قطع (عادي)",
      description: "قطع سميكة وطرية من صدر الدجاج الطازج والحلال. مغطاة بخلطتنا السرية للحصول على أقصى درجات القرمشة. تجربة فاخرة لعشاق الدجاج الحقيقي."
    }
  },
  {
    id: "5-piece-spicy-fillet",
    category: "nuggets",
    price: 19,
    kcal: 740,
    isSpicy: true,
    img: "5-piece-spicy-chicken-fillet.webp",
    en: {
      title: "5 Piece Spicy Chicken Fillet",
      description: "Premium chicken breast fillets with a bold, spicy kick. Crunchy, tender, and intensely flavorful. Freshly prepared to bring the heat!"
    },
    ar: {
      title: "فيليه دجاج 5 قطع (حراق)",
      description: "شرائح صدور الدجاج الفاخرة بنكهة حارة وجريئة. مقرمشة وطرية ومليئة بالنكهات القوية. مُحضرة طازجة خصيصاً لتشعل حواسك!"
    }
  },

  // --- SEAFOOD ---
  {
    id: "15-piece-original-shrimp",
    category: "seafood",
    price: 25,
    kcal: 480,
    isSpicy: false,
    img: "15-piece-original-golden-shrimp.webp",
    en: {
      title: "15 Piece Original Golden Shrimp",
      description: "Premium shrimp coated in our light, crispy golden batter. Perfectly fried to lock in the succulent seafood flavors, offering a highly satisfying treat for any time of day."
    },
    ar: {
      title: "جمبري ذهبي 15 قطعة (أصلي)",
      description: "جمبري فاخر مغطى بطبقة ذهبية خفيفة ومقرمشة. مقلي بعناية للحفاظ على النكهات البحرية الغنية، ليوفر وجبة رائعة ومشبعة في أي وقت من اليوم."
    }
  },
  {
    id: "15-piece-spicy-shrimp",
    category: "seafood",
    price: 25,
    kcal: 500,
    isSpicy: true,
    img: "15-piece-spicy-golden-shrimp.webp",
    en: {
      title: "15 Piece Spicy Golden Shrimp",
      description: "Spicy golden shrimp with a bold and savory flavor. Prepared with our signature hot seasoning to be perfectly crispy on the outside and juicy on the inside."
    },
    ar: {
      title: "جمبري ذهبي 15 قطعة (حراق)",
      description: "جمبري ذهبي حراق بنكهة جريئة ولذيذة. مُحضر بتتبيلتنا الحارة المميزة ليكون مقرمشاً من الخارج وطرياً ومليئاً بالنكهة من الداخل."
    }
  },
  {
    id: "8-piece-original-fish",
    category: "seafood",
    price: 20,
    kcal: 520,
    isSpicy: false,
    img: "8-piece-original-fish-fillet.webp",
    en: {
      title: "8 Piece Original Fish Fillet",
      description: "Golden crispy fish fillets that are fresh, light, and flaky. Seasoned to absolute perfection and served hot for a fulfilling seafood feast in Madinah."
    },
    ar: {
      title: "سمك فيليه 8 قطع (أصلي)",
      description: "فيليه سمك ذهبي ومقرمش يتميز بخفته وطعمه الطازج. متبل بعناية فائقة ويُقدم ساخناً لوجبة بحرية مشبعة في المدينة المنورة"
    }
  },
  {
    id: "8-piece-spicy-fish",
    category: "seafood",
    price: 20,
    kcal: 540,
    isSpicy: true,
    img: "8-piece-spicy-fish-fillet.webp",
    en: {
      title: "8 Piece Spicy Fish Fillet",
      description: "Zesty spicy fish fillets with a crunchy golden coating. 100% fresh fish prepared daily with an intense flavor that seafood lovers will crave."
    },
    ar: {
      title: "سمك فيليه 8 قطع (حراق)",
      description: "فيليه سمك حراق ومنعش بطبقة مقرمشة وذهبية. سمك طازج 100٪ يُحضر يومياً بنكهة قوية سيعشقها محبو المأكولات البحرية."
    }
  },

  // --- BURGERS & SANDWICHES ---
  {
    id: "nuggets-sandwich",
    category: "burgers",
    price: 6,
    kcal: 460,
    isSpicy: false,
    img: "Nuggets Sandwich.webp",
    en: {
      title: "Nuggets Sandwich",
      description: "Crispy, 100% fresh chicken nuggets packed into a soft bun. Topped with fresh lettuce and our signature sauces. A quick, satisfying, and affordable classic."
    },
    ar: {
      title: "ساندويتش مسحب (عادي)",
      description: "قطع مسحب الدجاج المقرمشة والطازجة داخل خبز طري. مغطاة بالخس الطازج وصلصاتنا المميزة. خيار كلاسيكي سريع ومشبع وبسعر رائع."
    }
  },
  {
    id: "chicken-tortilla",
    category: "burgers",
    price: 12,
    kcal: 580,
    isSpicy: false,
    img: "Chicken Tortilla Sandwich.webp",
    en: {
      title: "Chicken Tortilla Sandwich",
      description: "Tender, fresh halal chicken wrapped in a soft, warm tortilla. Comes with our legendary garlic sauce and fresh veggies. A flavorful wrap that is incredibly easy to eat on the move."
    },
    ar: {
      title: "ساندويتش تورتيلا",
      description: "دجاج طازج وحلال ملفوف في خبز تورتيلا دافئ وطري. يُقدم مع صلصة الثوم الأسطورية والخضروات الطازجة. لفافة مليئة بالنكهات وسهلة التناول في أي وقت."
    }
  },
  {
    id: "golden-shrimp-sandwich",
    category: "burgers",
    price: 7,
    kcal: 420,
    isSpicy: false,
    img: "Golden Shrimp Sandwich.webp",
    en: {
      title: "Golden Shrimp Sandwich",
      description: "Crispy golden fried shrimp generously loaded into a fresh sandwich. Complemented by a tangy, flavorful sauce. A premium seafood sandwich experience."
    },
    ar: {
      title: "ساندويتش جمبري",
      description: "جمبري ذهبي مقرمش محشو بسخاء في ساندويتش طازج. يُقدم مع صلصة غنية ونكهة لا تُقاوم. تجربة ساندويتش بحرية فاخرة ومميزة."
    }
  },
  {
    id: "fish-fillet-sandwich",
    category: "burgers",
    price: 7,
    kcal: 440,
    isSpicy: false,
    img: "Fish Fillet Sandwich.webp",
    en: {
      title: "Fish Fillet Sandwich",
      description: "A perfectly fried flaky fish fillet in a soft, toasted bun. Topped with creamy sauce for a smooth, rich flavor profile. A light yet deeply satisfying meal choice."
    },
    ar: {
      title: "ساندويتش سمك فيليه",
      description: "فيليه سمك مقلي ومثالي داخل خبز طري ومحمص. مغطى بصلصة كريمية لنكهة سلسة وغنية. خيار وجبة خفيفة ولكنها مشبعة للغاية."
    }
  },
  {
    id: "original-chicken-burger",
    category: "burgers",
    price: 7,
    kcal: 450,
    isSpicy: false,
    img: "Original Chicken Burger.webp",
    en: {
      title: "Original Chicken Burger",
      description: "A juicy, 100% fresh halal chicken patty cooked to perfection. Served in a soft bun with crisp lettuce and classic toppings. The standard for a great chicken burger in Madinah."
    },
    ar: {
      title: "برجر دجاج",
      description: "شريحة دجاج طازجة وحلال 100٪ مطهوة بامتياز. تُقدم في خبز طري مع خس مقرمش وإضافات كلاسيكية. المعيار الحقيقي لبرجر الدجاج الرائع في المدينة."
    }
  },
  {
    id: "chicken-burger-cheese",
    category: "burgers",
    price: 8,
    kcal: 520,
    isSpicy: false,
    img: "Chicken Burger with Cheese.webp",
    en: {
      title: "Chicken Burger with Cheese",
      description: "Our classic fresh chicken burger elevated with a slice of melted cheese. A rich and creamy addition that enhances every single bite. A guaranteed crowd-pleaser!"
    },
    ar: {
      title: "برجر دجاج بالجبن",
      description: "برجر الدجاج الكلاسيكي الطازج مع شريحة من الجبن الذائب. إضافة غنية وكريمية تعزز النكهة في كل قضمة. وجبة مضمونة لإسعاد جميع الأذواق!"
    }
  },
  {
    id: "double-chicken-burger-cheese",
    category: "burgers",
    price: 12,
    kcal: 780,
    isSpicy: false,
    img: "Double Chicken Burger with Cheese.webp",
    en: {
      title: "Double Chicken Burger with Cheese",
      description: "For the serious appetite: two juicy fresh halal chicken patties topped with rich melted cheese. Stacked high with double the flavor and creamy, savory satisfaction. A truly massive burger experience perfected with a cheesy touch."
    },
    ar: {
      title: "دبل برجر دجاج بالجبن",
      description: "للشهية الكبيرة: شريحتان من الدجاج الطازج والحلال مع طبقة غنية من الجبن الذائب. طبقات مليئة بالمذاق المضاعف والرضا التام مع لمسة كريمية لا تُقاوم. تجربة برجر ضخمة ولذيذة ومثالية لكل عشاق الجبن"
    }
  },
  {
    id: "classic-beef-burger",
    category: "burgers",
    price: 7,
    kcal: 540,
    isSpicy: false,
    img: "Beef Burger.webp",
    en: {
      title: "Classic Beef Burger",
      description: "A rich, savory beef patty grilled to bring out its natural juices. Served on a fresh bun with premium toppings and sauce. A hearty and traditional favorite."
    },
    ar: {
      title: "برجر لحم",
      description: "شريحة لحم غنية ولذيذة مشوية لتبرز عصارتها الطبيعية. تُقدم في خبز طازج مع إضافات وصلصة فاخرة. الخيار المفضل والتقليدي لعشاق اللحوم."
    }
  },
  {
    id: "classic-beef-burger-with-cheese",
    category: "burgers", 
    price: 8, 
    kcal: 480,                
    isSpicy: false,
    img: "Beef Burger with Cheese.webp",
    en: {
      title: "Classic Beef Burger with Cheese",
      description: "A juicy grilled beef patty topped with melted cheese, fresh lettuce, tomatoes, and classic burger sauce in a soft bun."
    },
    ar: {
      title: "كلاسيك برجر لحم بالجبنة",
      description: "شريحة لحم بقري مشوية وعصارية مغطاة بالجبنة الذائبة، الخس الطازج، الطماطم، وصلصة البرجر الكلاسيكية في خبز طري."
    }
  },
  {
    id: "double-beef-burger-cheese",
    category: "burgers",
    price: 12,
    kcal: 860,
    isSpicy: false,
    img: "Double Beef Burger with Cheese.webp",
    en: {
      title: "Double Beef Burger with Cheese",
      description: "Two savory grilled beef patties topped with rich melted cheese. Twice the flavor and double the satisfaction for true meat lovers. A massive, cheesy burger experience designed to conquer your deepest hunger."
    },
    ar: {
      title: "دبل برجر لحم بالجبن",
      description: "شريحتان من اللحم المشوي اللذيذ مع طبقة غنية من الجبن الذائب. ضعف النكهة والمذاق المذهل لعشاق اللحوم الحقيقيين. برجر ضخم ومثالي للقضاء على أشد درجات الجوع"
    }
  },
  {
    id: "zinger-chicken-burger",
    category: "burgers",
    price: 9,
    kcal: 590,
    isSpicy: true,
    img: "Zinger Burger.webp",
    en: {
      title: "Zinger Burger",
      description: "Signature spicy Zinger chicken breast, fried to crispy perfection. Served with fresh lettuce and sauce in a soft, fresh bun."
    },
    ar: {
      title: "برجر زنجر",
      description: "صدر دجاج زنجر حراق مقرمش ومحضر بإتقان. يُقدم مع الخس الطازج والصلصة المميزة داخل خبز طري"
    }
  },
  {
    id: "zinger-chicken-burger-cheese",
    category: "burgers",
    price: 10,
    kcal: 660,
    isSpicy: true,
    img: "Zinger Burger with Cheese.webp",
    en: {
      title: "Zinger Burger with Cheese",
      description: "Our classic Zinger chicken burger topped with rich, melted cheese. A perfect blend of bold spice and creamy, savory satisfaction."
    },
    ar: {
      title: "برجر زنجر بالجبن",
      description: "برجر زنجر الدجاج الكلاسيكي مغطى بطبقة من الجبن الذائب. مزيج مثالي من النكهة الحارة والقوام الكريمي الغني."
    }
  },
  {
    id: "double-zinger-cheese",
    category: "burgers",
    price: 16,
    kcal: 980,
    isSpicy: true,
    img: "Double Zinger Burger with Cheese.webp",
    en: {
      title: "Double Zinger Burger with Cheese",
      description: "Double the spicy Zinger heat with two crispy, fresh chicken patties and melted cheese. Massive flavor for the ultimate chicken lover."
    },
    ar: {
      title: "دبل برجر زنجر بالجبن",
      description: "ضعف النكهة الحارة مع قطعتين زنجر مقرمشتين وجبن ذائب. تجربة زنجر ضخمة ومثالية لعشاق الدجاج الحقيقي."
    }
  },

  // --- SHAWARMA ---
  {
    id: "grated-shawarma-plate",
    category: "shawarma",
    price: 17,
    kcal: 620,
    isSpicy: false,
    img: "Grated Shawarma Plate.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 17, kcal: 620 },
      { en: "Medium", ar: "وسط", price: 25, kcal: 920 },
      { en: "Large", ar: "كبير", price: 33, kcal: 1220 },
    ],
    en: {
      title: "Grated Shawarma Plate",
      description: "Tender shredded shawarma chicken served with crispy golden fries, fresh cabbage, and our signature sauces. Small for a quick meal, large for sharing."
    },
    ar: {
      title: "صحن مبشور",
      description: "شاورما دجاج طرية ومبشورة تُقدَّم مع بطاطس ذهبية مقرمشة وملفوف طازج وصلصاتنا المميزة. الصغير لوجبة سريعة، والكبير للمشاركة."
    }
  },
  {
    id: "shawarma-samoli",
    category: "shawarma",
    price: 5,
    kcal: 380,
    isSpicy: false,
    img: "samoli shawarma-Photoroom.webp",
    en: {
      title: "Shawarma Samoli",
      description: "Our legendary slow-roasted shawarma wrapped in traditional Samoli bread. Juicy, perfectly spiced, and bursting with authentic flavor. The ultimate local Madinah street food experience."
    },
    ar: {
      title: "شاورما صامولي",
      description: "شاورما أسطورية مشوية ببطء ومحشوة في خبز الصامولي التقليدي. طرية ومتبلة بامتياز ومليئة بالنكهة الأصيلة. أروع تجربة لأكل الشوارع المحلي في المدينة المنورة."
    }
  },
  {
    id: "shami-shawarma",
    category: "shawarma",
    price: 5,
    kcal: 410,
    isSpicy: false,
    img: "Shami Shawarma 2-Photoroom.webp",
    en: {
      title: "Shami Shawarma",
      description: "Authentic Shami-style shawarma wrapped in flatbread. Loaded with our signature garlic sauce and tender chicken. A classic recipe executed with absolute mastery."
    },
    ar: {
      title: "شاورما شامي",
      description: "شاورما على الطريقة الشامية الأصيلة ملفوفة في الخبز المفرود. مليئة بصلصة الثوم المميزة والدجاج الطري. وصفة كلاسيكية تُحضر بإتقان مطلق."
    }
  },
  {
    id: "shawarma-fatir",
    category: "shawarma",
    price: 6,
    kcal: 520,
    isSpicy: false,
    img: "fatir shawarma-Photoroom.webp",
    en: {
      title: "Shawarma Fatir",
      description: "Our juicy legendary shawarma meat wrapped in rich, flaky Fatir bread. A beautiful contrast of textures: crispy bread and tender filling. A heavy, deeply satisfying twist on a classic."
    },
    ar: {
      title: "شاورما فطير",
      description: "لحم الشاورما الأسطوري الطري ملفوف في خبز الفطير الغني والمقرمش. تباين رائع في القوام: خبز مقرمش وحشوة طرية. لمسة غنية ومشبعة جداً على الوجبة الكلاسيكية."
    }
  },
  {
    id: "saroukh-shawarma",
    category: "shawarma",
    price: 9,
    kcal: 680,
    isSpicy: false,
    img: "Saroukh Shawarma 2-Photoroom.webp",
    en: {
      title: "Saroukh Shawarma",
      description: "The legendary giant! An extra-large, flavor-packed shawarma wrap. Loaded heavily with fresh chicken, fries, and our garlic sauce. A massive meal for an unbeatable price."
    },
    ar: {
      title: "شاورما صاروخ",
      description: "العملاق الأسطوري! ساندويتش شاورما كبير الحجم ومليء بالنكهات. محشو بسخاء بالدجاج الطازج والبطاطس وصلصة الثوم. وجبة ضخمة بسعر لا يُقهر."
    }
  },
  {
    id: "arabic-shawarma-plate",
    category: "shawarma",
    price: 17,
    kcal: 750,
    isSpicy: false,
    img: "Arabic Shawarma Plate.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 17, kcal: 750 },
      { en: "Medium", ar: "وسط", price: 25, kcal: 1050 },
      { en: "Large", ar: "كبير", price: 33, kcal: 1350 },
    ],
    en: {
      title: "Arabic Shawarma Plate",
      description: "Our Arabic shawarma roll, sliced into neat bites and served with crispy fries, pickles, and our garlic dipping sauce. Small for one, large for the family."
    },
    ar: {
      title: "شاورما عربي",
      description: "لفافة الشاورما العربية مقطّعة إلى قطع مرتبة، تُقدَّم مع بطاطس مقرمشة ومخلل وصلصة الثوم للتغميس. الصغير لشخص، والكبير للعائلة."
    }
  },

  // --- SIDES & SAUCES ---
  {
    id: "9-piece-normal-cheese-sticks",
    category: "sides",
    price: 17,
    kcal: 490,
    isSpicy: false,
    img: "9-piece-normal-cheese-sticks.webp",
    en: {
      title: "9 Piece Normal Cheese Sticks",
      description: "Golden, crispy sticks filled with rich, melted cheese. A satisfying, gooey treat that’s perfect for sharing with family and friends."
    },
    ar: {
      title: "أصابع الجبن (عادي) 9 قطع",
      description: "أصابع جبن ذهبية ومقرمشة محشوة بالجبن الغني والذائب. وجبة خفيفة ومثالية للمشاركة مع العائلة والأصدقاء."
    }
  },
  {
    id: "9-piece-spicy-cheese-sticks",
    category: "sides",
    price: 17,
    kcal: 510,
    isSpicy: true,
    img: "9-piece-spicy-cheese-sticks.webp",
    en: {
      title: "9 Piece Spicy Cheese Sticks",
      description: "Crispy golden cheese sticks with a bold, spicy kick. The perfect combination of gooey melted cheese and fiery flavor in every bite."
    },
    ar: {
      title: "أصابع الجبن (حرّاق) 9 قطع",
      description: "أصابع الجبن الذهبية والمقرمشة مع لمسة حارة وجريئة. التوازن المثالي بين الجبن الذائب والنكهة الحارة في كل قضمة."
    }
  },
  {
    id: "small-french-fries",
    category: "sides", 
    price: 3, 
    kcal: 240,                
    isSpicy: false,
    img: "small-french-fries.webp",
    en: {
      title: "Small French Fries",
      description: "Crispy, golden french fries lightly salted. Perfect as a side or a quick snack."
    },
    ar: {
      title: "بطاطس مقلية (صغير)",
      description: "أصابع بطاطس مقلية ومقرمشة بلون ذهبي ومملحة خفيفاً. مثالية كطبق جانبي أو وجبة خفيفة سريعة."
    }
  },
  {
    id: "regular-french-fries",
    category: "sides",
    price: 5,
    kcal: 320,
    isSpicy: false,
    img: "regular-french-fries.webp",
    en: {
      title: "Regular French Fries",
      description: "Crispy, golden, and perfectly salted french fries. The essential sidekick to our broast and shawarma. Cooked fresh to order for maximum crunch."
    },
    ar: {
      title: "بطاطس (حجم عادي)",
      description: "بطاطس مقلية مقرمشة وذهبية ومملحة بامتياز. الرفيق الأساسي لوجبات البروست والشاورما. تُقلى طازجة عند الطلب لضمان أقصى درجات القرمشة."
    }
  },
  {
    id: "large-french-fries",
    category: "sides",
    price: 10,
    kcal: 550,
    isSpicy: false,
    img: "large-french-fries.webp",
    en: {
      title: "Large French Fries",
      description: "A massive portion of our golden, crispy fries. Perfect for sharing or for those who simply can't get enough. Hot, salty, and utterly irresistible."
    },
    ar: {
      title: "بطاطس (حجم كبير)",
      description: "حصة ضخمة من بطاطسنا الذهبية والمقرمشة. مثالية للمشاركة أو لمن لا يكتفي بالحجم العادي. ساخنة ولذيذة ولا يمكن مقاومتها أبداً."
    }
  },
  {
    id: "legendary-garlic-sauce",
    category: "sides",
    price: 1,
    kcal: 95,
    isSpicy: false,
    img: "legendary-garlic-sauce.webp",
    en: {
      title: "Legendary Garlic Sauce",
      description: "Our famous, creamy garlic Thoum sauce. The unforgettable taste that makes every bite of chicken magical. A true Broast Sara signature recipe"
    },
    ar: {
      title: "صلصة الثوم الأسطورية",
      description: "صلصة الثوم (الثومية) الكريمية الشهيرة الخاصة بنا. الطعم الذي لا يُنسى والذي يجعل كل قضمة دجاج ساحرة. وصفة بروست سارة المميزة والأسطورية حقاً"
    }
  },
  {
    id: "spicy-sauce",
    category: "sides",
    price: 1,
    kcal: 220,
    isSpicy: true,
    img: "Spicy Sauce2-Photoroom.webp",
    en: {
      title: "Spicy Sauce",
      description: "A rich and creamy spicy sauce with a bold kick that elevates every bite. Crafted to perfectly pair with our crispy broast, chicken nuggets, and golden fries. A must-try for spice lovers in Madinah."
    },
    ar: {
      title: "صوص حراق",
      description: "صلصة حارة بقوام كريمي غني ونكهة جريئة تضيف لمسة مثالية لكل قضمة. محضرة بعناية لتكمل قرمشة البروست والمسحب والبطاطس الذهبية. الخيار الأمثل لعشاق النكهة الحارة في المدينة المنورة."
    }
  },
  {
    id: "cheddar-cheese-sauce",
    category: "sides",
    price: 2, 
    kcal: 90,                 
    isSpicy: false,
    img: "cheddar-cheese-sauce.webp",
    en: {
      title: "Cheddar Cheese Sauce",
      description: "Rich and creamy cheddar cheese sauce, perfect for dipping or pouring over your favorite meals."
    },
    ar: {
      title: "صلصة جبنة الشيدر",
      description: "صلصة جبنة شيدر غنية وكريمية، مثالية للتغميس أو صبها فوق وجباتك المفضلة."
    }
  },
  {
    id: "cocktail-sauce",
    category: "sides",
    price: 1,
    kcal: 75,
    isSpicy: false,
    img: "cocktail-sauce.webp",
    en: {
      title: "Cocktail Sauce",
      description: "Our sweet and tangy cocktail sauce, the perfect pairing for shrimp and fish dishes."
    },
    ar: {
      title: "صوص كوكتيل",
      description: "صلصة الكوكتيل الحلوة والمنعشة، المزيج المثالي لأطباق الجمبري والسمك."
    }
  },
  {
    id: "tomato-ketchup",
    category: "sides",
    price: 1,
    kcal: 20,
    isSpicy: false,
    img: "tomato-ketchup.webp",
    en: {
      title: "Tomato Ketchup",
      description: "Classic sweet tomato ketchup, a must-have for dipping your golden fries."
    },
    ar: {
      title: "كاتشب",
      description: "كاتشب الطماطم الكلاسيكي الحلو، ضروري لتغميس البطاطس الذهبية."
    }
  },

  // --- DRINKS ---
  {
    id: "mirinda-citrus-small",
    category: "drinks",
    price: 2.5,
    kcal: 140,
    isSpicy: false,
    img: "mirinda-citrus-small.webp",
    en: {
      title: "Mirinda Citrus (Small)",
      description: "A refreshing burst of zesty citrus flavor with a vibrant kick. The perfect chilled companion to balance the heat of your spicy broast meal."
    },
    ar: {
      title: "ميرندا حمضيات (صغير)",
      description: "انفجار منعش من نكهة الحمضيات بلمسة حيوية. الرفيق البارد المثالي ليوازن حرارة وجبة البروست الحراق الخاصة بك"
    }
  },
  {
    id: "7up-small",
    category: "drinks",
    price: 2.5,
    kcal: 130,
    isSpicy: false,
    img: "7up-small.webp",
    en: {
      title: "7UP (Small)",
      description: "Crisp, clear, and bubbly lemon-lime refreshment. Light and perfectly chilled to cleanse your palate between every delicious bite of chicken."
    },
    ar: {
      title: "سيفن أب (صغير)",
      description: "انتعاش الليمون واللايم الصافي والفوار. خفيف وبارد تماماً ليطهر حواسك بين كل قضمة لذيذة من الدجاج."
    }
  },
  {
    id: "pepsi-small",
    category: "drinks",
    price: 2.5,
    kcal: 140,
    isSpicy: false,
    img: "pepsi-small.webp",
    en: {
      title: "Pepsi (Small)",
      description: "The classic bold cola taste served ice-cold for maximum satisfaction. A timeless refreshing choice that pairs brilliantly with our legendary shawarma."
    },
    ar: {
      title: "بيبسي (صغير)",
      description: "طعم الكولا الأصلي والقوي يُقدم مثلجاً لتحقيق أقصى درجات الرضا. خيار منعش كلاسيكي يتناسب بامتياز مع شاورما سارة الأسطورية"
    }
  },
  {
    id: "mountain-dew-small",
    category: "drinks",
    price: 2.5,
    kcal: 160,
    isSpicy: false,
    img: "mountain-dew-small.webp",
    en: {
      title: "Mountain Dew (Small)",
      description: "An intense citrus charge designed to fuel your energy. A refreshing kick that adds a bold layer of flavor to our golden chicken nuggets."
    },
    ar: {
      title: "ماونتن ديو (صغير)",
      description: "دفعة قوية من الحمضيات مصممة لتشحن طاقتك. انتعاش رائع يضيف طبقة من النكهة الجريئة لقطع مسحب الدجاج الذهبية."
    }
  },
  {
    id: "pepsi-family-size",
    category: "drinks",
    price: 9,
    kcal: 560,
    isSpicy: false,
    img: "pepsi-family-size.webp",
    en: {
      title: "Pepsi (Family Size)",
      description: "Our classic bold cola in a generous large size made for sharing. The essential choice for family gatherings and group broast feasts in Madinah."
    },
    ar: {
      title: "بيبسي (حجم عائلي)",
      description: "طعم بيبسي القوي بحجم كبير وسخي مخصص للمشاركة. الخيار الأساسي للتجمعات العائلية وولائم البروست الجماعية في المدينة المنورة"
    }
  },
  {
    id: "mirinda-citrus-regular",
    category: "drinks",
    price: 5,
    kcal: 210,
    isSpicy: false,
    img: "mirinda-citrus-regular.webp",
    en: {
      title: "Mirinda Citrus (Regular)",
      description: "A larger refreshing serving of your favorite zesty citrus flavor. Chilled to perfection to keep you cool while enjoying our spicy signature dishes."
    },
    ar: {
      title: "ميرندا حمضيات (وسط)",
      description: "حصة منعشة أكبر من نكهة الحمضيات المفضلة لديك. باردة بامتياز لتبقيك منتعشاً أثناء الاستمتاع بأطباقنا الحارة المميزة."
    }
  },
  {
    id: "small-water",
    category: "drinks",
    price: 0.5,
    kcal: 0,
    isSpicy: false,
    img: "small-water.webp",
    en: {
      title: "Small Water",
      description: "Refreshing, chilled drinking water. The perfect, simple choice to keep you hydrated and comfortable while enjoying your delicious meal."
    },
    ar: {
      title: "ماء (صغير)",
      description: "مياه شرب منعشة ومبردة. الخيار البسيط والمثالي للحفاظ على انتعاشك وراحتك أثناء الاستمتاع بوجبتك اللذيذة."
    }
  },
  {
    id: "large-water",
    category: "drinks",
    price: 1,
    kcal: 0,
    isSpicy: false,
    img: "large-water.webp",
    en: {
      title: "Large Water",
      description: "A generous bottle of refreshing water. Essential for sharing or for those who need a bit more hydration to complement their Broast Sara feast."
    },
    ar: {
      title: "ماء (كبير)",
      description: "زجاجة مياه كبيرة ومنعشة. خيار أساسي للمشاركة أو لمن يحتاج إلى القليل من الانتعاش الإضافي لتكمل وليمة بروست سارة الخاصة بك"
    }
  },

  // --- ABIAR AL MASHI EXCLUSIVE (breakfast + fresh juices, this branch only) ---
  {
    id: "abiar-cocktail",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 230,
    isSpicy: false,
    img: "Cocktail.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 230 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 300 },
      { en: "Large", ar: "كبير", price: 10, kcal: 380 },
    ],
    en: {
      title: "Cocktail",
      description: "A rich and refreshing blend of fresh seasonal fruits, layered to perfection. Perfectly sweet, packed with natural flavors, and smooth with every sip. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "كوكتيل",
      description: "مزيج منعش وغني من الفواكه الموسمية الطازجة والمدرجة ببراعة. متوازنة الحلاوة ومليئة بالنكهات الطبيعية والانتعاش مع كل رشفة. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-aseer-g",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 290,
    isSpicy: false,
    img: "Aseer G.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 290 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 380 },
      { en: "Large", ar: "كبير", price: 10, kcal: 480 },
    ],
    en: {
      title: "Aseer G",
      description: "Our signature fresh fruit cocktail layered with a rich, tropical blend and topped with smooth cream. Indulgently sweet, vibrant, and bursting with refreshing flavor. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "عصير جي",
      description: "كوكتيل الفواكه الطازجة الشهير بطبقاته الغنية والرائعة والمغطى بالكريمة الناعمة. غني بالحلاوة والنعومة ومليء بالنكهات المنعشة. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-mango-juice",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 210,
    isSpicy: false,
    img: "Mango.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 210 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 280 },
      { en: "Large", ar: "كبير", price: 10, kcal: 350 },
    ],
    en: {
      title: "Mango Juice",
      description: "Pure, velvety fresh mango juice made from ripe, sun-sweetened mangoes. Smooth, rich, and bursting with vibrant tropical flavor. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "عصير مانجو",
      description: "عصير مانجو طازج ومخملي مصنوع من ثمار المانجو الناضجة والمحلاة بشمس الطبيعة. غني بالقوام الناعم ومليء بالنكهات الاستوائية المنعشة. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-avocado-juice",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 300,
    isSpicy: false,
    img: "Avocado.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 300 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 400 },
      { en: "Large", ar: "كبير", price: 10, kcal: 500 },
    ],
    en: {
      title: "Avocado Juice",
      description: "Rich, creamy, and wholesome fresh avocado juice blended to pure perfection. Luxuriously smooth, nourishing, and packed with authentic flavor. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "عصير أفوكادو",
      description: "عصير أفوكادو طازج، غني ومغذٍ ومخفوق بدقة فائقة. يتميز بقوام مخملي فاخر ونكهة غنية أصلية. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-mojito",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 140,
    isSpicy: false,
    img: "Mojito.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 140 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 180 },
      { en: "Large", ar: "كبير", price: 10, kcal: 230 },
    ],
    en: {
      title: "Mojito",
      description: "A crisp, zesty fusion of fresh mint, vibrant lime, and sparkling soda served over ice. Cool, effervescent, and deeply invigorating. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "موهيتو",
      description: "مزيج منعش وفوار من النعناع الطازج والليمون الزاهي الصافي يُقدم مع الثلج. بارد، حيوي ومليء بالانتعاش الفائق. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-orange-juice",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 140,
    isSpicy: false,
    img: "Orange.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 140 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 180 },
      { en: "Large", ar: "كبير", price: 10, kcal: 230 },
    ],
    en: {
      title: "Orange Juice",
      description: "Freshly squeezed, 100% pure orange juice packed with natural citrus brightness and Vitamin C. Bright, tangy-sweet, and endlessly refreshing. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "عصير برتقال",
      description: "عصير برتقال طازج ومعصور بنسبة 100٪، مليء بالحيوية والانتعاش الطبيعي وفيتامين سي. متوازن بين الحموضة والحلاوة ومنعش للغاية. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-apple-juice",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 140,
    isSpicy: false,
    img: "Apple.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 140 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 190 },
      { en: "Large", ar: "كبير", price: 10, kcal: 240 },
    ],
    en: {
      title: "Apple Juice",
      description: "Freshly pressed, crisp apple juice packed with pure natural sweetness. Cool, light, and perfectly refreshing with every sip. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "عصير تفاح",
      description: "عصير تفاح طازج ومعصور بدقة، مليء بالحلاوة الطبيعية الصافية. خفيف، بارد، ومستوحى من الانتعاش الخالص مع كل رشفة. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-banana-milk",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 240,
    isSpicy: false,
    img: "Banana Milk.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 240 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 320 },
      { en: "Large", ar: "كبير", price: 10, kcal: 400 },
    ],
    en: {
      title: "Banana Milk",
      description: "Smooth, creamy, and naturally sweet blend of ripe bananas and fresh milk. Silky, nourishing, and deeply satisfying with every sip. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "موز بالحليب",
      description: "مزيج ناعم وكريمي ومحلى طبيعياً من الموز الناضج والحليب الطازج. مخملي، مغذٍ، ويمنحك إحساساً رائعاً بالانتعاش مع كل رشفة. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-lemon-juice",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 150,
    isSpicy: false,
    img: "Lemon.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 150 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 200 },
      { en: "Large", ar: "كبير", price: 10, kcal: 250 },
    ],
    en: {
      title: "Lemon Juice",
      description: "Zesty, bright, and intensely uplifting fresh lemon juice balanced with a touch of sweetness. Crisp, invigorating, and deeply quenching. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "عصير ليمون",
      description: "عصير ليمون طازج ومفعم بالحيوية والانتعاش الفائق، متوازن بلمسة من الحلاوة. صافٍ، منعش، ويطفئ العطش من أول رشفة. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-pomegranate-juice",
    category: "abiar-al-mashi",
    section: "abiar-fresh-juices",
    price: 6,
    kcal: 200,
    isSpicy: false,
    img: "pomegranate-juice.webp",
    sizes: [
      { en: "Small", ar: "صغير", price: 6, kcal: 200 },
      { en: "Medium", ar: "وسط", price: 8, kcal: 260 },
      { en: "Large", ar: "كبير", price: 10, kcal: 330 },
    ],
    en: {
      title: "Pomegranate Juice",
      description: "100% pure, freshly pressed pomegranate juice bursting with bold, ruby-red sweetness and a crisp tangy finish. Antioxidant-rich, vibrant, and deeply refreshing. The ultimate local Madinah juice experience."
    },
    ar: {
      title: "عصير رمان",
      description: "عصير رمان طازج ومعصور بنسبة 100٪، غني بالحلاوة الياقوتية الحمراء ولمسة حموضة منعشة. مفعم بمضادات الأكسدة وممتلئ بالحيوية والانتعاش الفائق. أروع تجربة للعصائر الطازجة في المدينة المنورة."
    }
  },
  {
    id: "abiar-beef-liver-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 12,
    kcal: 450,
    isSpicy: false,
    img: "Beef Liver Platter.webp",
    en: {
      title: "Beef Liver Platter",
      description: "A rich and savory plate of premium beef liver, pan-seared with fresh herbs and local spices. Tender, deeply flavorful, and served sizzling hot with fresh bread for an authentic Madinah breakfast experience."
    },
    ar: {
      title: "صحن كبدة",
      description: "صحن كبدة بقري فاخرة ومطبوخة على الصاج مع الأعشاب الطازجة والتوابل المحلية. طرية، غنية بالنكهة، وتقدم ساخنة مع الخبز الطازج لتجربة إفطار مدينية أصيلة."
    }
  },
  {
    id: "abiar-stir-fried-chicken-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 12,
    kcal: 480,
    isSpicy: false,
    img: "Stir-fried Chicken Platter.webp",
    en: {
      title: "Stir-fried Chicken Platter",
      description: "Tender, shredded chicken pieces slow-cooked with caramelized onions, juicy tomatoes, and a signature spice blend. Perfectly seasoned, savory, and packed with traditional Arabic flavor in every bite."
    },
    ar: {
      title: "صحن دجاج مقلقل",
      description: "قطع دجاج طرية ومقلقلة ومطبوخة ببطء مع البصل المكرمل، الطماطم العصيرية، ومزيج بهاراتنا الخاص. متبلة بإتقان، غنية بالنكهات العربية التقليدية في كل لقمة."
    }
  },
  {
    id: "abiar-tuna-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 12,
    kcal: 420,
    isSpicy: false,
    img: "Tuna Platter.webp",
    en: {
      title: "Tuna Platter",
      description: "Premium flaked light tuna, gently simmered with a traditional spiced tomato onion reduction. Fresh, aromatic, and perfectly balanced, creating a deeply satisfying seafood platter."
    },
    ar: {
      title: "صحن تونة",
      description: "لحم تونة خفيف فاخر مطبوخ بلطف مع كشنة الطماطم والبصل المتبلة. طازج، عطري، ومتوازن النكهات ليكون صحن بحري مشبع ولذيذ."
    }
  },
  {
    id: "abiar-lahsah-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 10,
    kcal: 520,
    isSpicy: false,
    img: "Lahsah Platter.webp",
    en: {
      title: "Lahsah Platter",
      description: "A culinary masterpiece featuring fluffy, perfectly seasoned scrambled eggs topped with a decadent, velvety layer of premium liquid cream cheese. Rich, savory, and smooth. A local favorite."
    },
    ar: {
      title: "صحن لحسة",
      description: "تحفة من البيض المخفوق والمتبل بإتقان، مغطى بطبقة مخملية غنية من الجبن السائل الفاخر. غني، كريمي، وناعم النكهة، الخيار المفضل محلياً."
    }
  },
  {
    id: "abiar-shakshuka-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 8,
    kcal: 380,
    isSpicy: false,
    img: "Shakshuka Platter.webp",
    en: {
      title: "Shakshuka Platter",
      description: "A vibrant, traditional pan of scrambled eggs slowly simmered in a rich tomato, onion, and bell pepper sauce. Packed with aromatic herbs and rustic spices for a comforting, timeless taste."
    },
    ar: {
      title: "صحن شكشوكة",
      description: "مقلاة تقليدية نابضة بالحياة من البيض المخفوق والمطبوخ ببطء في صلصة الطماطم الغنية، البصل، والفلفل الرومي. غنية بالأعشاب العطرية والتوابل الريفية لطعم دافئ لا ينسى."
    }
  },
  {
    id: "abiar-adeni-shakshuka-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 9,
    kcal: 420,
    isSpicy: true,
    img: "Adeni Shakshuka Platter.webp",
    en: {
      title: "Adeni Shakshuka Platter",
      description: "An elevated, Yemeni-style shakshuka featuring deeply caramelized onions, smoky slow-roasted tomatoes, and a bold, fiery blend of Adeni spices. Intense, aromatic, and full of character."
    },
    ar: {
      title: "صحن شكشوكة عدني",
      description: "شكشوكة عدنية مطورة على الطريقة اليمنية تتميز بالبصل المكرمل بعمق، الطماطم المشوية ببطء، ومزيج قوي من البهارات العدنية. نكهة مكثفة، عطرية، ومليئة بالتميز."
    }
  },
  {
    id: "abiar-white-red-beans-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 8,
    kcal: 380,
    isSpicy: false,
    img: "White Red Beans Platter.webp",
    en: {
      title: "White / Red Beans Platter",
      description: "Hearty white and red beans slow-simmered in a savory, aromatic broth infused with traditional cumin and local spices. Creamy, nutrient-rich, and perfectly seasoned for a classic morning staple."
    },
    ar: {
      title: "صحن فاصوليا",
      description: "فاصوليا بيضاء وحمراء مطبوخة ببطء في مرق عطري شهي غني بالكمون والتوابل المحلية. قوام كريمي، مغذٍ، ومتبل بإتقان ليكون ركيزة الإفطار الكلاسيكي."
    }
  },
  {
    id: "abiar-beans-with-egg-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 10,
    kcal: 480,
    isSpicy: false,
    img: "Beans with Egg Platter.webp",
    en: {
      title: "Beans with Egg Platter",
      description: "The ultimate high-protein fusion combining our rich, slow-simmered beans with freshly scrambled, fluffy farm eggs. Savory, comforting, and perfectly textured to fuel your day."
    },
    ar: {
      title: "صحن فاصوليا مع بيض",
      description: "مزيج مثالي عالي البروتين يجمع بين الفاصوليا المطبوخة ببطء مع البيض المخفوق الطازج والقوام الهش. شهي، مشبع، ومتناسق القوام ليمدك بالطاقة طوال اليوم."
    }
  },
  {
    id: "abiar-peas-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 8,
    kcal: 350,
    isSpicy: false,
    img: "Peas Platter.webp",
    en: {
      title: "Peas Platter",
      description: "Sweet tender green peas gently stewed in a rich, fragrant tomato reduction with a touch of garlic and local spices. Vibrant, wholesome, and bursting with natural flavor."
    },
    ar: {
      title: "صحن بازيلاء",
      description: "بازيلاء خضراء حلوة وطرية مطبوخة بلطف في صلصة الطماطم العطرية الغنية مع لمسة من الثوم والبهارات المحلية. مظهر حيوي، مغذٍ، وينفجر بالنكهة الطبيعية."
    }
  },
  {
    id: "abiar-peas-with-egg-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 10,
    kcal: 450,
    isSpicy: false,
    img: "Peas with Egg Platter.webp",
    en: {
      title: "Peas with Egg Platter",
      description: "A delicious harmony of sweet green peas mashed and slow-cooked together with fresh scrambled eggs. Soft, flavorful, and perfectly seasoned with aromatic spices for a comforting meal."
    },
    ar: {
      title: "صحن بازيلاء مع بيض",
      description: "تناغم لذيذ من البازيلاء الخضراء الحلوة المهروسة والمطبوخة مع البيض المخفوق الطازج. قوام ناعم، غني بالنكهة، ومتبل بإتقان بالبهارات العطرية لوجبة دافئة ومشبعة."
    }
  },
  {
    id: "abiar-falafel-platter",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-plates",
    price: 9,
    kcal: 550,
    isSpicy: false,
    img: "Falafel Platter.webp",
    en: {
      title: "Falafel Platter",
      description: "An artistic assortment of freshly fried, golden-crisp chickpea falafel patties, crunchy on the outside and fluffy inside. Served with smooth tahini and vibrant local garnishes."
    },
    ar: {
      title: "صحن فلافل",
      description: "تشكيلة فنية من أقراص الفلافل الذهبية المقرمشة المصنوعة من الحمص، مقرمشة من الخارج وهشة من الداخل. تقدم مع الطحينة الناعمة والمقبلات المحلية الطازجة."
    }
  },
  {
    id: "abiar-beef-liver-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 5,
    kcal: 380,
    isSpicy: false,
    img: "Beef Liver Sandwich.webp",
    en: {
      title: "Beef Liver Sandwich",
      description: "Sizzling, spiced beef liver tucked into a freshly baked, warm Samoli roll. Boldly flavorful, juicy, and packed with traditional spices for a quick, high-energy Madinah street food staple."
    },
    ar: {
      title: "ساندويتش كبدة",
      description: "كبدة بقري متبلة وساخنة محشوة داخل خبز صامولي طازج ودافئ. نكهة قوية، عصارية، ومليئة بالتوابل التقليدية لتكون وجبة سريعة ومغذية من قلب الشارع المديني."
    }
  },
  {
    id: "abiar-stir-fried-chicken-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 5,
    kcal: 400,
    isSpicy: false,
    img: "Stir-fried Chicken Sandwich.webp",
    en: {
      title: "Stir-fried Chicken Sandwich",
      description: "Savory, slow-simmered shredded chicken packed inside a soft, warm sandwich roll. Perfectly juicy, aromatic, and loaded with rich, authentic Arabic spices for on-the-go satisfaction."
    },
    ar: {
      title: "ساندويتش دجاج مقلقل",
      description: "دجاج مقلقل طري ومطبوخ ببطء محشو داخل خبز صامولي ناعم ودافئ. عصاري تماماً، عطري، ومليء بالبهارات العربية الأصيلة لوجبة مشبعة وسريعة."
    }
  },
  {
    id: "abiar-tuna-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 3,
    kcal: 330,
    isSpicy: false,
    img: "Tuna Sandwich.webp",
    en: {
      title: "Tuna Sandwich",
      description: "Premium flaked light tuna, seasoned with traditional spices and fresh herbs, layered inside a soft bread roll. A clean, classic, and deeply satisfying seafood sandwich experience."
    },
    ar: {
      title: "ساندويتش تونة",
      description: "لحم تونة خفيف فاخر متبل بالبهارات التقليدية والأعشاب الطازجة، موزع داخل خبز صامولي ناعم. تجربة سندوتش بحري كلاسيكية ونظيفة ومشبعة تماماً."
    }
  },
  {
    id: "abiar-tuna-with-cheese-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 4,
    kcal: 410,
    isSpicy: false,
    img: "Tuna Sandwich.webp",
    en: {
      title: "Tuna with Cheese Sandwich",
      description: "Our classic seasoned tuna mixture paired with a generous, velvety layer of warm liquid cream cheese. The perfect balance of savory seafood and rich, smooth creaminess in every bite."
    },
    ar: {
      title: "ساندويتش تونة جبن",
      description: "خلطة التونة الكلاسيكية المتبلة تلتقي بطبقة سخية ومخملية من الجبن الكريمي السائل الدافئ. توازن مثالي بين طعم البحر الشهي والغنى الكريمي الناعم في كل لقمة."
    }
  },
  {
    id: "abiar-boiled-egg-with-cheese-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 3,
    kcal: 360,
    isSpicy: false,
    img: "Boiled Egg with Cheese Sandwich.webp",
    en: {
      title: "Boiled Egg with Cheese Sandwich",
      description: "Perfectly sliced hard-boiled farm eggs layered over a rich, velvety spread of premium liquid cream cheese inside fresh bread. Simple, comforting, and incredibly smooth."
    },
    ar: {
      title: "ساندويتش بيض مسلوق جبن",
      description: "شرائح مثالية من البيض المسلوق الطازج ممزوجة مع دهن غني ومخملي من الجبن السائل الفاخر داخل الخبز الطازج. وجبة بسيطة، مريحة، وناعمة القوام للغاية."
    }
  },
  {
    id: "abiar-shakshuka-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 3,
    kcal: 340,
    isSpicy: false,
    img: "Shakshuka Sandwich.webp",
    en: {
      title: "Shakshuka Sandwich",
      description: "Traditional scrambled eggs cooked to perfection with fresh tomatoes and onions, packed inside a warm, soft roll. Rich in rustic, aromatic flavors for a timeless breakfast experience."
    },
    ar: {
      title: "ساندويتش شكشوكة",
      description: "بيض مخفوق تقليدي مطبوخ بإتقان مع الطماطم الطازجة والبصل، محشو داخل خبز دافئ وناعم. غني بالنكهات الريفية العطرية لتجربة إفطار كلاسيكية."
    }
  },
  {
    id: "abiar-shakshuka-with-cheese-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 4,
    kcal: 420,
    isSpicy: false,
    img: "Shakshuka Sandwich.webp",
    en: {
      title: "Shakshuka with Cheese Sandwich",
      description: "Our classic, aromatic tomato and egg shakshuka enhanced with a generous drizzle of rich liquid cream cheese. Perfectly savory, wonderfully smooth, and melting with flavor."
    },
    ar: {
      title: "ساندويتش شكشوكة جبن",
      description: "شكشوكة البيض والطماطم العطرية الكلاسيكية معززة بلمسة سخية من الجبن السائل الغني. طعم شهي، قوام ناعم للغاية، ونكهة تذوب في الفم."
    }
  },
  {
    id: "abiar-boiled-egg-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 2,
    kcal: 290,
    isSpicy: false,
    img: "Boiled Egg Sandwich.webp",
    en: {
      title: "Boiled Egg Sandwich",
      description: "Pure, clean, and classic sliced hard-boiled farm eggs served inside a freshly baked, warm Samoli roll. A wholesome, high-protein, and wonderfully simple morning staple."
    },
    ar: {
      title: "ساندويتش بيض مسلوق",
      description: "شرائح بيض مسلوق طازجة، نقية وكلاسيكية، تقدم داخل خبز صامولي دافئ وطازج. وجبة صباحية مغذية، عالية البروتين، ومميزة ببساطتها."
    }
  },
  {
    id: "abiar-mixed-falafel-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 4,
    kcal: 520,
    isSpicy: false,
    img: "Mixed Falafel Sandwich.webp",
    en: {
      title: "Mixed Falafel Sandwich",
      description: "Crispy golden falafel patties crushed and layered inside fresh bread with crunchy french fries, velvety eggplant, and rich tahini. An explosion of textures and rich local flavors."
    },
    ar: {
      title: "ساندويتش فلافل مشكل",
      description: "أقراص فلافل ذهبية مقرمشة مهروسة وموزعة داخل خبز طازج مع البطاطس المقرمشة، الباذنجان المخملي، والطحينة الغنية. انفجار من القوام المتباين والنكهات المحلية الغنية."
    }
  },
  {
    id: "abiar-plain-falafel-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 3,
    kcal: 400,
    isSpicy: false,
    img: "Plain Falafel Sandwich.webp",
    en: {
      title: "Plain Falafel Sandwich",
      description: "Freshly fried, golden chickpea falafel patties, crispy on the outside and soft inside, paired with smooth tahini and fresh salad in a soft roll. Traditional, clean, and delicious."
    },
    ar: {
      title: "ساندويتش فلافل سادة",
      description: "أقراص فلافل حمص ذهبية مقلية طازجة، مقرمشة من الخارج وطرية من الداخل، ممزوجة مع الطحينة الناعمة والسلطة الطازجة في خبز ناعم. طعم تقليدي، نظيف، ولذيذ."
    }
  },
  {
    id: "abiar-cheese-with-fries-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 3,
    kcal: 480,
    isSpicy: false,
    img: "Cheese with Fries Sandwich.webp",
    en: {
      title: "Cheese with Fries Sandwich",
      description: "Crunchy, golden-fried potato fries loaded inside a soft, warm bread roll and drenched in velvety premium liquid cream cheese. Irresistibly savory, warm, and comforting."
    },
    ar: {
      title: "ساندويتش جبن بطاطس",
      description: "بطاطس مقلية ذهبية ومقرمشة محشوة داخل خبز ناعم ودافئ ومغطاة بالكامل بالجبن السائل الفاخر والمخملي. طعم دافئ، شهي، ولا يقاوم."
    }
  },
  {
    id: "abiar-malais-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 3,
    kcal: 330,
    isSpicy: false,
    img: "Malais Sandwich.webp",
    en: {
      title: "Malais Sandwich",
      description: "A soft, warm sandwich roll featuring an ultra-rich, velvety layer of traditional, lightly salted Malais cheese spread. Smooth, deeply savory, and meltingly delicious with every single bite."
    },
    ar: {
      title: "ساندويتش مليس",
      description: "خبز سندوتش ناعم ودافئ يتميز بطبقة غنية ومخملية للغاية من جبن المليس التقليدي الخفيف الملوحة. قوام ناعم، طعم شهي عميق، ويذوب بلذة في كل لقمة."
    }
  },
  {
    id: "abiar-malais-with-two-cheeses-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 4,
    kcal: 400,
    isSpicy: false,
    img: "Malais with Double Cheeses Sandwich.webp",
    en: {
      title: "Malais with Two Cheeses Sandwich",
      description: "Our signature smooth Malais cheese spread layered alongside two premium complementary cheese varieties inside hot bread. An ultra-rich, gooey, and indulgent cheese lover's dream."
    },
    ar: {
      title: "ساندويتش مليس جبنتين",
      description: "جبن المليس الكريمي الناعم الخاص بنا مفرود بجانب نوعين إضافيين من الأجبان الفاخرة داخل خبز ساخن. مزيج فائق الغنى والذوبان، وهو الحلم الحقيقي لعشاق الأجبان."
    }
  },
  {
    id: "abiar-double-cheese-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 3,
    kcal: 370,
    isSpicy: false,
    img: "Double Cheese Sandwich.webp",
    en: {
      title: "Double Cheese Sandwich",
      description: "A masterfully melted blend of two distinct, premium local cheese varieties toasted together inside a warm, soft roll. Richly aromatic, gooey, and packed with comforting dairy goodness."
    },
    ar: {
      title: "ساندويتش جبنتين",
      description: "مزيج ذائب بإتقان من نوعين مختلفين من الأجبان المحلية الفاخرة المحمصة معاً داخل خبز ناعم ودافئ. نكهة عطرية غنية، قوام ذائب، ومليء بطعم الأجبان الدافئ."
    }
  },
  {
    id: "abiar-shredded-cheese-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 2,
    kcal: 310,
    isSpicy: false,
    img: "Shredded Cheese Sandwich.webp",
    en: {
      title: "Shredded Cheese Sandwich",
      description: "Finely grated, premium white cheese distributed evenly inside a freshly baked, light bread roll. Delicate in texture, mildly salty, and beautifully simple for a light, refreshing meal."
    },
    ar: {
      title: "ساندويتش جبنة مبشورة",
      description: "جبنة بيضاء فاخرة ومبشورة ناعماً وموزعة بالتساوي داخل خبز خفيف وطازج. قوام ناعم، ملوحة خفيفة، وبساطة متناهية لوجبة خفيفة ومنعشة."
    }
  },
  {
    id: "abiar-cheese-with-jam-sandwich",
    category: "abiar-al-mashi",
    section: "abiar-breakfast-sandwiches",
    price: 2,
    kcal: 340,
    isSpicy: false,
    img: "Cheese with Jam Sandwich.webp",
    en: {
      title: "Cheese with Jam Sandwich",
      description: "A rich square of cream cheese (such as Kiri) with sweet fruit jam, spread inside a warm, freshly baked Samoli roll. Sweet, creamy, and soft."
    },
    ar: {
      title: "ساندويتش جبن مربى",
      description: "جبن كريمي مربع (مثل كيري) مع مربى الفواكه الحلوة، مفرودان داخل خبز صامولي دافئ وطازج. مزيج حلو وكريمي وناعم."
    }
  }
];
