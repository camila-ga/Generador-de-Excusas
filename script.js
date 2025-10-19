
const sujeto = [
    'Mi oso panda', 'Las pastilla de la abuela', 'Un dron de cine', 'El fantasma de Canterville',
    'Mi abuela', 'Un repartidor de pizzas', 'El vecino de arriba', 'El gato naranja',
    'El historial de Google', 'Mi reloj de arena'
];

let accion = [
    'se tragó', 'desconectó', 'borró accidentalmente', 'lo confundió con un juguete y mordio',
    'envió por accidente', 'hizo una maldición sobre', 'puso música a todo volumen y exploto sobre',
    'lo pidio prestado y perdio', 'autodestruyó y destruyo', 'lo reemplazó con una foto de'
];

let objeto = [
    'mis apuntes de la universidad', 'el archivo de HTML', 'el proyecto final',
    'disco duro de repuesto', 'el despertador', 'la batería de mi celular',
    'el cable del cargador', 'el curriculum para la entrevista', 'el café con leche que prepare',
];

let lugar = [
    'justo antes de entrar al auto', 'mientras estaba en el gimnasio', 'durante una videollamada',
    'en el ascensor', 'bajo la lluvia de meteoritos', 'en el balcón a medianoche',
    'detrás del sillon', 'en el techo', 'dentro del microondas', 'en el cajón de las medias'
];

function elegirElementoAleatorio(array){
    const indiceAleatorio = Math.floor(Math.random() * array.length);
    return array[indiceAleatorio];
}

function generarExcusa (){
    const parteSujeto = elegirElementoAleatorio (sujeto);
    const parteAccion = elegirElementoAleatorio (accion);
    const parteObjeto = elegirElementoAleatorio (objeto);
    const parteLugar = elegirElementoAleatorio (lugar);

    const excusaDinamica = `${parteSujeto} ${parteAccion} ${parteObjeto} ${parteLugar}.`;
    document.getElementById('excusa-dinamica').textContent = excusaDinamica;
}

window.onload = generarExcusa;
