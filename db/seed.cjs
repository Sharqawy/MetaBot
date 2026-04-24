const mysql = require('mysql2/promise');

const url = process.env.DATABASE_URL;

async function seed() {
  const conn = await mysql.createConnection({
    uri: url,
    ssl: { rejectUnauthorized: false },
    connectTimeout: 10000,
  });

  console.log('Connected to DB');

  // Check if table exists
  try {
    const [existing] = await conn.query('SELECT COUNT(*) as count FROM products');
    if (existing[0].count > 0) {
      console.log('Products already seeded, skipping...');
      await conn.end();
      return;
    }
  } catch (e) {
    console.log('Products table may not exist yet, creating...');
  }

  // Create table if not exists
  await conn.query(`
    CREATE TABLE IF NOT EXISTS products (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name_en VARCHAR(255) NOT NULL,
      name_ar VARCHAR(255) NOT NULL,
      slug VARCHAR(255) NOT NULL UNIQUE,
      description_en TEXT,
      description_ar TEXT,
      price DECIMAL(10,2) NOT NULL,
      currency VARCHAR(3) NOT NULL DEFAULT 'SAR',
      image VARCHAR(500),
      category VARCHAR(100),
      featured BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      product_id BIGINT UNSIGNED NOT NULL,
      customer_name VARCHAR(255) NOT NULL,
      customer_email VARCHAR(255) NOT NULL,
      customer_phone VARCHAR(50),
      company VARCHAR(255),
      amount DECIMAL(10,2) NOT NULL,
      currency VARCHAR(3) NOT NULL,
      stripe_session_id VARCHAR(255),
      status VARCHAR(50) NOT NULL DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const productsData = [
    { name_en: 'Reception Robot', name_ar: 'روبوت الاستقبال', slug: 'reception-robot', description_en: 'AI-powered humanoid receptionist with natural language processing, facial recognition, and multi-language support. Perfect for hotels, government offices, and corporate headquarters.', description_ar: 'روبوت استقبال بشري مدعوم بالذكاء الاصطناعي مع معالجة اللغة الطبيعية والتعرف على الوجوه ودعم متعدد اللغات. مثالي للفنادق والمكاتب الحكومية والمقرات الرئيسية.', price: '75000.00', currency: 'SAR', image: '/images/product-reception.jpg', category: 'service', featured: 1 },
    { name_en: 'Security Patrol Robot', name_ar: 'روبوت الدورية الأمنية', slug: 'security-patrol-robot', description_en: 'Autonomous 24/7 security patrol with real-time threat detection, thermal imaging, and instant alert systems. Ideal for airports, industrial facilities, and critical infrastructure.', description_ar: 'دورية أمنية مستقلة على مدار 24/7 مع كشف التهديدات في الوقت الفعلي والتصوير الحراري وأنظمة الإنذار الفورية. مثالي للمطارات والمنشآت الصناعية والبنية التحتية الحيوية.', price: '95000.00', currency: 'SAR', image: '/images/product-security.jpg', category: 'security', featured: 1 },
    { name_en: 'Warehouse Robot', name_ar: 'روبوت المستودع', slug: 'warehouse-robot', description_en: 'Autonomous mobile robot for inventory management, order fulfillment, and logistics optimization. Integrates seamlessly with existing warehouse management systems.', description_ar: 'روبوت جوّال مستقل لإدارة المخزون وإتمام الطلبات وتحسين اللوجستيات. يتكامل بسلاسة مع أنظمة إدارة المستودعات الموجودة.', price: '45000.00', currency: 'SAR', image: '/images/product-warehouse.jpg', category: 'logistics', featured: 1 },
    { name_en: 'Medical Assistant Robot', name_ar: 'روبوت المساعد الطبي', slug: 'medical-assistant-robot', description_en: 'Specialized healthcare robot for patient transport, medication delivery, specimen handling, and remote consultation support. Designed to meet strict medical hygiene standards.', description_ar: 'روبوت صحي متخصص لنقل المرضى وتوصيل الأدوية ومعالجة العينات ودعم الاستشارة عن بُعد. مصمم ليتوافق مع معايير النظافة الطبية الصارمة.', price: '85000.00', currency: 'SAR', image: '/images/case-hospital.jpg', category: 'healthcare', featured: 1 },
    { name_en: 'Government Service Robot', name_ar: 'روبوت خدمة الحكومة', slug: 'government-service-robot', description_en: 'Purpose-built for government offices and public service centers. Handles citizen inquiries, document processing, appointment scheduling, and service navigation with full Arabic and English support.', description_ar: 'مصمم خصيصاً للمكاتب الحكومية ومراكز الخدمة العامة. يتعامل مع استفسارات المواطنين ومعالجة المستندات وجدولة المواعيد والتنقل في الخدمة بدعم كامل للعربية والإنجليزية.', price: '68000.00', currency: 'SAR', image: '/images/industry-government.jpg', category: 'government', featured: 0 },
    { name_en: 'Custom Industrial Robot', name_ar: 'روبوت صناعي مخصص', slug: 'custom-industrial-robot', description_en: 'Fully customized robotic solutions designed and built to your exact specifications. From hazardous environment exploration to precision manufacturing tasks.', description_ar: 'حلول روبوتية مخصصة بالكامل مصممة ومبنية حسب مواصفاتك الدقيقة. من استكشاف البيئات الخطرة إلى مهام التصنيع الدقيقة.', price: '150000.00', currency: 'SAR', image: '/images/solution-industrial.jpg', category: 'industrial', featured: 0 },
  ];

  for (const p of productsData) {
    await conn.query(
      'INSERT IGNORE INTO products (name_en, name_ar, slug, description_en, description_ar, price, currency, image, category, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [p.name_en, p.name_ar, p.slug, p.description_en, p.description_ar, p.price, p.currency, p.image, p.category, p.featured]
    );
  }

  console.log('Seeded 6 products successfully!');
  await conn.end();
}

seed().catch((e) => { console.error(e); process.exit(1); });
