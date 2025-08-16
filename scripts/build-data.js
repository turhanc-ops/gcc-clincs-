
const fs = require('fs');
const path = require('path');
const Papa = require('papaparse');
const slugify = require('slugify');

const csvPath = path.join(__dirname, '..', 'data', 'clinics.csv');
const jsonPath = path.join(__dirname, '..', 'data', 'clinics.json');

const csv = fs.readFileSync(csvPath, 'utf8');
const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true });
const rows = parsed.data.map((r) => {
  const slug = slugify(r.name || '', { lower: true, strict: true });
  return {
    id: slug,
    name: r.name || '',
    category: r.category || '',
    city: 'Dubai',
    area: r.area || '',
    address: r.address || '',
    phone: (r.phone || '').replace(/\s+/g, ' '),
    website: r.website || '',
    google_rating: parseFloat(r.google_rating || '0') || 0,
    open_hours: r.open_hours || '',
    featured: String(r.featured).toLowerCase() === 'true',
    sponsored: String(r.sponsored).toLowerCase() === 'true',
    lat: parseFloat(r.lat || '0') || 0,
    lng: parseFloat(r.lng || '0') || 0,
  };
});

rows.sort((a,b) => {
  if (a.sponsored !== b.sponsored) return a.sponsored ? -1 : 1;
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  return b.google_rating - a.google_rating;
});

fs.writeFileSync(jsonPath, JSON.stringify(rows, null, 2));
console.log(`Wrote ${rows.length} clinics → ${jsonPath}`);
