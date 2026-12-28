require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const nodemailer = require('nodemailer');
const { companyInfo, categories, products } = require('./data/products');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL
      ? process.env.FRONTEND_URL.split(',').map((s) => s.trim())
      : ['http://localhost:3000', 'http://127.0.0.1:3000'],
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// In-memory inquiry log (no database required per architecture spec)
const inquiryLog = [];

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'RANSONZ GLOBAL L.L.C-FZ API',
    timestamp: new Date().toISOString(),
    categoriesCount: categories.length,
    productsCount: products.length,
  });
});

// Company profile
app.get('/api/company', (req, res) => {
  res.json({
    success: true,
    data: companyInfo,
  });
});

// All 9 categories with live product counts
app.get('/api/categories', (req, res) => {
  const enriched = categories.map((cat) => ({
    ...cat,
    productCount: products.filter((p) => p.categorySlug === cat.slug).length,
  }));

  res.json({
    success: true,
    count: enriched.length,
    data: enriched,
  });
});

// Products listing with filtering & search
app.get('/api/products', (req, res) => {
  const { category, search, featured, certification, limit } = req.query;

  let filtered = [...products];

  if (category && category !== 'all') {
    filtered = filtered.filter(
      (p) => p.categorySlug.toLowerCase() === String(category).toLowerCase()
    );
  }

  if (featured === 'true') {
    filtered = filtered.filter((p) => p.featured);
  }

  if (certification) {
    const certQuery = String(certification).toLowerCase();
    filtered = filtered.filter((p) =>
      p.certifications.some((c) => c.toLowerCase().includes(certQuery))
    );
  }

  if (search && String(search).trim().length > 0) {
    const q = String(search).trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q)) ||
        p.certifications.some((c) => c.toLowerCase().includes(q))
    );
  }

  if (limit && !Number.isNaN(Number(limit))) {
    filtered = filtered.slice(0, Number(limit));
  }

  res.json({
    success: true,
    count: filtered.length,
    data: filtered,
  });
});

// Single product by slug + related products
app.get('/api/products/:slug', (req, res) => {
  const { slug } = req.params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return res.status(404).json({
      success: false,
      error: 'Product not found',
    });
  }

  const related = products
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, 4);

  res.json({
    success: true,
    data: product,
    related,
  });
});

// B2B Quote & Product Inquiry endpoint
app.post('/api/inquiry', async (req, res) => {
  try {
    const {
      name,
      company,
      email,
      phone,
      productName,
      productSku,
      quantity,
      projectLocation,
      message,
      inquiryType,
    } = req.body || {};

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        error: 'Please provide your name, email address, and phone/WhatsApp number.',
      });
    }

    const referenceId = `RG-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      referenceId,
      receivedAt: new Date().toISOString(),
      inquiryType: inquiryType || 'Product Quote Request',
      name: String(name).trim(),
      company: company ? String(company).trim() : 'Not specified',
      email: String(email).trim(),
      phone: String(phone).trim(),
      productName: productName ? String(productName).trim() : 'General Inquiry',
      productSku: productSku ? String(productSku).trim() : 'N/A',
      quantity: quantity ? String(quantity).trim() : 'TBD',
      projectLocation: projectLocation ? String(projectLocation).trim() : 'UAE / GCC',
      message: message ? String(message).trim() : '',
    };

    inquiryLog.unshift(record);
    if (inquiryLog.length > 200) inquiryLog.pop();

    let emailDispatched = false;

    // Dispatch via Nodemailer if SMTP credentials are configured
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_HOST !== 'smtp.example.com') {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"RANSONZ GLOBAL Portal" <${process.env.SMTP_USER}>`,
        to: process.env.INQUIRY_TO_EMAIL || companyInfo.email,
        replyTo: record.email,
        subject: `[${record.referenceId}] ${record.inquiryType} - ${record.productName}`,
        text: [
          `Reference: ${record.referenceId}`,
          `Type: ${record.inquiryType}`,
          `Name: ${record.name}`,
          `Company: ${record.company}`,
          `Email: ${record.email}`,
          `Phone/WhatsApp: ${record.phone}`,
          `Product: ${record.productName} (${record.productSku})`,
          `Quantity: ${record.quantity}`,
          `Location: ${record.projectLocation}`,
          `Message:\n${record.message}`,
        ].join('\n'),
      });
      emailDispatched = true;
    }

    console.log(`[INQUIRY ${referenceId}] ${record.name} (${record.company}) -> ${record.productName}`);

    res.status(201).json({
      success: true,
      message: 'Your inquiry has been received by RANSONZ GLOBAL L.L.C-FZ. Our engineering sales team will respond shortly.',
      data: {
        referenceId,
        emailDispatched,
        receivedAt: record.receivedAt,
      },
    });
  } catch (err) {
    console.error('Inquiry submission error:', err);
    res.status(500).json({
      success: false,
      error: 'Unable to process inquiry right now. Please contact us directly via WhatsApp or info@ransonzglobal.ae.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`RANSONZ GLOBAL L.L.C-FZ API server running on http://localhost:${PORT}`);
});
