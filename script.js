// TASK 4: Change background color
const btn = document.getElementById("colorBtn");
btn.addEventListener("click", () => {
    document.body.style.backgroundColor =
        document.body.style.backgroundColor === "lightyellow"
            ? "#f8f9fa"
            : "lightyellow";
});

// TASK 5: API Integration
fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        const list = document.getElementById("userList");
        data.slice(0, 5).forEach(user => {
            const li = document.createElement("li");
            li.className = "list-group-item";
            li.textContent = user.name;
            list.appendChild(li);
        });
    });

// TASK 6: Form Validation
const contact = document.getElementById("contactForm");
contact.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");

    document.querySelectorAll(".error").forEach(err => err.textContent = "");

    if (name.value.trim() === "") {
        name.nextElementSibling.textContent = "Name is required";
        isValid = false;
    }

    if (!email.value.includes("@")) {
        email.nextElementSibling.textContent = "Enter a valid email";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
        this.reset();
    }
});
