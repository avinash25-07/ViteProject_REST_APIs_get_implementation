import axios from "axios";

const app = document.querySelector("#app");

async function getPostRequest() {

  try {

    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/todos"
    );

    // Container
    const container = document.createElement("div");
    container.className = "container mt-5";

    // Card
    const card = document.createElement("div");
    card.className = "card shadow-lg p-4 todo-card";

    // Heading
    const heading = document.createElement("h1");
    heading.textContent = "My Todo List";
    heading.className = "text-center mb-4";

    // UL
    const ul = document.createElement("ul");
    ul.className = "list-group";

    response.data.forEach(ele => {

      console.log(ele);

      if (ele.userId == 10 || ele.userId == 9) {

        let li = document.createElement("li");

        li.className =
          "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
          <div>
            <strong>USER_ID:</strong> ${ele.userId}
            <br>

            <strong>ID:</strong> ${ele.id}
            <br>

            <strong>TITLE:</strong> ${ele.title}
          </div>

          <span class="badge ${
            ele.completed ? "bg-success" : "bg-danger"
          }">

            ${
              ele.completed
                ? "Completed"
                : "Not Completed"
            }

          </span>
        `;

        ul.appendChild(li);
      }
    });

    card.appendChild(heading);
    card.appendChild(ul);

    container.appendChild(card);

    app.appendChild(container);

  } catch (error) {

    if (error.response) {

      console.error(
        `HTTP error: ${error.response.status}`
      );

    } else if (error.request) {

      console.error(
        "Request error: No response received"
      );

    } else {

      console.error(
        "Error:",
        error.message
      );
    }
  }
}

getPostRequest();