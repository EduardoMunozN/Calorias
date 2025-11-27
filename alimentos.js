// Base de datos de alimentos
// Valores por 100g o por unidad (especificado en porcion)

const alimentosDB = {
    genericos: [
        // Proteínas
        { nombre: "Pechuga de pollo", calorias: 165, proteina: 31, carbohidratos: 0, grasas: 3.6, porcion: 100, unidad: "g" },
        { nombre: "Huevo entero", calorias: 78, proteina: 6.3, carbohidratos: 0.6, grasas: 5.3, porcion: 50, unidad: "unidad" },
        { nombre: "Clara de huevo", calorias: 17, proteina: 3.6, carbohidratos: 0.2, grasas: 0.1, porcion: 33, unidad: "unidad" },
        { nombre: "Carne de res magra", calorias: 250, proteina: 26, carbohidratos: 0, grasas: 15, porcion: 100, unidad: "g" },
        { nombre: "Carne molida (90% magra)", calorias: 176, proteina: 20, carbohidratos: 0, grasas: 10, porcion: 100, unidad: "g" },
        { nombre: "Pescado tilapia", calorias: 96, proteina: 20, carbohidratos: 0, grasas: 1.7, porcion: 100, unidad: "g" },
        { nombre: "Atún en agua", calorias: 116, proteina: 26, carbohidratos: 0, grasas: 0.8, porcion: 100, unidad: "g" },
        { nombre: "Salmón", calorias: 208, proteina: 20, carbohidratos: 0, grasas: 13, porcion: 100, unidad: "g" },
        { nombre: "Camarón", calorias: 99, proteina: 24, carbohidratos: 0.2, grasas: 0.3, porcion: 100, unidad: "g" },
        { nombre: "Pavo (pechuga)", calorias: 135, proteina: 30, carbohidratos: 0, grasas: 0.7, porcion: 100, unidad: "g" },
        { nombre: "Cerdo (lomo)", calorias: 143, proteina: 26, carbohidratos: 0, grasas: 3.5, porcion: 100, unidad: "g" },

        // Carbohidratos
        { nombre: "Arroz blanco cocido", calorias: 130, proteina: 2.7, carbohidratos: 28, grasas: 0.3, porcion: 100, unidad: "g" },
        { nombre: "Arroz integral cocido", calorias: 112, proteina: 2.6, carbohidratos: 24, grasas: 0.9, porcion: 100, unidad: "g" },
        { nombre: "Tortilla de maíz", calorias: 52, proteina: 1.4, carbohidratos: 11, grasas: 0.7, porcion: 24, unidad: "unidad" },
        { nombre: "Tortilla de harina", calorias: 94, proteina: 2.5, carbohidratos: 15, grasas: 2.5, porcion: 30, unidad: "unidad" },
        { nombre: "Pan integral (rebanada)", calorias: 69, proteina: 3.6, carbohidratos: 12, grasas: 1.1, porcion: 28, unidad: "unidad" },
        { nombre: "Pan blanco (rebanada)", calorias: 75, proteina: 2.6, carbohidratos: 14, grasas: 1, porcion: 28, unidad: "unidad" },
        { nombre: "Avena", calorias: 389, proteina: 17, carbohidratos: 66, grasas: 7, porcion: 100, unidad: "g" },
        { nombre: "Papa cocida", calorias: 87, proteina: 1.9, carbohidratos: 20, grasas: 0.1, porcion: 100, unidad: "g" },
        { nombre: "Camote cocido", calorias: 90, proteina: 2, carbohidratos: 21, grasas: 0.1, porcion: 100, unidad: "g" },
        { nombre: "Pasta cocida", calorias: 131, proteina: 5, carbohidratos: 25, grasas: 1.1, porcion: 100, unidad: "g" },
        { nombre: "Quinoa cocida", calorias: 120, proteina: 4.4, carbohidratos: 21, grasas: 1.9, porcion: 100, unidad: "g" },

        // Grasas saludables
        { nombre: "Aguacate", calorias: 160, proteina: 2, carbohidratos: 9, grasas: 15, porcion: 100, unidad: "g" },
        { nombre: "Aceite de oliva", calorias: 119, proteina: 0, carbohidratos: 0, grasas: 13.5, porcion: 15, unidad: "ml" },
        { nombre: "Almendras", calorias: 579, proteina: 21, carbohidratos: 22, grasas: 50, porcion: 100, unidad: "g" },
        { nombre: "Nueces", calorias: 654, proteina: 15, carbohidratos: 14, grasas: 65, porcion: 100, unidad: "g" },
        { nombre: "Cacahuates", calorias: 567, proteina: 26, carbohidratos: 16, grasas: 49, porcion: 100, unidad: "g" },
        { nombre: "Mantequilla de maní", calorias: 94, proteina: 4, carbohidratos: 3, grasas: 8, porcion: 16, unidad: "porcion" },

        // Lácteos
        { nombre: "Leche entera", calorias: 61, proteina: 3.2, carbohidratos: 4.8, grasas: 3.3, porcion: 100, unidad: "ml" },
        { nombre: "Leche descremada", calorias: 35, proteina: 3.4, carbohidratos: 5, grasas: 0.1, porcion: 100, unidad: "ml" },
        { nombre: "Yogurt griego natural", calorias: 97, proteina: 9, carbohidratos: 3.6, grasas: 5, porcion: 100, unidad: "g" },
        { nombre: "Queso cottage", calorias: 98, proteina: 11, carbohidratos: 3.4, grasas: 4.3, porcion: 100, unidad: "g" },
        { nombre: "Queso panela", calorias: 206, proteina: 20, carbohidratos: 3, grasas: 13, porcion: 100, unidad: "g" },
        { nombre: "Queso oaxaca", calorias: 274, proteina: 22, carbohidratos: 2, grasas: 21, porcion: 100, unidad: "g" },

        // Frutas
        { nombre: "Plátano", calorias: 89, proteina: 1.1, carbohidratos: 23, grasas: 0.3, porcion: 118, unidad: "unidad" },
        { nombre: "Manzana", calorias: 52, proteina: 0.3, carbohidratos: 14, grasas: 0.2, porcion: 182, unidad: "unidad" },
        { nombre: "Naranja", calorias: 47, proteina: 0.9, carbohidratos: 12, grasas: 0.1, porcion: 131, unidad: "unidad" },
        { nombre: "Fresas", calorias: 32, proteina: 0.7, carbohidratos: 8, grasas: 0.3, porcion: 100, unidad: "g" },
        { nombre: "Mango", calorias: 60, proteina: 0.8, carbohidratos: 15, grasas: 0.4, porcion: 100, unidad: "g" },
        { nombre: "Piña", calorias: 50, proteina: 0.5, carbohidratos: 13, grasas: 0.1, porcion: 100, unidad: "g" },
        { nombre: "Sandía", calorias: 30, proteina: 0.6, carbohidratos: 8, grasas: 0.2, porcion: 100, unidad: "g" },

        // Verduras
        { nombre: "Brócoli", calorias: 34, proteina: 2.8, carbohidratos: 7, grasas: 0.4, porcion: 100, unidad: "g" },
        { nombre: "Espinaca", calorias: 23, proteina: 2.9, carbohidratos: 3.6, grasas: 0.4, porcion: 100, unidad: "g" },
        { nombre: "Lechuga", calorias: 15, proteina: 1.4, carbohidratos: 2.9, grasas: 0.2, porcion: 100, unidad: "g" },
        { nombre: "Tomate", calorias: 18, proteina: 0.9, carbohidratos: 3.9, grasas: 0.2, porcion: 100, unidad: "g" },
        { nombre: "Zanahoria", calorias: 41, proteina: 0.9, carbohidratos: 10, grasas: 0.2, porcion: 100, unidad: "g" },
        { nombre: "Pepino", calorias: 16, proteina: 0.7, carbohidratos: 3.6, grasas: 0.1, porcion: 100, unidad: "g" },
        { nombre: "Cebolla", calorias: 40, proteina: 1.1, carbohidratos: 9, grasas: 0.1, porcion: 100, unidad: "g" },
        { nombre: "Pimiento", calorias: 31, proteina: 1, carbohidratos: 6, grasas: 0.3, porcion: 100, unidad: "g" },
        { nombre: "Champiñones", calorias: 22, proteina: 3.1, carbohidratos: 3.3, grasas: 0.3, porcion: 100, unidad: "g" },
        { nombre: "Calabacita", calorias: 17, proteina: 1.2, carbohidratos: 3.1, grasas: 0.3, porcion: 100, unidad: "g" },

        // Legumbres
        { nombre: "Frijoles negros cocidos", calorias: 132, proteina: 8.9, carbohidratos: 24, grasas: 0.5, porcion: 100, unidad: "g" },
        { nombre: "Lentejas cocidas", calorias: 116, proteina: 9, carbohidratos: 20, grasas: 0.4, porcion: 100, unidad: "g" },
        { nombre: "Garbanzos cocidos", calorias: 164, proteina: 9, carbohidratos: 27, grasas: 2.6, porcion: 100, unidad: "g" },
    ],

    basicos: [
        // Comidas básicas mexicanas
        { nombre: "Frijoles refritos", calorias: 89, proteina: 5, carbohidratos: 12, grasas: 2.5, porcion: 100, unidad: "g" },
        { nombre: "Chilaquiles verdes (porción)", calorias: 350, proteina: 12, carbohidratos: 35, grasas: 18, porcion: 200, unidad: "porcion" },
        { nombre: "Taco de bistec", calorias: 226, proteina: 12, carbohidratos: 20, grasas: 11, porcion: 1, unidad: "unidad" },
        { nombre: "Taco de pollo", calorias: 180, proteina: 14, carbohidratos: 18, grasas: 6, porcion: 1, unidad: "unidad" },
        { nombre: "Quesadilla de queso", calorias: 290, proteina: 11, carbohidratos: 26, grasas: 16, porcion: 1, unidad: "unidad" },
        { nombre: "Sincronizada", calorias: 380, proteina: 18, carbohidratos: 32, grasas: 20, porcion: 1, unidad: "unidad" },
        { nombre: "Molletes (2 mitades)", calorias: 320, proteina: 14, carbohidratos: 38, grasas: 12, porcion: 1, unidad: "porcion" },
        { nombre: "Enchiladas (3 piezas)", calorias: 450, proteina: 18, carbohidratos: 42, grasas: 22, porcion: 1, unidad: "porcion" },
        { nombre: "Pozole (plato)", calorias: 350, proteina: 22, carbohidratos: 35, grasas: 12, porcion: 350, unidad: "porcion" },
        { nombre: "Sopa de fideo", calorias: 180, proteina: 5, carbohidratos: 28, grasas: 5, porcion: 250, unidad: "porcion" },
        { nombre: "Arroz rojo mexicano", calorias: 150, proteina: 3, carbohidratos: 28, grasas: 3, porcion: 100, unidad: "g" },
        { nombre: "Guacamole", calorias: 150, proteina: 2, carbohidratos: 8, grasas: 13, porcion: 100, unidad: "g" },
        { nombre: "Salsa verde", calorias: 15, proteina: 0.5, carbohidratos: 3, grasas: 0.2, porcion: 30, unidad: "porcion" },
        { nombre: "Salsa roja", calorias: 18, proteina: 0.6, carbohidratos: 4, grasas: 0.2, porcion: 30, unidad: "porcion" },

        // Desayunos
        { nombre: "Huevos revueltos con jamón", calorias: 220, proteina: 16, carbohidratos: 2, grasas: 17, porcion: 150, unidad: "porcion" },
        { nombre: "Huevos a la mexicana", calorias: 200, proteina: 13, carbohidratos: 4, grasas: 15, porcion: 150, unidad: "porcion" },
        { nombre: "Huevos rancheros", calorias: 280, proteina: 14, carbohidratos: 22, grasas: 16, porcion: 1, unidad: "porcion" },
        { nombre: "Hotcakes (3 piezas)", calorias: 350, proteina: 8, carbohidratos: 58, grasas: 10, porcion: 1, unidad: "porcion" },
        { nombre: "Licuado de plátano con leche", calorias: 220, proteina: 8, carbohidratos: 38, grasas: 4, porcion: 350, unidad: "ml" },

        // Platos fuertes
        { nombre: "Milanesa de pollo", calorias: 280, proteina: 28, carbohidratos: 15, grasas: 12, porcion: 150, unidad: "porcion" },
        { nombre: "Milanesa de res", calorias: 320, proteina: 26, carbohidratos: 15, grasas: 18, porcion: 150, unidad: "porcion" },
        { nombre: "Bistec a la mexicana", calorias: 250, proteina: 28, carbohidratos: 5, grasas: 13, porcion: 150, unidad: "porcion" },
        { nombre: "Pollo asado (muslo)", calorias: 209, proteina: 26, carbohidratos: 0, grasas: 11, porcion: 100, unidad: "g" },
        { nombre: "Pollo asado (pechuga)", calorias: 165, proteina: 31, carbohidratos: 0, grasas: 4, porcion: 100, unidad: "g" },
        { nombre: "Carne asada", calorias: 271, proteina: 26, carbohidratos: 0, grasas: 18, porcion: 100, unidad: "g" },
        { nombre: "Pescado empanizado", calorias: 230, proteina: 18, carbohidratos: 12, grasas: 12, porcion: 100, unidad: "g" },

        // Acompañamientos
        { nombre: "Ensalada verde", calorias: 25, proteina: 2, carbohidratos: 4, grasas: 0.5, porcion: 100, unidad: "g" },
        { nombre: "Nopales asados", calorias: 22, proteina: 2, carbohidratos: 4, grasas: 0.1, porcion: 100, unidad: "g" },
        { nombre: "Elote cocido", calorias: 96, proteina: 3.4, carbohidratos: 21, grasas: 1.5, porcion: 1, unidad: "unidad" },
        { nombre: "Esquite (vaso)", calorias: 250, proteina: 6, carbohidratos: 32, grasas: 12, porcion: 1, unidad: "porcion" },
    ],

    procesados: [
        // Estos serán personalizables, pero incluyo algunos comunes
        { nombre: "Proteína whey (scoop)", calorias: 120, proteina: 24, carbohidratos: 3, grasas: 1.5, porcion: 30, unidad: "porcion" },
        { nombre: "Barra de proteína", calorias: 200, proteina: 20, carbohidratos: 22, grasas: 6, porcion: 1, unidad: "unidad" },
        { nombre: "Coca-Cola (lata)", calorias: 140, proteina: 0, carbohidratos: 39, grasas: 0, porcion: 355, unidad: "ml" },
        { nombre: "Coca-Cola Zero (lata)", calorias: 0, proteina: 0, carbohidratos: 0, grasas: 0, porcion: 355, unidad: "ml" },
        { nombre: "Gatorade", calorias: 80, proteina: 0, carbohidratos: 21, grasas: 0, porcion: 500, unidad: "ml" },
        { nombre: "Café con leche", calorias: 70, proteina: 3, carbohidratos: 6, grasas: 4, porcion: 240, unidad: "ml" },
        { nombre: "Café negro", calorias: 2, proteina: 0.3, carbohidratos: 0, grasas: 0, porcion: 240, unidad: "ml" },

        // Snacks
        { nombre: "Sabritas (bolsa 45g)", calorias: 240, proteina: 3, carbohidratos: 24, grasas: 15, porcion: 45, unidad: "porcion" },
        { nombre: "Doritos (bolsa 45g)", calorias: 230, proteina: 3, carbohidratos: 28, grasas: 12, porcion: 45, unidad: "porcion" },
        { nombre: "Galletas Marías (paquete 6)", calorias: 140, proteina: 2, carbohidratos: 24, grasas: 4, porcion: 30, unidad: "porcion" },
        { nombre: "Galletas Oreo (3 piezas)", calorias: 160, proteina: 1, carbohidratos: 25, grasas: 7, porcion: 34, unidad: "porcion" },
        { nombre: "Pan dulce (concha)", calorias: 350, proteina: 6, carbohidratos: 52, grasas: 14, porcion: 1, unidad: "unidad" },
        { nombre: "Pan dulce (cuerno)", calorias: 280, proteina: 5, carbohidratos: 38, grasas: 12, porcion: 1, unidad: "unidad" },
        { nombre: "Dona glaseada", calorias: 260, proteina: 3, carbohidratos: 33, grasas: 14, porcion: 1, unidad: "unidad" },

        // Comida rápida
        { nombre: "Hamburguesa sencilla", calorias: 350, proteina: 17, carbohidratos: 33, grasas: 17, porcion: 1, unidad: "unidad" },
        { nombre: "Hamburguesa doble", calorias: 550, proteina: 30, carbohidratos: 35, grasas: 32, porcion: 1, unidad: "unidad" },
        { nombre: "Papas fritas (porción mediana)", calorias: 365, proteina: 4, carbohidratos: 48, grasas: 17, porcion: 117, unidad: "porcion" },
        { nombre: "Pizza (rebanada)", calorias: 285, proteina: 12, carbohidratos: 36, grasas: 10, porcion: 1, unidad: "unidad" },
        { nombre: "Hot dog", calorias: 290, proteina: 11, carbohidratos: 24, grasas: 17, porcion: 1, unidad: "unidad" },
        { nombre: "Burrito de frijol", calorias: 380, proteina: 13, carbohidratos: 55, grasas: 12, porcion: 1, unidad: "unidad" },
        { nombre: "Torta de jamón", calorias: 450, proteina: 18, carbohidratos: 48, grasas: 20, porcion: 1, unidad: "unidad" },
        { nombre: "Torta de milanesa", calorias: 580, proteina: 25, carbohidratos: 52, grasas: 30, porcion: 1, unidad: "unidad" },

        // Postres
        { nombre: "Helado de vainilla (1/2 taza)", calorias: 145, proteina: 2.5, carbohidratos: 17, grasas: 8, porcion: 66, unidad: "porcion" },
        { nombre: "Pastel de chocolate (rebanada)", calorias: 350, proteina: 4, carbohidratos: 50, grasas: 16, porcion: 80, unidad: "porcion" },
        { nombre: "Flan", calorias: 200, proteina: 5, carbohidratos: 30, grasas: 7, porcion: 100, unidad: "porcion" },
        { nombre: "Gelatina", calorias: 70, proteina: 2, carbohidratos: 17, grasas: 0, porcion: 100, unidad: "porcion" },
        { nombre: "Churro con azúcar", calorias: 116, proteina: 1, carbohidratos: 12, grasas: 7, porcion: 1, unidad: "unidad" },

        // Bebidas alcohólicas
        { nombre: "Cerveza (lata 355ml)", calorias: 153, proteina: 1.6, carbohidratos: 13, grasas: 0, porcion: 355, unidad: "ml" },
        { nombre: "Cerveza light (lata 355ml)", calorias: 103, proteina: 0.9, carbohidratos: 6, grasas: 0, porcion: 355, unidad: "ml" },
        { nombre: "Vino tinto (copa)", calorias: 125, proteina: 0.1, carbohidratos: 4, grasas: 0, porcion: 150, unidad: "ml" },
        { nombre: "Tequila (shot)", calorias: 64, proteina: 0, carbohidratos: 0, grasas: 0, porcion: 30, unidad: "ml" },
    ]
};

// Exportar para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = alimentosDB;
}
