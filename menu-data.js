export const BUSINESS_INFO = {
  name: "La Placita",
  subtitle: "Plaza Gastronómica",
  whatsappNumber: "526144864635",
  whatsappDisplay: "+52 614 486 4635",
  address: "Av. de las Industrias 16903 (esq. Av. Alejandro Dumas y Mina El Pirin), Col. Dumas, 31137 Chihuahua, Chih.",
  mapsUrl: "https://maps.google.com/maps?cid=17797614727134338121",
  uberEatsUrl: "https://www.ubereats.com/mx/store/la-placita-chihuahua/zhk7AQAhVwud9iyxud9ScA",
  didiFoodUrl: "https://web.didiglobal.com/mx/food/chihuahua-chh/?page=13",
  facebookUrl: "https://www.facebook.com/share/19nPohDxVf/?mibextid=wwXIfr",
  rating: "4.9",
  hours: {
    tueSat: "7:00 a.m. – 10:00 p.m.",
    sunday: "7:00 a.m. – 4:30 p.m.",
    monday: "Cerrado"
  }
};

export const MENU_CATEGORIES = [
  { id: "todos", label: "Todo el menú" },
  { id: "desayunos", label: "Desayunos" },
  { id: "birria-menudo", label: "Menudo, Birria y Barbacoa" },
  { id: "antojitos", label: "Antojitos Mexicanos" },
  { id: "tacos-cortes", label: "Tacos y Cortes" },
  { id: "hamburguesas-tortas", label: "Hamburguesas, Tortas y Paninis" },
  { id: "alitas-pizzas", label: "Alitas, Boneless y Pizzas" },
  { id: "ensaladas", label: "Ensaladas" },
  { id: "snacks", label: "Elotes y Snacks" },
  { id: "infantil", label: "Menú Infantil" },
  { id: "postres-bebidas", label: "Postres y Barra de Café" }
];

export const MENU_ITEMS = [
  // Desayunos
  { id: "des-1", category: "desayunos", name: "Omelette Big Steak", price: 185, description: "Omelette de 3 huevos relleno de sirloin, morrón, cebolla y queso. Acompañado de guisado a elegir y frijoles.", popular: true },
  { id: "des-2", category: "desayunos", name: "Huevos en Machaca", price: 180, description: "3 huevos revueltos en machaca a la mexicana, acompañados de guisado a elegir y frijoles." },
  { id: "des-3", category: "desayunos", name: "Desayuno Arrancador", price: 145, description: "Huevos al gusto, guisado a elegir, frijoles y tortillas.", popular: true },
  { id: "des-4", category: "desayunos", name: "Omelette", price: 140, description: "Omelette a elegir, acompañado de guisado, frijoles y tortillas." },
  { id: "des-5", category: "desayunos", name: "Hot Cakes (3 Piezas)", price: 120, description: "Tres piezas recién preparadas." },
  { id: "des-6", category: "desayunos", name: "Huevos Rancheros", price: 116, description: "Bañados en salsa ranchera, guisado, frijoles y tortillas.", popular: true },
  { id: "des-7", category: "desayunos", name: "Molletes con Guiso", price: 90, description: "Par de molletes con frijoles y queso gratinado montados con guisado a elegir." },
  { id: "des-8", category: "desayunos", name: "Pan Francés", price: 90, description: "3 piezas de pan cortadas en triángulo, acompañadas de fruta y miel." },
  { id: "des-9", category: "desayunos", name: "Chilaquiles Sencillos", price: 70, description: "Tortilla de maíz bañada en salsa verde.", popular: true },
  { id: "des-10", category: "desayunos", name: "Molletes Sencillos", price: 65, description: "Par de molletes con frijoles y queso gratinado, acompañados de salsa." },

  // Menudo, Birria y Barbacoa
  { id: "bir-1", category: "birria-menudo", name: "Menudo (Litro)", price: null, description: "Porción de 1 litro servido caliente con sus complementos." },
  { id: "bir-2", category: "birria-menudo", name: "Menudo (Medio Litro)", price: null, description: "Porción de 1/2 litro servido caliente con sus complementos." },
  { id: "bir-3", category: "birria-menudo", name: "Plato de Birria", price: null, description: "Birria tradicional servida en plato." },
  { id: "bir-4", category: "birria-menudo", name: "Quesibirria", price: null, description: "Tortilla dorada con queso fundido y birria jugosa." },
  { id: "bir-5", category: "birria-menudo", name: "Birriamen", price: null, description: "Fusión de caldo de birria con fideos ramen y carne." },
  { id: "bir-6", category: "birria-menudo", name: "Tacos de Barbacoa", price: null, description: "Tacos de barbacoa tradicional." },
  { id: "bir-7", category: "birria-menudo", name: "Torta de Barbacoa", price: null, description: "Torta rellena de barbacoa." },

  // Antojitos Mexicanos
  { id: "ant-1", category: "antojitos", name: "Enchiladas Kermés (4 Piezas)", price: 140, description: "Con queso, cebolla, ensalada y frijoles." },
  { id: "ant-2", category: "antojitos", name: "Flautas", price: 135, description: "Flautas doradas con verdura y crema, acompañadas de arroz y frijoles." },
  { id: "ant-3", category: "antojitos", name: "Huarache de Maíz Azul", price: 115, description: "Huarache artesanal con guisado a elegir, verdura, crema y queso." },
  { id: "ant-4", category: "antojitos", name: "Gorditas Merino (5 Piezas)", price: 115, description: "5 gorditas de maíz rojo rellenas de papa, acompañadas de verdura, queso y crema." },
  { id: "ant-5", category: "antojitos", name: "Tacos Dorados de Papa", price: 105, description: "Acompañados de verdura, queso y crema." },
  { id: "ant-6", category: "antojitos", name: "Sopes (3 Piezas)", price: 91, description: "Tres sopes preparados al momento.", popular: true },
  { id: "ant-7", category: "antojitos", name: "Montado de Guisado", price: 70, description: "Con guisado a elegir." },
  { id: "ant-8", category: "antojitos", name: "Burrito de Guisado", price: 50, description: "Tortilla de harina con guisado a elegir.", popular: true },
  { id: "ant-9", category: "antojitos", name: "Sope (1 Pieza)", price: 50, description: "Sope individual con guisado y complementos." },
  { id: "ant-10", category: "antojitos", name: "Gordita de Guisado", price: 35, description: "Gordita recién hecha con guisado a elegir." },

  // Tacos y Cortes
  { id: "tac-1", category: "tacos-cortes", name: "Montado Gigante", price: null, description: "Montado gigante de bistec con opción a rib eye o arrachera, acompañado de verduras y salsas." },
  { id: "tac-2", category: "tacos-cortes", name: "Tacos de Arrachera", price: null, description: "Orden servida en plato acompañada de tortillas." },
  { id: "tac-3", category: "tacos-cortes", name: "Tacos de Ribeye", price: null, description: "Orden servida en plato acompañada de tortillas de maíz." },
  { id: "tac-4", category: "tacos-cortes", name: "Tacos de Alambre", price: null, description: "Orden servida en plato acompañada de tortillas." },
  { id: "tac-5", category: "tacos-cortes", name: "Tacos de Bistec con Champiñones", price: null, description: "Bistec guisado con champiñones servido en plato con tortillas." },
  { id: "tac-6", category: "tacos-cortes", name: "Tacos de Costilla", price: null, description: "Orden servida en plato." },

  // Hamburguesas, Tortas y Paninis
  { id: "ham-1", category: "hamburguesas-tortas", name: "Panini Italiano", price: 124, description: "Salami, pepperoni, jamón, mozzarella, salsa de tomate, aderezo y verdura.", popular: true },
  { id: "ham-2", category: "hamburguesas-tortas", name: "Panini La Placita", price: null, description: "Pechuga de pollo bañada en salsa a elegir, queso mozzarella, aderezo y verduras." },
  { id: "ham-3", category: "hamburguesas-tortas", name: "Panini Club Deli", price: null, description: "Jamón, tocino, queso manchego, aderezo y verdura." },
  { id: "ham-4", category: "hamburguesas-tortas", name: "Panini Mexicano", price: null, description: "Bistec con aguacate, queso manchego, cebolla caramelizada y aderezo picante." },
  { id: "ham-5", category: "hamburguesas-tortas", name: "Hamburguesa La Placita", price: null, description: "Carne, queso, tocino, aguacate, verdura y aderezos." },
  { id: "ham-6", category: "hamburguesas-tortas", name: "Hamburguesa Doble", price: null, description: "Doble carne, queso, tocino, aderezos y verdura." },
  { id: "ham-7", category: "hamburguesas-tortas", name: "Hamburguesa Campestre", price: null, description: "Carne, queso, salchicha campestre, verdura y aderezos." },
  { id: "ham-8", category: "hamburguesas-tortas", name: "Hamburguesa Hawaiiana", price: null, description: "Carne, queso, piña, tocino, aderezos y verdura." },
  { id: "ham-9", category: "hamburguesas-tortas", name: "Hamburguesa Texana", price: null, description: "Carne, queso, cebolla, tocino, aderezos y verdura." },
  { id: "ham-10", category: "hamburguesas-tortas", name: "Hamburguesa Sencilla", price: null, description: "Carne, queso, aderezos y verdura." },
  { id: "ham-11", category: "hamburguesas-tortas", name: "Torta Lomo Especial", price: null, description: "Lomo, jamón, queso, aguacate, verdura y aderezos." },
  { id: "ham-12", category: "hamburguesas-tortas", name: "Torta de Chuleta Ahumada", price: null, description: "Chuleta ahumada, aguacate, verdura y aderezos." },
  { id: "ham-13", category: "hamburguesas-tortas", name: "Torta Lomo Sencilla", price: null, description: "Lomo, aguacate, aderezos y verdura." },
  { id: "ham-14", category: "hamburguesas-tortas", name: "Torta del Chavo", price: null, description: "Jamón, queso, aguacate, aderezos y verdura." },

  // Alitas, Boneless y Pizzas
  { id: "ali-1", category: "alitas-pizzas", name: "Combo Alitas (7 pzas)", price: null, description: "7 alitas en salsa a elegir, papas francesas y agua fresca del día." },
  { id: "ali-2", category: "alitas-pizzas", name: "Alitas Familiar (21 pzas)", price: null, description: "Incluye zanahoria, pepino y aderezo César." },
  { id: "ali-3", category: "alitas-pizzas", name: "Alitas Doble (14 pzas)", price: null, description: "Incluye zanahoria, pepino y aderezo César." },
  { id: "ali-4", category: "alitas-pizzas", name: "Alitas Personal (7 pzas)", price: null, description: "Incluye zanahoria, pepino y aderezo César." },
  { id: "ali-5", category: "alitas-pizzas", name: "Combo Boneless (300 g)", price: null, description: "300 g de boneless en tu salsa favorita, papas francesas y agua fresca del día." },
  { id: "ali-6", category: "alitas-pizzas", name: "Boneless Familiar (24 pzas)", price: null, description: "Incluye zanahoria, pepino y aderezo César." },
  { id: "ali-7", category: "alitas-pizzas", name: "Boneless Doble (16 pzas)", price: null, description: "Incluye zanahoria, pepino y aderezo César." },
  { id: "ali-8", category: "alitas-pizzas", name: "Boneless Personal (8 pzas)", price: null, description: "Incluye zanahoria, pepino y aderezo César." },
  { id: "ali-9", category: "alitas-pizzas", name: "Pizza Personal (24 cm)", price: null, description: "Pizza individual de 24 cm." },
  { id: "ali-10", category: "alitas-pizzas", name: "Orden de Papas Francesas", price: null, description: "Porción individual dorada al momento." },

  // Ensaladas
  { id: "ens-1", category: "ensaladas", name: "Ensalada César", price: null, description: "Mix de lechugas, pechuga de pollo, crutones, parmesano y aderezo César." },
  { id: "ens-2", category: "ensaladas", name: "Ensalada Avocado Chicken", price: null, description: "Mix de lechugas, pechuga de pollo, pepino, tomate cherry, queso Oaxaca y aderezo César." },
  { id: "ens-3", category: "ensaladas", name: "Ensalada Tropical", price: null, description: "Mix de lechugas, pechuga de pollo, fresas, uvas, pepino, aguacate, nueces, queso Philadelphia y vinagreta." },
  { id: "ens-4", category: "ensaladas", name: "Ensalada de Boneless", price: null, description: "Mix de ensalada con porción de boneless bañados en salsa a elegir." },

  // Elotes y Snacks
  { id: "snk-1", category: "snacks", name: "Papas Puercas", price: null, description: "Papas chips con pepino, rielitos, tico, limón y salsas aparte." },
  { id: "snk-2", category: "snacks", name: "Maruchan Chorreada con Elote", price: null, description: "1/2 litro de Maruchan con elote y papas a elegir." },
  { id: "snk-3", category: "snacks", name: "Elote Entero o en Vaso Chorreado", price: null, description: "Elote preparado con papas a elegir." },
  { id: "snk-4", category: "snacks", name: "Banderilla Coreana", price: null, description: "Servida con aderezos aparte." },
  { id: "snk-5", category: "snacks", name: "Dorinachos Especiales", price: null, description: "Botana preparada al gusto." },

  // Menú Infantil
  { id: "inf-1", category: "infantil", name: "Deditos de Pollo JR", price: null, description: "3 dedos empanizados en pimienta limón, papas francesas y agua fresca JR." },
  { id: "inf-2", category: "infantil", name: "Hamburguesa con Queso JR", price: null, description: "Tamaño infantil, incluye papas francesas y agua fresca del día JR." },
  { id: "inf-3", category: "infantil", name: "Pizza JR", price: null, description: "Pizza tamaño infantil del sabor a elegir, papas chips y agua fresca JR." },
  { id: "inf-4", category: "infantil", name: "Torta del Chavo / Lomo JR", price: null, description: "Tamaño infantil de jamón y queso, papas francesas y agua fresca JR." },

  // Postres y Bebidas
  { id: "pos-1", category: "postres-bebidas", name: "Fresas con Crema", price: 130, description: "Fresas naturales en crema con topping de cacahuate." },
  { id: "pos-2", category: "postres-bebidas", name: "Barra de Café", price: 90, description: "Elige sabor y presentación (frío o caliente).", popular: true },
  { id: "pos-3", category: "postres-bebidas", name: "Brownie", price: 75, description: "Porción individual." },
  { id: "pos-4", category: "postres-bebidas", name: "Pastel Casero", price: 70, description: "Rebanada de pastel del día." },
  { id: "pos-5", category: "postres-bebidas", name: "Waffle La Placita", price: null, description: "Cubierto de fresas, plátano, crema batida, nueces y chocolate líquido." },
  { id: "pos-6", category: "postres-bebidas", name: "Crepa", price: null, description: "Arma la crepa a tu gusto." },
  { id: "pos-7", category: "postres-bebidas", name: "Galleta Gigante Estilo NY", price: null, description: "Horneada estilo Nueva York." },
  { id: "pos-8", category: "postres-bebidas", name: "Rol de Canela / Rebanada de Pay", price: null, description: "Panadería dulce del día." },
  { id: "pos-9", category: "postres-bebidas", name: "Refresco Botella / Lata", price: 40, description: "Botella ($40) o Lata ($35)." }
];
