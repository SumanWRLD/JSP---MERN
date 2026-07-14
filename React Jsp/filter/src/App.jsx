import React, { useState } from "react";

function UserFilter() {

  // Step 1: User data
  const USERS = [
    { id: 1, name: "Asha", age: 22 },
    { id: 2, name: "Ravi", age: 25 },
    { id: 3, name: "Meera", age: 21 },
    { id: 4, name: "Kabir", age: 24 }
  ];

  // Step 2: State for search input
  const [search, setSearch] = useState("");

  // Step 3: State for selected user
  const [selectedUser, setSelectedUser] = useState(null);

  // Step 4: Filter users based on search text
  const filteredUsers = USERS.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1>User Filter App</h1>

      {/* Step 5: Input field */}
      <input
        type="text"
        placeholder="Search user..."
        value={search}

        // Runs whenever user types
        onChange={(e) => setSearch(e.target.value)}

        style={{
          padding: "10px",
          width: "250px",
          marginBottom: "20px"
        }}
      />

      {/* Step 6: Show filtered count */}
      <h3>Total Users: {filteredUsers.length}</h3>

      {/* Step 7: Conditional rendering */}
      {filteredUsers.length === 0 ? (
        <p>No users found</p>
      ) : (

        // Step 8: map() to display users
        <ul style={{ listStyle: "none", padding: 0 }}>

          {filteredUsers.map((user) => (

            <li
              key={user.id}

              // Step 9: Click handler
              onClick={() => setSelectedUser(user.id)}

              style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px",
                cursor: "pointer",

                // Step 10: Conditional styling
                backgroundColor:
                  selectedUser === user.id
                    ? "lightblue"
                    : "white"
              }}
            >

              <h3>{user.name}</h3>
              <p>Age: {user.age}</p>

            </li>

          ))}

        </ul>

      )}

    </div>
  );
}

export default UserFilter;