const output = document.getElementById("output");

// ===============================
// ARRAY DESTRUCTURING
// ===============================

const foodTrip = [
  "Bonuan Bangus Grill",
  "Matutina’s Seafood House",
  "Jollibee Perez Blvd",
  "Star Plaza Hotel Restaurant"
];

const [firstStop, secondStop, thirdStop] = foodTrip;

output.innerHTML += `
<div class="card">
  <h3>Array Destructuring</h3>
  <p>First Stop: ${firstStop}</p>
  <p>Second Stop: ${secondStop}</p>
  <p>Third Stop: ${thirdStop}</p>
</div>
`;


// skipping one element
const [bangusSpot, , fastfoodStop] = foodTrip;

output.innerHTML += `
<div class="card">
  <h3>Skipping Elements</h3>
  <p>Favorite Bangus Spot: ${bangusSpot}</p>
  <p>Fast Food Stop: ${fastfoodStop}</p>
</div>
`;


// ===============================
// OBJECT DESTRUCTURING
// ===============================

const student = {
  fullName: "John Carlo Mendoza",
  age: 20,
  program: "BS Information Technology",
  school: "Universidad de Dagupan",
  city: "Dagupan City"
};

const { fullName, age, program, school } = student;

output.innerHTML += `
<div class="card">
  <h3>Object Destructuring</h3>
  <p>Name: ${fullName}</p>
  <p>Age: ${age}</p>
  <p>Program: ${program}</p>
  <p>School: ${school}</p>
</div>
`;


// ===============================
// RENAMING + DEFAULT VALUES
// ===============================

const userAccount = {
  username: "udd_coder_21",
  email: "jcmendoza@uddagupan.edu.ph"
};

const {
  username: handle,
  email,
  role = "UDD Student"
} = userAccount;

output.innerHTML += `
<div class="card">
  <h3>Renaming + Default Values</h3>
  <p>Username: ${handle}</p>
  <p>Email: ${email}</p>
  <p>Role: ${role}</p>
</div>
`;


// ===============================
// NESTED DESTRUCTURING
// ===============================

const delivery = {
  receiver: "Maria Santos",
  address: {
    street: "A.B. Fernandez Avenue",
    barangay: "Poblacion Oeste",
    city: "Dagupan City",
    province: "Pangasinan"
  }
};

const {
  receiver,
  address: { street, barangay, city, province }
} = delivery;

output.innerHTML += `
<div class="card">
  <h3>Nested Destructuring</h3>
  <p>Receiver: ${receiver}</p>
  <p>Street: ${street}</p>
  <p>Barangay: ${barangay}</p>
  <p>City: ${city}</p>
  <p>Province: ${province}</p>
</div>
`;


// ===============================
// FUNCTION PARAMETER DESTRUCTURING
// ===============================

function printReceipt({ studentName, order, total }) {
  output.innerHTML += `
  <div class="card">
    <h3>Function Parameter Destructuring</h3>
    <p>Student: ${studentName}</p>
    <p>Order: ${order}</p>
    <p>Total: ₱${total}</p>
  </div>
  `;
}

const orderData = {
  studentName: "Kevin Reyes",
  order: "Bangus Sisig + Rice + Iced Tea",
  total: 120
};

printReceipt(orderData);


// ===============================
// ARRAY DESTRUCTURING IN FUNCTION
// ===============================

function attendanceList([student1, student2, student3]) {
  output.innerHTML += `
  <div class="card">
    <h3>Attendance List</h3>
    <p>${student1}</p>
    <p>${student2}</p>
    <p>${student3}</p>
  </div>
  `;
}

attendanceList([
  "Mark Anthony Lopez",
  "Angela Cruz",
  "Jasper Dela Peña"
]);