export type ShippingCompanyMethodPreset = {
  name: string;
  description: string;
  estimatedTime: string;
  price: string;
  notes: string;
};

export type ShippingCompanyCatalogItem = {
  id: string;
  name: string;
  logoUrl: string;
  brandColor: string;
  method: ShippingCompanyMethodPreset;
};

export const SHIPPING_COMPANIES: ShippingCompanyCatalogItem[] = [
  {
    id: 'servientrega',
    name: 'Servientrega',
    logoUrl: '/shipping-companies/servientrega.svg',
    brandColor: '#E30613',
    method: {
      name: 'Servientrega estándar',
      description: 'Envío nacional puerta a puerta',
      estimatedTime: '2-4 días hábiles',
      price: '12000',
      notes: 'Cobertura en principales ciudades',
    },
  },
  {
    id: 'coordinadora',
    name: 'Coordinadora',
    logoUrl: '/shipping-companies/coordinadora.svg',
    brandColor: '#F15A22',
    method: {
      name: 'Coordinadora nacional',
      description: 'Despacho a nivel nacional',
      estimatedTime: '2-5 días hábiles',
      price: '14000',
      notes: 'Incluye seguimiento SMS',
    },
  },
  {
    id: 'interrapidisimo',
    name: 'Interrapidisimo',
    logoUrl: '/shipping-companies/interrapidisimo.svg',
    brandColor: '#FFCC00',
    method: {
      name: 'Interrapidisimo express',
      description: 'Entrega acelerada',
      estimatedTime: '1-3 días hábiles',
      price: '18000',
      notes: 'Recomendado para pedidos urgentes',
    },
  },
  {
    id: 'mensajeria-local',
    name: 'Mensajería local',
    logoUrl: '/shipping-companies/mensajeria-local.svg',
    brandColor: '#475569',
    method: {
      name: 'Contraentrega Bogotá',
      description: 'Envío local con pago contra entrega',
      estimatedTime: '1-2 días hábiles',
      price: '8000',
      notes: 'Solo área metropolitana de Bogotá',
    },
  },
  {
    id: 'envia',
    name: 'Envia',
    logoUrl: '/shipping-companies/envia.svg',
    brandColor: '#0057A8',
    method: {
      name: 'Envia nacional',
      description: 'Envío nacional con rastreo',
      estimatedTime: '2-5 días hábiles',
      price: '13000',
      notes: 'Cobertura urbana y rural',
    },
  },
  {
    id: 'tcc',
    name: 'TCC',
    logoUrl: '/shipping-companies/tcc.svg',
    brandColor: '#007A3D',
    method: {
      name: 'TCC carga liviana',
      description: 'Transporte de paquetes a nivel nacional',
      estimatedTime: '3-6 días hábiles',
      price: '15000',
      notes: 'Ideal para volúmenes medianos',
    },
  },
  {
    id: 'deprisa',
    name: 'Deprisa',
    logoUrl: '/shipping-companies/deprisa.svg',
    brandColor: '#C8102E',
    method: {
      name: 'Deprisa express',
      description: 'Entrega rápida en principales ciudades',
      estimatedTime: '1-3 días hábiles',
      price: '17000',
      notes: 'Aliado de Avianca Cargo',
    },
  },
  {
    id: '472',
    name: '4-72',
    logoUrl: '/shipping-companies/472.svg',
    brandColor: '#0033A0',
    method: {
      name: '4-72 correo certificado',
      description: 'Servicio postal nacional',
      estimatedTime: '3-7 días hábiles',
      price: '9000',
      notes: 'Cobertura en cabeceras municipales',
    },
  },
];

export function findShippingCompany(name: string | null | undefined): ShippingCompanyCatalogItem | undefined {
  if (!name?.trim()) return undefined;
  const normalized = name.trim().toLowerCase();
  return SHIPPING_COMPANIES.find((company) => company.name.toLowerCase() === normalized);
}

export function getCompanyInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
