import { HashService } from '@/infrastructure/services/hash.service';
import { prisma } from '@/persistence/prisma/config/prisma';
import {
  ClientGender,
  OrderStatus,
  PaymentMethod,
} from '@/persistence/prisma/generated/prisma/enums';

const ADMIN_PASSWORD = 'webmaster';
const SELLER_PASSWORD = 'vendedor123';
const IVA_RATE = 0.19;

async function wipeDatabase(): Promise<void> {
  console.log('Limpiando base de datos...');

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.shippingMethod.deleteMany();
  await prisma.client.deleteMany();

  await prisma.user.updateMany({
    data: { createdBy: null, updatedBy: null },
  });
  await prisma.role.updateMany({
    data: { createdBy: null, updatedBy: null },
  });

  await prisma.user.deleteMany();
  await prisma.role.deleteMany();
}

async function seed(): Promise<void> {
  console.log('Iniciando seed (Colombia)...');
  await wipeDatabase();

  const adminRole = await prisma.role.create({
    data: {
      name: 'administrador',
      description: 'Acceso completo al sistema',
      isSystemRole: true,
      isActive: true,
    },
  });

  const sellerRole = await prisma.role.create({
    data: {
      name: 'vendedor',
      description: 'Gestión de clientes, pedidos y catálogo',
      isSystemRole: false,
      isActive: true,
    },
  });

  const adminPasswordHash = await HashService.hash(ADMIN_PASSWORD);
  const admin = await prisma.user.create({
    data: {
      username: 'steven.cardona',
      email: 'stevencardona.2021@gmail.com',
      passwordHash: adminPasswordHash,
      document: '1007001234',
      fullName: 'Steven Cardona',
      cellphone: '+57 3001234567',
      roleId: adminRole.id,
      isSystemUser: true,
      isActive: true,
      mustChangePassword: false,
    },
  });

  await prisma.role.update({
    where: { id: adminRole.id },
    data: { createdBy: admin.id },
  });
  await prisma.role.update({
    where: { id: sellerRole.id },
    data: { createdBy: admin.id },
  });

  const sellerPasswordHash = await HashService.hash(SELLER_PASSWORD);
  const sellersData = [
    {
      username: 'maria.gomez',
      email: 'maria.gomez@orderflow.co',
      document: '1020304050',
      fullName: 'María Gómez',
      cellphone: '+57 3109876543',
    },
    {
      username: 'juan.rodriguez',
      email: 'juan.rodriguez@orderflow.co',
      document: '1030405060',
      fullName: 'Juan Rodríguez',
      cellphone: '+57 3118765432',
    },
    {
      username: 'ana.lopez',
      email: 'ana.lopez@orderflow.co',
      document: '1040506070',
      fullName: 'Ana López',
      cellphone: '+57 3127654321',
    },
    {
      username: 'carlos.ramirez',
      email: 'carlos.ramirez@orderflow.co',
      document: '1050607080',
      fullName: 'Carlos Ramírez',
      cellphone: '+57 3136543210',
    },
    {
      username: 'laura.martinez',
      email: 'laura.martinez@orderflow.co',
      document: '1060708090',
      fullName: 'Laura Martínez',
      cellphone: '+57 3145432109',
    },
    {
      username: 'diego.herrera',
      email: 'diego.herrera@orderflow.co',
      document: '1070809010',
      fullName: 'Diego Herrera',
      cellphone: '+57 3154321098',
    },
  ];

  const sellers = [];
  for (const seller of sellersData) {
    const created = await prisma.user.create({
      data: {
        ...seller,
        passwordHash: sellerPasswordHash,
        roleId: sellerRole.id,
        isSystemUser: false,
        isActive: true,
        mustChangePassword: false,
        createdBy: admin.id,
      },
    });
    sellers.push(created);
  }

  const categoriesData = [
    {
      name: 'Café y bebidas',
      description: 'Café colombiano, chocolate y bebidas tradicionales',
      color: '#6F4E37',
      icon: 'coffee',
    },
    {
      name: 'Despensa',
      description: 'Productos de la canasta familiar y dulces típicos',
      color: '#C4A35A',
      icon: 'basket',
    },
    {
      name: 'Ropa y moda',
      description: 'Prendas y accesorios de confección nacional',
      color: '#2E5A88',
      icon: 'shirt',
    },
    {
      name: 'Hogar',
      description: 'Artículos para el hogar y artesanías',
      color: '#8B5E3C',
      icon: 'home',
    },
    {
      name: 'Tecnología básica',
      description: 'Accesorios y electrónicos de uso diario',
      color: '#3D3D3D',
      icon: 'cpu',
    },
  ];

  const categories = [];
  for (const category of categoriesData) {
    const created = await prisma.category.create({
      data: {
        ...category,
        isActive: true,
        createdBy: admin.id,
      },
    });
    categories.push(created);
  }

  const [catCafe, catDespensa, catRopa, catHogar, catTec] = categories;

  const productsData = [
    {
      categoryId: catCafe.id,
      name: 'Café Huila Premium 500g',
      description: 'Café suave de origen Huila, tueste medio',
      sku: 'CAF-HUI-500',
      stock: 120,
      price: 28900,
      comparedPrice: 32000,
      weight: 0.5,
      isFragile: false,
    },
    {
      categoryId: catCafe.id,
      name: 'Café Nariño Excelso 250g',
      description: 'Grano excelso de Nariño, nota frutal',
      sku: 'CAF-NAR-250',
      stock: 90,
      price: 18900,
      comparedPrice: 21000,
      weight: 0.25,
      isFragile: false,
    },
    {
      categoryId: catCafe.id,
      name: 'Chocolate de mesa El Rey 500g',
      description: 'Chocolate tradicional para preparar en leche',
      sku: 'CHO-REY-500',
      stock: 150,
      price: 14500,
      weight: 0.5,
      isFragile: false,
    },
    {
      categoryId: catCafe.id,
      name: 'Agua de panela con limón 1L',
      description: 'Bebida lista a base de panela y limón',
      sku: 'BEB-PAN-1L',
      stock: 80,
      price: 6900,
      weight: 1.0,
      isFragile: false,
    },
    {
      categoryId: catDespensa.id,
      name: 'Panela pulverizada 1kg',
      description: 'Panela de caña cultivada en el Valle del Cauca',
      sku: 'DES-PAN-1KG',
      stock: 200,
      price: 8900,
      weight: 1.0,
      isFragile: false,
    },
    {
      categoryId: catDespensa.id,
      name: 'Arequipe Alpina 250g',
      description: 'Dulce de leche estilo colombiano',
      sku: 'DES-ARE-250',
      stock: 180,
      price: 7900,
      comparedPrice: 8500,
      weight: 0.25,
      isFragile: false,
    },
    {
      categoryId: catDespensa.id,
      name: 'Bocadillo veleño bandeja x24',
      description: 'Bocadillo guayaba tradicional de Vélez',
      sku: 'DES-BOC-24',
      stock: 100,
      price: 12900,
      weight: 0.6,
      isFragile: false,
    },
    {
      categoryId: catDespensa.id,
      name: 'Achiras del Huila 30 unidades',
      description: 'Galletas de achira horneadas',
      sku: 'DES-ACH-30',
      stock: 140,
      price: 9500,
      weight: 0.35,
      isFragile: false,
    },
    {
      categoryId: catRopa.id,
      name: 'Camiseta Polo Colombia M',
      description: 'Polo unisex con bandera tricolor',
      sku: 'ROP-POL-M',
      stock: 60,
      price: 45900,
      comparedPrice: 52900,
      weight: 0.3,
      isFragile: false,
    },
    {
      categoryId: catRopa.id,
      name: 'Ruanita pequeña de lanilla',
      description: 'Ruana artesanal tejida en Boyacá',
      sku: 'ROP-RUA-S',
      stock: 35,
      price: 89900,
      weight: 0.8,
      isFragile: false,
    },
    {
      categoryId: catRopa.id,
      name: 'Mochila Wayuu mediana',
      description: 'Mochila tejida a mano, diseños tradicionales',
      sku: 'ROP-WAY-M',
      stock: 45,
      price: 125000,
      comparedPrice: 145000,
      weight: 0.5,
      isFragile: false,
    },
    {
      categoryId: catHogar.id,
      name: 'Juego de totumas decorativas x3',
      description: 'Totumas barnizadas para cocina o decoración',
      sku: 'HOG-TOT-3',
      stock: 50,
      price: 34900,
      weight: 0.9,
      isFragile: true,
    },
    {
      categoryId: catHogar.id,
      name: 'Hamaca sencilla de fique',
      description: 'Hamaca artesanal de San Jacinto',
      sku: 'HOG-HAM-1',
      stock: 25,
      price: 159000,
      weight: 1.5,
      isFragile: false,
    },
    {
      categoryId: catHogar.id,
      name: 'Vajilla cerámica 4 puestos',
      description: 'Cerámica esmaltada estilo Ráquira',
      sku: 'HOG-VAJ-4',
      stock: 30,
      price: 98000,
      comparedPrice: 110000,
      weight: 2.2,
      isFragile: true,
    },
    {
      categoryId: catTec.id,
      name: 'Audífonos Bluetooth básicos',
      description: 'Inalámbricos con micrófono incluido',
      sku: 'TEC-AUD-BT',
      stock: 75,
      price: 54900,
      comparedPrice: 64900,
      weight: 0.2,
      isFragile: true,
    },
    {
      categoryId: catTec.id,
      name: 'Cargador USB-C 20W',
      description: 'Cargador rápido compatible con celulares',
      sku: 'TEC-CAR-20W',
      stock: 110,
      price: 29900,
      weight: 0.15,
      isFragile: false,
    },
    {
      categoryId: catTec.id,
      name: 'Power bank 10.000 mAh',
      description: 'Batería portátil con doble salida USB',
      sku: 'TEC-PB-10K',
      stock: 55,
      price: 79900,
      comparedPrice: 89900,
      weight: 0.35,
      isFragile: false,
    },
    {
      categoryId: catTec.id,
      name: 'Mouse inalámbrico ergonómico',
      description: 'Mouse óptico 2.4 GHz con receptor USB',
      sku: 'TEC-MOU-WL',
      stock: 70,
      price: 38900,
      weight: 0.12,
      isFragile: false,
    },
  ];

  const products = [];
  for (const product of productsData) {
    const created = await prisma.product.create({
      data: {
        ...product,
        isActive: true,
        createdBy: admin.id,
      },
    });
    products.push(created);
  }

  const shippingMethodsData = [
    {
      name: 'Servientrega estándar',
      description: 'Envío nacional puerta a puerta',
      estimatedTime: '2-4 días hábiles',
      price: 12000,
      shippingCompany: 'Servientrega',
      notes: 'Cobertura en principales ciudades',
    },
    {
      name: 'Coordinadora nacional',
      description: 'Despacho a nivel nacional',
      estimatedTime: '2-5 días hábiles',
      price: 14000,
      shippingCompany: 'Coordinadora',
      notes: 'Incluye seguimiento SMS',
    },
    {
      name: 'Interrapidisimo express',
      description: 'Entrega acelerada',
      estimatedTime: '1-3 días hábiles',
      price: 18000,
      shippingCompany: 'Interrapidisimo',
      notes: 'Recomendado para pedidos urgentes',
    },
    {
      name: 'Contraentrega Bogotá',
      description: 'Envío local con pago contra entrega',
      estimatedTime: '1-2 días hábiles',
      price: 8000,
      shippingCompany: 'Mensajería local',
      notes: 'Solo área metropolitana de Bogotá',
    },
  ];

  const shippingMethods = [];
  for (const method of shippingMethodsData) {
    const created = await prisma.shippingMethod.create({
      data: {
        ...method,
        isActive: true,
        createdBy: admin.id,
      },
    });
    shippingMethods.push(created);
  }

  const clientsData: Array<{
    fullName: string;
    document: string;
    cellphone: string;
    gender: ClientGender;
    email: string;
    city: string;
    howMeetUs: string;
  }> = [
    {
      fullName: 'Camila Restrepo',
      document: '52123456',
      cellphone: '+57 3001112233',
      gender: ClientGender.female,
      email: 'camila.restrepo@gmail.com',
      city: 'Bogotá',
      howMeetUs: 'Instagram',
    },
    {
      fullName: 'Andrés Mejía',
      document: '80123456',
      cellphone: '+57 3012223344',
      gender: ClientGender.male,
      email: 'andres.mejia@outlook.com',
      city: 'Medellín',
      howMeetUs: 'WhatsApp',
    },
    {
      fullName: 'Valentina Castro',
      document: '43210987',
      cellphone: '+57 3023334455',
      gender: ClientGender.female,
      email: 'valentina.castro@yahoo.com',
      city: 'Cali',
      howMeetUs: 'Referidos',
    },
    {
      fullName: 'Sebastián Ruiz',
      document: '1098765432',
      cellphone: '+57 3034445566',
      gender: ClientGender.male,
      email: 'sebastian.ruiz@hotmail.com',
      city: 'Barranquilla',
      howMeetUs: 'Facebook',
    },
    {
      fullName: 'Isabella Vargas',
      document: '1098123456',
      cellphone: '+57 3045556677',
      gender: ClientGender.female,
      email: 'isabella.vargas@gmail.com',
      city: 'Bucaramanga',
      howMeetUs: 'Instagram',
    },
    {
      fullName: 'Mateo Gómez',
      document: '1087654321',
      cellphone: '+57 3056667788',
      gender: ClientGender.male,
      email: 'mateo.gomez@gmail.com',
      city: 'Pereira',
      howMeetUs: 'WhatsApp',
    },
    {
      fullName: 'Sofía Hernández',
      document: '52345678',
      cellphone: '+57 3067778899',
      gender: ClientGender.female,
      email: 'sofia.hernandez@outlook.com',
      city: 'Manizales',
      howMeetUs: 'Tienda física',
    },
    {
      fullName: 'Nicolás Torres',
      document: '98765432',
      cellphone: '+57 3078889900',
      gender: ClientGender.male,
      email: 'nicolas.torres@gmail.com',
      city: 'Cartagena',
      howMeetUs: 'Google',
    },
    {
      fullName: 'Daniela Rojas',
      document: '52876543',
      cellphone: '+57 3089990011',
      gender: ClientGender.female,
      email: 'daniela.rojas@yahoo.com',
      city: 'Ibagué',
      howMeetUs: 'Referidos',
    },
    {
      fullName: 'Felipe Muñoz',
      document: '1012345678',
      cellphone: '+57 3090001122',
      gender: ClientGender.male,
      email: 'felipe.munoz@hotmail.com',
      city: 'Santa Marta',
      howMeetUs: 'Instagram',
    },
    {
      fullName: 'Juliana Peña',
      document: '52987654',
      cellphone: '+57 3101112233',
      gender: ClientGender.female,
      email: 'juliana.pena@gmail.com',
      city: 'Villavicencio',
      howMeetUs: 'WhatsApp',
    },
    {
      fullName: 'Santiago Ortiz',
      document: '1023456789',
      cellphone: '+57 3112223344',
      gender: ClientGender.male,
      email: 'santiago.ortiz@outlook.com',
      city: 'Cúcuta',
      howMeetUs: 'Facebook',
    },
    {
      fullName: 'Mariana Quintero',
      document: '52456789',
      cellphone: '+57 3123334455',
      gender: ClientGender.female,
      email: 'mariana.quintero@gmail.com',
      city: 'Armenia',
      howMeetUs: 'Referidos',
    },
    {
      fullName: 'Tomás Delgado',
      document: '1034567890',
      cellphone: '+57 3134445566',
      gender: ClientGender.male,
      email: 'tomas.delgado@gmail.com',
      city: 'Neiva',
      howMeetUs: 'Google',
    },
    {
      fullName: 'Lucía Bernal',
      document: '52567890',
      cellphone: '+57 3145556677',
      gender: ClientGender.prefer_not_to_say,
      email: 'lucia.bernal@hotmail.com',
      city: 'Pasto',
      howMeetUs: 'Instagram',
    },
  ];

  const clients = [];
  for (let i = 0; i < clientsData.length; i++) {
    const client = clientsData[i];
    const seller = sellers[i % sellers.length];
    const created = await prisma.client.create({
      data: {
        ...client,
        isActive: true,
        canRemarketing: true,
        createdBy: seller.id,
      },
    });
    clients.push(created);
  }

  const addressesByCity: Record<string, string[]> = {
    Bogotá: [
      'Calle 100 #15-20',
      'Carrera 7 #45-30',
      'Calle 72 #10-15 Apto 401',
      'Avenida Suba #120-50',
    ],
    Medellín: [
      'Carrera 43A #1-50',
      'Calle 10 #32-18 El Poblado',
      'Carrera 70 #52-20',
    ],
    Cali: ['Calle 5 #38-25', 'Avenida Roosevelt #26-40', 'Carrera 100 #15-80'],
    Barranquilla: ['Calle 72 #53-25', 'Carrera 46 #82-30'],
    Bucaramanga: ['Calle 36 #25-10', 'Carrera 33 #48-20'],
    Pereira: ['Calle 19 #8-15', 'Carrera 7 #24-30'],
    Manizales: ['Calle 23 #21-40'],
    Cartagena: ['Calle del Arsenal #8B-15', 'Avenida San Martín #5-20'],
    Ibagué: ['Carrera 5 #12-30'],
    'Santa Marta': ['Carrera 1 #18-40 Rodadero'],
    Villavicencio: ['Calle 38 #29-15'],
    Cúcuta: ['Avenida 0 #10-25'],
    Armenia: ['Calle 21 #14-10'],
    Neiva: ['Carrera 7 #8-20'],
    Pasto: ['Calle 18 #25-30'],
  };

  const statuses: OrderStatus[] = [
    OrderStatus.pending,
    OrderStatus.processing,
    OrderStatus.shipped,
    OrderStatus.delivered,
    OrderStatus.cancelled,
  ];
  const payments: PaymentMethod[] = [
    PaymentMethod.cash,
    PaymentMethod.bank_transfer,
    PaymentMethod.card,
    PaymentMethod.other,
  ];

  const orderCount = 28;
  let ordersCreated = 0;
  let itemsCreated = 0;

  for (let i = 0; i < orderCount; i++) {
    const client = clients[i % clients.length];
    const seller = sellers[i % sellers.length];
    const shipping = shippingMethods[i % shippingMethods.length];
    const status = statuses[i % statuses.length];
    const payment = payments[i % payments.length];

    const city = client.city ?? 'Bogotá';
    const cityAddresses = addressesByCity[city] ?? addressesByCity.Bogotá;
    const street = cityAddresses[i % cityAddresses.length];
    const itemCount = 1 + (i % 4);

    const lineItems: Array<{
      productId: string;
      quantity: number;
      unitPrice: number;
      totalPrice: number;
      observations: string | null;
    }> = [];

    let subtotal = 0;
    for (let j = 0; j < itemCount; j++) {
      const product = products[(i + j) % products.length];
      const quantity = 1 + ((i + j) % 3);
      const unitPrice = Number(product.price);
      const totalPrice = unitPrice * quantity;
      subtotal += totalPrice;
      lineItems.push({
        productId: product.id,
        quantity,
        unitPrice,
        totalPrice,
        observations: j === 0 && i % 5 === 0 ? 'Empaque de regalo' : null,
      });
    }

    const discountAmount = i % 7 === 0 ? Math.round(subtotal * 0.05) : 0;
    const taxable = subtotal - discountAmount;
    const taxAmount = Math.round(taxable * IVA_RATE);
    const totalPrice = taxable + taxAmount + Number(shipping.price);

    const orderNumber = `ORD-2026-${String(i + 1).padStart(4, '0')}`;
    const daysAgo = orderCount - i;
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);

    await prisma.order.create({
      data: {
        orderNumber,
        idempotencyKey: `seed-${orderNumber}-${Date.now()}-${i}`,
        clientId: client.id,
        shippingMethodId: shipping.id,
        shippingAddress: `${street}, ${city}`,
        shippingAddressDetails:
          i % 3 === 0 ? 'Portería / recibir en recepción' : null,
        paymentMethod: payment,
        status,
        subtotal,
        discountAmount,
        taxAmount,
        totalPrice,
        notes:
          status === OrderStatus.cancelled
            ? 'Pedido cancelado por el cliente'
            : i % 4 === 0
              ? 'Llamar antes de entregar'
              : null,
        createdBy: seller.id,
        createdAt,
        items: {
          create: lineItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
            observations: item.observations,
            createdBy: seller.id,
            createdAt,
          })),
        },
      },
    });

    ordersCreated += 1;
    itemsCreated += lineItems.length;
  }

  console.log('\nSeed completado:');
  console.log(`  Roles:            2`);
  console.log(`  Usuarios:         ${1 + sellers.length} (1 admin + ${sellers.length} vendedores)`);
  console.log(`  Categorías:       ${categories.length}`);
  console.log(`  Productos:        ${products.length}`);
  console.log(`  Métodos envío:    ${shippingMethods.length}`);
  console.log(`  Clientes:         ${clients.length}`);
  console.log(`  Órdenes:          ${ordersCreated}`);
  console.log(`  Ítems de orden:   ${itemsCreated}`);
  console.log('\nCredenciales:');
  console.log(`  Admin:     steven.cardona / ${ADMIN_PASSWORD}`);
  console.log(`  Vendedores (todos): ${SELLER_PASSWORD}`);
  console.log(
    `  Usuarios:   ${sellers.map((s) => s.username).join(', ')}`,
  );
}

seed()
  .catch((error) => {
    console.error('Error en seed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
