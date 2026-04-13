// Datos hardcodeados de propiedades ficticias para la demo de Porto Seguro
// Cada propiedad tiene información verosímil de barrios de Montevideo, Uruguay

export type Propiedad = {
  id: number
  tipo: "Departamento" | "Casa" | "PH" | "Local"
  operacion: "Venta" | "Alquiler"
  titulo: string
  barrio: string
  precio: number
  moneda: "USD" | "UYU"
  m2: number
  ambientes: number
  dormitorios: number
  banos: number
  imagen: string
  destacada: boolean
  descripcion: string
}

export const propiedades: Propiedad[] = [
  {
    id: 1,
    tipo: "Departamento",
    operacion: "Venta",
    titulo: "Piso exclusivo con vista al mar en Pocitos",
    barrio: "Pocitos",
    precio: 285000,
    moneda: "USD",
    m2: 128,
    ambientes: 4,
    dormitorios: 3,
    banos: 2,
    imagen: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800&h=500",
    destacada: true,
    descripcion:
      "Espectacular departamento en planta alta con vista panorámica a la Rambla de Pocitos. Living-comedor de gran amplitud con balcón terraza de 15 m². Cocina totalmente equipada con mesada de granito. Suite principal con vestidor y baño en suite. Dos dormitorios adicionales con placard empotrado. Garage con baulera incluidos. Edificio con piscina, gimnasio y parrillero de uso común. Portería 24 horas.",
  },
  {
    id: 2,
    tipo: "Casa",
    operacion: "Venta",
    titulo: "Residencia con jardín y piscina en Carrasco",
    barrio: "Carrasco",
    precio: 520000,
    moneda: "USD",
    m2: 310,
    ambientes: 6,
    dormitorios: 4,
    banos: 3,
    imagen: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=500",
    destacada: true,
    descripcion:
      "Imponente residencia en una de las mejores cuadras de Carrasco. Terreno de 800 m² con jardín parquizado, piscina climatizada y quincho con asador. Planta baja: recepción, living con hogar a leña, comedor formal, cocina con isla, escritorio y toilette. Planta alta: suite principal con jacuzzi, tres dormitorios con baño. Garage doble techado. Alarma perimetral y cámaras de seguridad.",
  },
  {
    id: 3,
    tipo: "Departamento",
    operacion: "Alquiler",
    titulo: "Monoambiente moderno en Ciudad Vieja",
    barrio: "Ciudad Vieja",
    precio: 22000,
    moneda: "UYU",
    m2: 42,
    ambientes: 1,
    dormitorios: 1,
    banos: 1,
    imagen: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800&h=500",
    destacada: false,
    descripcion:
      "Monoambiente completamente reciclado en edificio patrimonial de Ciudad Vieja. Ambientes integrados con terminaciones de primera. Cocina americana con electrodomésticos incluidos. Baño completo con mampara de vidrio. Piso de madera restaurado. Ideal para jóvenes profesionales o inversión para alquiler turístico. A pasos de la Plaza Matriz y del Mercado del Puerto. Gastos comunes bajos.",
  },
  {
    id: 4,
    tipo: "PH",
    operacion: "Venta",
    titulo: "PH reciclado con terraza propia en Cordón",
    barrio: "Cordón",
    precio: 175000,
    moneda: "USD",
    m2: 95,
    ambientes: 3,
    dormitorios: 2,
    banos: 1,
    imagen: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800&h=500",
    destacada: false,
    descripcion:
      "PH independiente en planta alta totalmente reciclado a nuevo. Terraza propia de 30 m² con parrillero y lavadero. Living amplio con buena entrada de luz natural. Cocina con muebles bajo y sobre mesada. Dos dormitorios luminosos. Baño completo con bañera. Sin gastos comunes. Zona céntrica con excelente conectividad de transporte. A dos cuadras de la Universidad de la República.",
  },
  {
    id: 5,
    tipo: "Local",
    operacion: "Alquiler",
    titulo: "Local comercial sobre Av. 18 de Julio",
    barrio: "Centro",
    precio: 45000,
    moneda: "UYU",
    m2: 78,
    ambientes: 2,
    dormitorios: 0,
    banos: 1,
    imagen: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800&h=500",
    destacada: false,
    descripcion:
      "Local comercial a estrenar sobre Av. 18 de Julio con excelente visibilidad y alto tránsito peatonal. Planta libre de 60 m² + entrepiso de 18 m² ideal para oficina o depósito. Frente vidriado de 6 metros lineales. Instalación eléctrica trifásica. Baño con accesibilidad. Cierre metálico de doble traba. Ideal para gastronomía, retail o showroom. Contrato directo sin intermediarios.",
  },
  {
    id: 6,
    tipo: "Casa",
    operacion: "Alquiler",
    titulo: "Casa familiar con fondo verde en Punta Gorda",
    barrio: "Punta Gorda",
    precio: 58000,
    moneda: "UYU",
    m2: 180,
    ambientes: 5,
    dormitorios: 3,
    banos: 2,
    imagen: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800&h=500",
    destacada: true,
    descripcion:
      "Hermosa casa sobre calle arbolada en Punta Gorda. Living comedor con salida a jardín de 200 m² con parrillero y pérgola. Cocina con comedor diario. Tres dormitorios (uno en suite). Dos baños completos. Garaje para un auto. A seis cuadras de la Rambla. Barrio residencial tranquilo, ideal para familias. Disponible de forma inmediata. Se requiere garantía de alquiler.",
  },
]

// Barrios disponibles para el filtro
export const barrios = [...new Set(propiedades.map((p) => p.barrio))]

// Tipos disponibles para el filtro
export const tipos = [...new Set(propiedades.map((p) => p.tipo))]
