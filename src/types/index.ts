export type Posicion = 'delantera' | 'trasera' | 'ambas' | 'por-confirmar' | 'por-medida'
export type Page =
  | 'home'
  | 'catalog'
  | 'product'
  | 'brands'
  | 'size-finder'
  | 'contact'

export type Uso =
  | 'ciudad'
  | 'deportivo'
  | 'carretera'
  | 'aventura'
  | 'off-road'
  | 'competencia'
  | 'viaje'
  

export type TipoVehiculo =
  | 'urbano'
  | 'scooter'
  | 'deportivo'
  | 'naked'
  | 'touring'
  | 'enduro'
  | 'doble-proposito'
  | 'cruiser'
  | 'off-road'

export type Disponibilidad =
  | 'disponible'
  | 'pocas-unidades'
  | 'agotado'
  | 'bajo-pedido'

export interface Product {
  id: number
  marca: string
  modelo: string
  imagen: string
  imagenes: string[]
  medida: string
  tipoVehiculo: TipoVehiculo[]
  uso: Uso[]
  descripcion: string
  precio: number | null
  posicion: Posicion
  categoria?: 'camara'
  especificacion?: string
  proximamente?: boolean
  nota?: string
}

export interface Brand {
  id: string
  nombre: string
  pais: string
  descripcion: string
}

export interface NavOpts {
  product?: Product
  brand?: string
  query?: string
  size?: string
}

export type NavigateFn = (
  page: Page,
  opts?: NavOpts
) => void