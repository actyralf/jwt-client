import "./style.css";

const formElement = document.querySelector(".login-form");
const buttonElement = document.querySelector("#get-data-button");

let token: string | null = null;

formElement?.addEventListener("submit", async (event) => {
  event.preventDefault();
  // Alternative approach:
  // const usernameElement = document.querySelector<HTMLInputElement>("#username");
  // const passwordElement = document.querySelector<HTMLInputElement>("#password");
  // console.log(usernameElement);
  // const username = usernameElement?.value.trim();
  // const password = passwordElement?.value.trim();

  const form = event.target as HTMLFormElement;
  const formData = new FormData(form);

  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  // Task: Send username and password to POST /login
  try {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: username,
        password,
      }),
    });
    if (!res.ok) {
      console.log("Status Code", res.status);
      alert("Login failed");
      return;
    }

    const data = await res.json();
    token = data.token;

    // These are the steps to get the token manually:
    // console.log(res.body);
    // const bodyAsString = await res.text();
    // const body = JSON.parse(bodyAsString);
    // const token = body.token;
    // console.log(bodyAsString);
    // console.log(body);
    // console.log(token);
  } catch (err) {
    console.log("catch!");
    console.log(err);
    alert("Something went wrong");
  }
});

buttonElement?.addEventListener("click", async () => {
  const res = await fetch("http://localhost:3000/protected", {
    headers: {
      // Authorization: `Bearer ${token}`,
      Authorization: "Bearer " + token,
    },
  });
  const data = await res.json();
  console.log(data);
});
