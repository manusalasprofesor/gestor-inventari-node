// Estructura de datos
const noms = ['Portàtil', 'Ratolí', 'Monitor', 'Teclat'];
const stocks = [5, 20, 3, 12];
const preus = [800, 25, 180, 45];

// Importar prompt-sync
const prompt = require('prompt-sync')();

/**
 * Muestra el menú de opciones en la consola y solicita una selección al usuario.
 * @returns {number} La opción seleccionada por el usuario.
 */
function mostrarMenu(){
    console.log('\n==== Menú de Opciones ====');
    console.log('1. Afegir producte');
    console.log('2. Mostrar inventari');
    console.log('3. Buscar producte');
    console.log('4. Mostrar stock baix');
    console.log('5. Aplicar descompte');
    console.log('6. Eliminar producte');
    console.log('7. Sortir');

    return Number(prompt('Elija una opción'));
}

/**
 * Solicita los datos de un producto al usuario y lo añade al inventario.
 * @returns {string} Mensaje indicando si el producto se añadió correctamente o si hubo un error.
 */
function afegirProducte(){
    let nom = prompt('Nom del producte: ')?.trim() ?? '';
    let stock = Number(prompt('Stock del producte: ')?.trim() ?? '');
    let preu = Number(prompt('Preu del producte')?.trim() ?? '');

    if (nom === '') return 'El nom no pot estar buit';

    if (isNaN(stock) || isNaN(preu) || stock <= 0 | preu <= 0){
        return 'Stock o preu no vàlids';
    }

    noms.push(nom);
    stocks.push(stock);
    preus.push(preu);

    return 'Producte afegit correctament!';
}

/**
 * Genera una lista de todos los productos del inventario con su stock y precio.
 * @returns {string} Texto formateado con el inventario o un mensaje si está vacío.
 */
function mostrarInventari(){
    if (noms.length === 0) return 'Inventari buit';

    const llistatProductes = noms
        .map((nom, i) => `${i + 1}. ${nom} - Stock: ${stocks[i]} - Preu: ${preus[i]}€`)
        .join('\n');

    return `==== LListat de productes ===\n${llistatProductes}`;
}

/**
 * Busca un producto en el inventario por nombre.
 * @returns {string} Mensaje indicando si el producto fue encontrado o no.
 */
function buscarProducte(){
    if (noms.length === 0) return 'Inventari buit';

    let nomBuscat = prompt('Nom del producte a buscar: ')?.trim() ?? '';

    let producte = noms.find(
        nom => nom.toLowerCase() === nomBuscat.toLowerCase()
    );

    if (producte){
        return 'Producte trobat';
    }else{
        return 'Producte no trobat';
    }
}

/**
 * Devuelve los productos con stock inferior a 5.
 * @returns {string} Texto con los productos de stock bajo o un mensaje si no hay ninguno.
 */
function mostrarStockBaix(){
    if (noms.length === 0) return 'Inventari buit';

    const productesStockBaix = noms
        .filter((_, index) => stocks[index] < 5)
        .map(nom => `${nom}`)
        .join(`\n`);

    if (!productesStockBaix) return 'No hi ha productes amb stock baix';

    return `==== Productes amb stock baix ===\n${productesStockBaix}`;
}

/**
 * Aplica un descuento porcentual a todos los precios y devuelve el listado actualizado.
 * @returns {string} Texto con el inventario con precios descontados o un mensaje de error.
 */
function aplicarDescompte(){
    let percentatge = Number(prompt('Percentatge de descompte')?.trim() ?? '');

    if (isNaN(percentatge) || percentatge <= 0 || percentatge >= 100 || percentatge === ''){
        return 'Percentatge no vàlid!';
    }

    const preusDescompte = preus.map(preu => preu - (preu * percentatge / 100));

    const llistatDescompte = noms
        .map((nom, i) => `${i + 1}. ${nom} - Stock: ${stocks[i]} - Preu: ${preusDescompte[i]}€`)
        .join('\n');
    
    return `==== Llistat de productes amb descompte ====\n${llistatDescompte}`;
}

/**
 * Elimina un producto del inventario según la posición indicada por el usuario.
 * @returns {string} Mensaje indicando si el producto fue eliminado o si la posición no es válida.
 */
function eliminarProducte(){
    console.log(mostrarInventari());

    let posicio = Number(prompt('Posició del producte a eliminar')?.trim() ?? '');

    if (isNaN(posicio) || posicio === '') return 'Posició no vàlida!';

    let index = posicio - 1;

    if (index >= 0 && index < noms.length){
        noms.splice(index, 1);
        stocks.splice(index, 1);
        preus.splice(index, 1);

        return 'Producte eliminat!';
    }else{
        return 'Posició no vàlida!';
    }
}

/**
 * Bucle principal de la aplicación que muestra el menú y ejecuta la acción seleccionada.
 * @returns {boolean|undefined} Retorna false cuando el usuario decide salir, de lo contrario continúa la ejecución.
 */
function main(){
    let opcio, resultat;

    while (true){
        opcio = mostrarMenu();
        switch (opcio){
            case 1:
                console.log(afegirProducte());
                break;
            case 2:
                console.log(mostrarInventari());
                break;
            case 3:
                console.log(buscarProducte());
                break;
            case 4:
                console.log(mostrarStockBaix());
                break;
            case 5:
                console.log(aplicarDescompte());
                break;
            case 6:
                console.log(eliminarProducte());
                break;
            case 7:
                console.log('Sortint del programa...');
                return false;
            default:
                console.log('Opció no vàlida!');
        }
    }
}

main();