export const residents = [
  {
    id: 'R001',
    name: 'Eleanor Vance',
    age: 82,
    gender: 'Female',
    room: '101A',
    admissionDate: '2023-01-15',
    bloodGroup: 'O+',
    allergies: ['Penicillin', 'Peanuts'],
    emergencyContact: {
      name: 'John Vance',
      relation: 'Son',
      phone: '+1 (555) 123-4567'
    },
    medicalConditions: ['Hypertension', 'Arthritis']
  },
  {
    id: 'R002',
    name: 'Robert Miller',
    age: 78,
    gender: 'Male',
    room: '102B',
    admissionDate: '2023-06-20',
    bloodGroup: 'A-',
    allergies: ['None'],
    emergencyContact: {
      name: 'Sarah Miller',
      relation: 'Daughter',
      phone: '+1 (555) 987-6543'
    },
    medicalConditions: ['Type 2 Diabetes', 'Mild Dementia']
  },
  {
    id: 'R003',
    name: 'Margaret Atwood',
    age: 85,
    gender: 'Female',
    room: '201A',
    admissionDate: '2022-11-10',
    bloodGroup: 'B+',
    allergies: ['Sulfa Drugs'],
    emergencyContact: {
      name: 'Michael Atwood',
      relation: 'Son',
      phone: '+1 (555) 345-6789'
    },
    medicalConditions: ['Osteoporosis']
  }
];

export const medicines = [
  {
    id: 'M001',
    residentId: 'R001',
    medicineName: 'Amlodipine',
    dosage: '5mg',
    frequency: 'Once daily',
    time: 'Morning',
    instructions: 'Take after breakfast'
  },
  {
    id: 'M002',
    residentId: 'R001',
    medicineName: 'Ibuprofen',
    dosage: '400mg',
    frequency: 'As needed',
    time: 'Anytime',
    instructions: 'Take with food for joint pain'
  },
  {
    id: 'M003',
    residentId: 'R002',
    medicineName: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    time: 'Morning/Evening',
    instructions: 'Take with meals'
  },
  {
    id: 'M004',
    residentId: 'R003',
    medicineName: 'Alendronate',
    dosage: '70mg',
    frequency: 'Once weekly',
    time: 'Morning',
    instructions: 'Take on empty stomach, stay upright for 30 mins'
  }
];

export const healthRecords = [
  {
    id: 'H001',
    residentId: 'R001',
    date: '2024-10-15',
    bloodPressure: '130/85',
    sugarLevel: '105',
    heartRate: '72',
    weight: '62kg',
    notes: 'Routine checkup. BP is well managed.'
  },
  {
    id: 'H002',
    residentId: 'R002',
    date: '2024-10-15',
    bloodPressure: '120/80',
    sugarLevel: '145',
    heartRate: '80',
    weight: '75kg',
    notes: 'Sugar levels slightly elevated. Advised dietary changes.'
  }
];

export const volunteers = [
  {
    id: 'V001',
    name: 'Emily Chen',
    phone: '+1 (555) 111-2222',
    email: 'emily.chen@example.com',
    role: 'Activity Coordinator',
    availability: ['Monday', 'Wednesday', 'Friday'],
    status: 'Active'
  },
  {
    id: 'V002',
    name: 'David Smith',
    phone: '+1 (555) 333-4444',
    email: 'david.smith@example.com',
    role: 'Companion/Reader',
    availability: ['Tuesday', 'Thursday'],
    status: 'Active'
  },
  {
    id: 'V003',
    name: 'Jessica Brown',
    phone: '+1 (555) 555-6666',
    email: 'jessica.b@example.com',
    role: 'Medical Assistant',
    availability: ['Saturday', 'Sunday'],
    status: 'Inactive'
  }
];

export const activities = [
  {
    id: 'A001',
    title: 'Morning Yoga',
    date: '2024-10-25',
    time: '09:00 AM',
    location: 'Main Hall',
    organizer: 'Emily Chen',
    description: 'Gentle stretching and breathing exercises.'
  },
  {
    id: 'A002',
    title: 'Art Therapy',
    date: '2024-10-26',
    time: '02:00 PM',
    location: 'Craft Room',
    organizer: 'David Smith',
    description: 'Watercolor painting session.'
  },
  {
    id: 'A003',
    title: 'Movie Night: Classic Cinema',
    date: '2024-10-27',
    time: '06:00 PM',
    location: 'Lounge Area',
    organizer: 'Emily Chen',
    description: 'Screening of Casablanca with popcorn.'
  }
];
