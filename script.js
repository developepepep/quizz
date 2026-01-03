const usersContainer = document.getElementById("users");

async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    usersContainer.innerHTML = "";

    users.forEach(user => {
      usersContainer.innerHTML += `
        <div class="user">
          <h3>${user.name}</h3>
          <p>Username: ${user.username}</p>
          <p>Email: ${user.email}</p>
          <p>City: ${user.address.city}</p>
          <p>Company: ${user.company.name}</p>
        </div>
      `;
    });

  } catch (error) {
    usersContainer.textContent = "მომხმარებლების ჩატვირთვა ვერ მოხერხდა";
    console.log(error);
  }
}
