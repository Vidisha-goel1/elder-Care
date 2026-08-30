const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DB_FILE = path.join(__dirname, 'db.json');

// --- Initial Data Generation (if DB doesn't exist) ---
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomChoice = (arr) => arr[randomInt(0, arr.length - 1)];

const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
const productImages = ['/images/products/pills.jpg', '/images/products/kit.jpg', '/images/products/syrup.jpg', '/images/products/bandage.jpg', '/images/products/cream.jpg'];
const productNames = ['Paracetamol 500mg', 'Vitamin C 1000mg', 'First Aid Kit Advanced', 'Cough Syrup 200ml', 'Muscle Relief Cream', 'Digital Thermometer', 'Blood Pressure Monitor', 'Antiseptic Liquid', 'Adhesive Bandages', 'Pain Relief Spray'];

const generateInitialData = () => {
  let residents = Array.from({ length: 100 }).map((_, i) => ({
    id: `R${String(i + 1).padStart(3, '0')}`,
    name: `${randomChoice(firstNames)} ${randomChoice(lastNames)}`,
    age: randomInt(65, 95),
    gender: randomChoice(['Male', 'Female']),
    room: `${randomInt(1, 5)}0${randomInt(1, 9)}${randomChoice(['A', 'B'])}`,
    admissionDate: `202${randomInt(0, 3)}-0${randomInt(1, 9)}-1${randomInt(0, 5)}`,
    bloodGroup: randomChoice(['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']),
    allergies: randomChoice([['None'], ['Penicillin'], ['Peanuts', 'Dairy'], ['Sulfa Drugs']]),
    emergencyContact: {
      name: `${randomChoice(firstNames)} ${randomChoice(lastNames)}`,
      relation: randomChoice(['Son', 'Daughter', 'Spouse', 'Sibling']),
      phone: `+1 (555) ${randomInt(100, 999)}-${randomInt(1000, 9999)}`
    },
    medicalConditions: randomChoice([['Hypertension'], ['Type 2 Diabetes', 'Arthritis'], ['Osteoporosis'], ['Mild Dementia']])
  }));

  let medicines = Array.from({ length: 100 }).map((_, i) => ({
    id: `M${String(i + 1).padStart(3, '0')}`,
    residentId: randomChoice(residents).id,
    medicineName: randomChoice(['Amlodipine', 'Ibuprofen', 'Metformin', 'Alendronate', 'Lisinopril', 'Atorvastatin', 'Levothyroxine']),
    dosage: `${randomInt(5, 100)}mg`,
    frequency: randomChoice(['Once daily', 'Twice daily', 'As needed', 'Once weekly']),
    time: randomChoice(['Morning', 'Afternoon', 'Evening', 'Night', 'Morning/Evening']),
    instructions: randomChoice(['Take after meals', 'Take on empty stomach', 'Take with water', 'None'])
  }));

  let healthRecords = Array.from({ length: 100 }).map((_, i) => ({
    id: `H${String(i + 1).padStart(3, '0')}`,
    residentId: randomChoice(residents).id,
    date: `2024-${String(randomInt(1, 12)).padStart(2, '0')}-${String(randomInt(1, 28)).padStart(2, '0')}`,
    bloodPressure: `${randomInt(110, 150)}/${randomInt(70, 95)}`,
    sugarLevel: `${randomInt(90, 160)}`,
    heartRate: `${randomInt(60, 100)}`,
    weight: `${randomInt(55, 90)}kg`,
    notes: randomChoice(['Routine checkup. All normal.', 'Slightly elevated BP.', 'Advised dietary changes.', 'Patient reported fatigue.']),
    doctorVisits: randomChoice(['Dr. Smith - General', 'Dr. Jones - Cardiology', 'Dr. Adams - Endocrinology', 'None recently'])
  }));

  let volunteers = Array.from({ length: 100 }).map((_, i) => ({
    id: `V${String(i + 1).padStart(3, '0')}`,
    name: `${randomChoice(firstNames)} ${randomChoice(lastNames)}`,
    phone: `+1 (555) ${randomInt(100, 999)}-${randomInt(1000, 9999)}`,
    email: `volunteer${i}@example.com`,
    role: randomChoice(['Coordinator', 'Companion', 'Medical Assistant', 'Event Helper']),
    availability: randomChoice([['Mon', 'Wed'], ['Tue', 'Thu'], ['Sat', 'Sun'], ['Fri']]),
    status: randomChoice(['Active', 'Active', 'Active', 'Inactive']),
    skills: randomChoice([['First Aid'], ['Reading', 'Counseling'], ['Event Planning'], ['CPR', 'Driving']]),
    assignedActivity: randomChoice(['Morning Yoga', 'Art Therapy', 'Reading Group', 'None']),
    volunteerHours: randomInt(10, 500)
  }));

  let activities = Array.from({ length: 100 }).map((_, i) => ({
    id: `A${String(i + 1).padStart(3, '0')}`,
    title: randomChoice(['Morning Yoga', 'Art Therapy', 'Free Eye Checkup Camp', 'Bingo Night', 'Gardening', 'Music Therapy']),
    date: `2024-11-${String(randomInt(1, 30)).padStart(2, '0')}`,
    time: `${String(randomInt(8, 18)).padStart(2, '0')}:00`,
    location: randomChoice(['Main Hall', 'Craft Room', 'Medical Wing', 'Garden', 'Lounge Area']),
    organizer: `${randomChoice(firstNames)} ${randomChoice(lastNames)}`,
    description: 'A wonderful activity for all residents to join and enjoy.',
    category: randomChoice(['Health & Fitness', 'Recreation', 'Medical Camp', 'Social'])
  }));

  let donations = Array.from({ length: 100 }).map((_, i) => {
    const goalAmount = randomInt(500, 10000);
    return {
      id: `D${String(i + 1).padStart(3, '0')}`,
      type: randomChoice(['Financial', 'Medicines', 'Clothes', 'Food']),
      campaignName: `Campaign ${i + 1} - ${randomChoice(['Winter Relief', 'Medical Fund', 'Food Drive', 'Infrastructure'])}`,
      raised: randomInt(0, goalAmount),
      goal: goalAmount,
      description: 'Help us reach our goal to support the elderly residents.'
    };
  });

  let visitors = Array.from({ length: 100 }).map((_, i) => {
    const hourIn = randomInt(8, 18);
    const hourOut = hourIn + randomInt(1, 4);
    return {
      id: `VS${String(i + 1).padStart(3, '0')}`,
      name: `${randomChoice(firstNames)} ${randomChoice(lastNames)}`,
      purpose: randomChoice(['Family Visit', 'Maintenance', 'Delivery', 'Consultation']),
      visitingResident: randomChoice(residents).name,
      date: `2024-11-${String(randomInt(1, 30)).padStart(2, '0')}`,
      timeIn: `${String(hourIn).padStart(2, '0')}:00`,
      timeOut: hourOut > 20 ? null : `${String(hourOut).padStart(2, '0')}:30`,
      status: hourOut > 20 ? 'In Facility' : 'Checked Out'
    };
  });

  let products = Array.from({ length: 50 }).map((_, i) => ({
    id: `P${String(i + 1).padStart(3, '0')}`,
    name: randomChoice(productNames),
    category: randomChoice(['Pain Relief', 'Vitamins', 'First Aid', 'Equipment', 'Daily Care']),
    price: randomInt(5, 120),
    stock: randomInt(0, 50),
    image: randomChoice(productImages),
    description: 'Essential medicinal product for resident health care.'
  }));

  return { residents, medicines, healthRecords, volunteers, activities, donations, visitors, products };
};

// Initialize DB
let db = {};
if (fs.existsSync(DB_FILE)) {
  db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
} else {
  db = generateInitialData();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

const saveDb = () => {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
};

// --- Universal API Routes ---
app.get('/api/status', (req, res) => res.json({ status: 'API running', persistent: true }));

app.get('/api/:collection', (req, res) => {
  const collection = req.params.collection;
  if (!db[collection]) return res.status(404).send('Collection not found');
  res.json(db[collection]);
});

app.post('/api/:collection', (req, res) => {
  const collection = req.params.collection;
  if (!db[collection]) return res.status(404).send('Collection not found');
  
  // Use prefix for IDs based on collection name (e.g. 'residents' -> 'R')
  const prefix = collection.charAt(0).toUpperCase();
  const newId = req.body.id || `${prefix}${String(db[collection].length + 1).padStart(3, '0')}`;
  
  const newItem = { id: newId, ...req.body };
  db[collection].push(newItem);
  saveDb();
  res.status(201).json(newItem);
});

app.put('/api/:collection/:id', (req, res) => {
  const collection = req.params.collection;
  if (!db[collection]) return res.status(404).send('Collection not found');
  
  const index = db[collection].findIndex(item => item.id === req.params.id);
  if (index > -1) {
    db[collection][index] = { ...db[collection][index], ...req.body };
    saveDb();
    res.json(db[collection][index]);
  } else {
    res.status(404).send('Item not found');
  }
});

app.delete('/api/:collection/:id', (req, res) => {
  const collection = req.params.collection;
  if (!db[collection]) return res.status(404).send('Collection not found');
  
  const initialLength = db[collection].length;
  db[collection] = db[collection].filter(item => item.id !== req.params.id);
  
  if (db[collection].length < initialLength) {
    saveDb();
    res.status(204).send();
  } else {
    res.status(404).send('Item not found');
  }
});

app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT} with Persistent Database`));
