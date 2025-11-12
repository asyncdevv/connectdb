const input = document.getElementById("cardInput");
const container = document.body; 

input.addEventListener("keypress", async function (event) {
  if (event.key === "Enter") {
    const cardId = input.value.trim();
    input.value = ""; 

    if (cardId !== "") {
      await fetchUser(cardId);
    }
  }
});

async function fetchUser(cardId) {
  try {
    const res = await fetch(`http://localhost:3000/getUser/${cardId}`);

    if (!res.ok) {
      input.value = "Card not found."

      setInterval(() => {
        input.value = ""
      }, 2000);
      return;
    }

    const data = await res.json();

    // ✅ Create a new card dynamically
    const card = document.createElement("div");
    card.classList.add("card");

    const imageHolder = document.createElement("div");
    imageHolder.classList.add("imageHolder");

    const img = document.createElement("img");
    img.classList.add("profilepic");
    img.src = `http://localhost:3000/profiles/${data.profile}`;
    img.alt = "Profile Picture";

    const idno = document.createElement("p");
    idno.textContent = "ID: " + data.idno;

    const firstname = document.createElement("p");
    firstname.textContent = "Firstname: " + data.firstname;

    const lastname = document.createElement("p");
    lastname.textContent = "Lastname: " + data.lastname;

    // ✅ Combine elements
    imageHolder.appendChild(img);
    card.appendChild(imageHolder);
    card.appendChild(idno);
    card.appendChild(firstname);
    card.appendChild(lastname);

    // ✅ Add to the page
    container.appendChild(card);

  } catch (err) {
    console.error("Error fetching user:", err);
    alert("Error fetching user data. Check your connection or server.");
  }
}
