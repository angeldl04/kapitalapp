import type { Product, Posicion, TipoVehiculo, Uso } from '../types'
import roadFront from '../assets/tires/eurogrip-roadhound-delantera.webp'
import roadRear from '../assets/tires/eurogrip-roadhound-trasera.webp'
import protorqFront from '../assets/tires/eurogrip-protorq-extreme-delantera.webp'
import protorqRear from '../assets/tires/eurogrip-protorq-extreme-trasera.webp'
import remoraFront from '../assets/tires/eurogrip-remora-delantera.webp'
import remoraRear from '../assets/tires/eurogrip-remora-trasera.webp'
import sportorq from '../assets/tires/eurogrip-sportorq.webp'
import duraglide from '../assets/tires/eurogrip-duraglide-trasera.webp'
import att525 from '../assets/tires/eurogrip-att-525.webp'
import att230 from '../assets/tires/eurogrip-att-230.webp'
import att240 from '../assets/tires/eurogrip-att-240-delantera.webp'
import beeFront from '../assets/tires/eurogrip-bee-connect-delantera.webp'
import beeRear from '../assets/tires/eurogrip-bee-connect-trasera.webp'
import conta525 from '../assets/tires/eurogrip-conta-525.webp'
import camaras from '../assets/tires/eurogrip-camaras.webp'

type Size = { id: number; medida: string; especificacion?: string; proximamente?: boolean; nota?: string }
type ModelInfo = { modelo: string; descripcion: string; tipoVehiculo: TipoVehiculo[]; uso: Uso[]; categoria?: 'camara' }

function variants(info: ModelInfo, posicion: Posicion, imagen: string, sizes: Size[]): Product[] {
  return sizes.map((size) => ({
    ...info,
    ...size,
    marca: 'Eurogrip',
    posicion,
    imagen,
    imagenes: imagen ? [imagen] : [],
    precio: null,
  }))
}

const road: ModelInfo = {
  modelo: 'ROADHOUND',
  descripcion: 'Neumático de alto rendimiento y precisión. La gama incluye medidas radiales con correa de acero de grado cero, para todo tipo de clima.',
  tipoVehiculo: ['deportivo', 'touring', 'naked'],
  uso: ['deportivo', 'carretera', 'viaje'],
}
const protorq: ModelInfo = {
  modelo: 'PROTORQ EXTREME',
  descripcion: 'Neumático radial de pista y carretera, diseñado para ofrecer prestaciones deportivas en distintos climas.',
  tipoVehiculo: ['deportivo', 'naked'],
  uso: ['deportivo', 'carretera'],
}
const urban = (modelo: string, descripcion: string): ModelInfo => ({
  modelo,
  descripcion,
  tipoVehiculo: ['urbano'],
  uso: ['ciudad'],
})
const durable = 'Llanta urbana de alta durabilidad, diseñada para ofrecer rendimiento y economía en diferentes condiciones climáticas.'
const grip = 'Diseñada para brindar agarre y durabilidad en calles asfaltadas, para todo tipo de clima.'
const remora = urban('REMORA', durable)
const att230Info = urban('ATT 230', 'Diseñada con tecnología orientada a una mayor durabilidad y estabilidad en uso urbano y distintas condiciones climáticas.')
const bee: ModelInfo = {
  modelo: 'BEE CONNECT',
  descripcion: 'Llanta para scooter que ofrece agarre y confort en ciudad y carretera, especialmente en lluvia.',
  tipoVehiculo: ['scooter'],
  uso: ['ciudad', 'carretera'],
}
const conta: ModelInfo = {
  modelo: 'CONTA 525',
  descripcion: 'Llanta para scooter diseñada para brindar agarre y durabilidad en calles asfaltadas, para todo tipo de clima.',
  tipoVehiculo: ['scooter'],
  uso: ['ciudad'],
}
const wild: ModelInfo = {
  modelo: 'TRAILHOUND WILD',
  descripcion: 'Neumático 70/30 para conducción de aventura en grava, caminos empedrados, terracería y asfalto.',
  tipoVehiculo: ['doble-proposito', 'enduro'],
  uso: ['aventura', 'carretera', 'off-road'],
}
const tube: ModelInfo = {
  modelo: 'CÁMARAS DE AIRE',
  descripcion: 'Cámara de butilo para motocicleta, diseñada para un ajuste adecuado y retención de aire. Selecciona la medida compatible con tu llanta.',
  tipoVehiculo: [],
  uso: [],
  categoria: 'camara',
}

// Fuente: Foto.pdf, páginas 1–7. Las páginas 2 y 3 muestran la misma
// información; se registran una sola vez. No se incorporan otros tamaños.
// Las medidas anunciadas como próximas no implican existencia en inventario.
export const eurogripProducts: Product[] = [
  // Página 1
  ...variants(road, 'trasera', roadRear, [
    { id: 71, medida: '180-55-17R' },
    { id: 72, medida: '160-60-17R' },
    { id: 73, medida: '140-70-17' },
    { id: 74, medida: '130-70-17' },
  ]),
  ...variants(road, 'delantera', roadFront, [
    { id: 75, medida: '120-70-17R' },
    { id: 76, medida: '110-70-17' },
    { id: 77, medida: '100-80-17' },
  ]),
  ...variants(protorq, 'trasera', protorqRear, [{ id: 78, medida: '150-60-17', especificacion: 'Radial' }]),
  ...variants(protorq, 'delantera', protorqFront, [{ id: 79, medida: '110-70-17', especificacion: 'Radial' }]),
  // Páginas 2 y 3
  ...variants(remora, 'trasera', remoraRear, [
    { id: 80, medida: '130-70-17' },
    { id: 81, medida: '120-70-17' },
  ]),
  ...variants(remora, 'delantera', remoraFront, [
    { id: 82, medida: '110-80-17' },
    { id: 83, medida: '90-90-17' },
  ]),
  ...variants(urban('SPORTORQ', grip), 'trasera', sportorq, [{ id: 84, medida: '120-80-17' }]),
  ...variants(urban('DURAGLIDE', durable), 'trasera', duraglide, [{ id: 85, medida: '140-70-17' }]),
  ...variants(urban('ATT 525', 'Diseñada para un rendimiento seguro en condiciones urbanas y una larga durabilidad.'), 'delantera', att525, [{ id: 86, medida: '2.75-18' }]),
  // Página 4
  ...variants(att230Info, 'delantera', att230, [{ id: 87, medida: '100-80-17' }]),
  ...variants(att230Info, 'trasera', att230, [{ id: 88, medida: '90-90-18' }]),
  ...variants(urban('ATT 240', grip), 'delantera', att240, [{ id: 89, medida: '90-90-17' }]),
  // Página 5: se respetan las dos columnas de medidas de Bee Connect.
  ...variants(bee, 'trasera', beeRear, [{ id: 90, medida: '130-70-12' }]),
  ...variants(bee, 'delantera', beeFront, [
    { id: 91, medida: '90-90-12' },
    { id: 92, medida: '3.50-10' },
  ]),
  ...variants(conta, 'por-confirmar', conta525, [{
    id: 93, medida: '120-70-12',
    nota: 'La posición no aparece indicada en el catálogo. Confirma la compatibilidad antes de comprar.',
  }]),
  // Página 6: cámaras, no llantas; la foto se tomó del catálogo.
  ...variants(tube, 'por-medida', camaras, [
    { id: 94, medida: '3.00-18' },
    { id: 95, medida: '2.75-3.00/17' },
  ]),
  // Página 7: el ZIP no incluye una foto identificada de Trailhound Wild.
  ...variants(wild, 'trasera', '', [
    { id: 96, medida: '150-70-17R', especificacion: '69V TL' },
    { id: 97, medida: '150-70-18R', especificacion: '70V TL' },
    { id: 100, medida: '170-60-17R', especificacion: 'M/C 72V TL', proximamente: true },
  ]),
  ...variants(wild, 'delantera', '', [
    { id: 98, medida: '110-80-19R', especificacion: '59V TL' },
    { id: 99, medida: '90-90-21', especificacion: '54V TL' },
    { id: 101, medida: '100-90-19', especificacion: '57V TL', proximamente: true },
  ]),
  ...variants(wild, 'por-confirmar', '', [{
    id: 102, medida: '120-70-19R', especificacion: 'M/C 60V TL', proximamente: true,
    nota: 'El catálogo impreso indica trasera; otras fichas indican delantera. Confirma la posición con el proveedor antes de comprar.',
  }]),
]
