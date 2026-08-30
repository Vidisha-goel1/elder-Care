const API_BASE_URL = 'http://localhost:5000/api';

// Universal CRUD Functions
export const fetchCollection = async (collection) => {
  const response = await fetch(`${API_BASE_URL}/${collection}`);
  return response.json();
};

export const createDocument = async (collection, data) => {
  const response = await fetch(`${API_BASE_URL}/${collection}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const updateDocument = async (collection, id, data) => {
  const response = await fetch(`${API_BASE_URL}/${collection}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const deleteDocument = async (collection, id) => {
  await fetch(`${API_BASE_URL}/${collection}/${id}`, { method: 'DELETE' });
};

// Legacy Wrappers (so existing pages don't break)
export const fetchMedicines = () => fetchCollection('medicines');
export const addMedicine = (data) => createDocument('medicines', data);

export const fetchResidents = () => fetchCollection('residents');
export const addResident = (data) => createDocument('residents', data);
export const deleteResident = (id) => deleteDocument('residents', id);

// Note: changed from health-records to healthRecords to match backend JSON key
export const fetchHealthRecords = () => fetchCollection('healthRecords');

export const fetchVolunteers = () => fetchCollection('volunteers');
export const fetchActivities = () => fetchCollection('activities');
export const fetchDonations = () => fetchCollection('donations');
export const fetchVisitors = () => fetchCollection('visitors');
export const fetchProducts = () => fetchCollection('products');
