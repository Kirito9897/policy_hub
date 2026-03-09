import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CATEGORIES = [
    'Farming', 'Health', 'Education', 'Housing', 'Employment',
    'Insurance', 'Finance', 'Women & Child', 'Social Security', 'Food Security'
];

const STATES = [
    'All India', 'Andhra Pradesh', 'Maharashtra', 'Gujarat', 'Karnataka',
    'Tamil Nadu', 'Uttar Pradesh', 'Rajasthan', 'West Bengal', 'Bihar'
];

const MINISTRIES = [
    'Ministry of Agriculture', 'Ministry of Health', 'Ministry of Education',
    'Ministry of Rural Development', 'Ministry of Finance', 'Ministry of Women and Child Development'
];

const schemes = [];
let idCounter = 1;

for (const category of CATEGORIES) {
    for (let i = 1; i <= 26; i++) {
        schemes.push({
            id: `scheme_${idCounter++}`,
            name: `${category} Support Scheme ${i} - ${2024 + (i % 3)}`,
            description: `This is a comprehensive government initiative focused on enhancing ${category.toLowerCase()} across various demographics. It provides specialized benefits targeting inclusive growth and immediate financial or structural support.`,
            benefits: `Up to ₹${(i * 1500) % 50000 + 5000} financial assistance directly to bank account.`,
            category: category,
            state: STATES[i % STATES.length],
            minAge: 18 + (i % 5),
            maxAge: 60 - (i % 5),
            gender: i % 4 === 0 ? 'Female' : 'All',
            caste: i % 5 === 0 ? 'OBC' : (i % 7 === 0 ? 'SC/ST' : 'All'),
            ministry: MINISTRIES[i % MINISTRIES.length],
            applyLink: '#',
            documents: ['Aadhaar Card', 'Bank Passbook', 'Passport Photo', 'Income Certificate'],
            tags: [category.toLowerCase(), 'government', 'subsidy']
        });
    }
}

const outputPath = path.join(__dirname, 'src', 'data', 'schemes.json');
fs.writeFileSync(outputPath, JSON.stringify(schemes, null, 2));
console.log(`Successfully generated ${schemes.length} schemes into ${outputPath}`);
