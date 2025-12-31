const userTableBody = document.getElementById("userTable");
const userForm = document.getElementById("userForm");
const userIdInput = document.getElementById("userId");
const searchInput = document.getElementById("searchInput");
let token = localStorage.getItem("token");
const API = "http://localhost:3000";

function getConfig() {
  return { headers: { Authorization: "Bearer " + token } };
}

async function fetchUsers() {
  if (!token) return alert("Please login first");
  try {
    const query = searchInput.value ? `?search=${searchInput.value}` : "";
    const res = await axios.get(`${API}/users${query}`, getConfig());
    userTableBody.innerHTML = "";
    res.data.forEach(u => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${u._id}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>
          <button onclick="editUser('${u._id}','${u.name}','${u.email}')">Edit</button>
          <button onclick="deleteUser('${u._id}')">Delete</button>
        </td>
      `;
      userTableBody.appendChild(row);
    });
  } catch(err) {
    alert("Error fetching users. Login again.");
  }
}

userForm.addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const id = userIdInput.value;

  try {
    if (id) {
      await axios.put(`${API}/users/${id}`, { name, email }, getConfig());
    } else {
      if (!password) return alert("Password required for new user");
      await axios.post(`${API}/users`, { name, email, password }, getConfig());
    }
    userForm.reset();
    userIdInput.value = "";
    fetchUsers();
  } catch(err) {
    alert(err.response.data.error);
  }
});

function editUser(id, name, email) {
  userIdInput.value = id;
  document.getElementById("name").value = name;
  document.getElementById("email").value = email;
}

async function deleteUser(id) {
  if (!confirm("Are you sure?")) return;
  try {
    await axios.delete(`${API}/users/${id}`, getConfig());
    fetchUsers();
  } catch(err) {
    alert(err.response.data.error);
  }
}

function logout() {
    // Remove token from browser storage
    localStorage.removeItem("token");

    // Show message
    alert("You have been logged out!");

    // Redirect to login page
    window.location.href = "register.html";
}


// Auto-fetch users on page load
if (token) fetchUsers();
