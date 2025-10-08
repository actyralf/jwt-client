# JWT client exercise

The goal is to create a website that allows you to login and to access the protected content from the Demo API running at http://localhost:3000/protected`

You will find the code for your API here:

[Demo JWT API](https://github.com/dci-fbw-wd-25-d02/bep-09-jwt-server-demo)

Just clone the code and follow the instructions in README to start the server.

Your website should look like this:

![JWT Client Website](./jwt-client.png)

## Steps to create the website

- This repo already contains the starter code for your website:
  - run `npm install`
  - run `npm run dev` to start the web app
- Render the login form and the button
- Provide a "submit" event handler to the form
- (Remember to use `event.preventDefault()` to prevent the default form behavior)
- Make a fetch request to the `POST /login` route of the API and send the username and the password in the body.
- If login succeeds, extract the token from the repsonse and store it in a variable.
- If login fails, display an alert message to the user and clear the form.
- Add a "click" event handler to the "get protected data" button
- Check if you have a token
- If there is no token, display an alert: "You need to log in first!"
- If there is a token, make a fetch request to the `GET /protected` route of the API. Make sure to pass the token in the Authorization header in the Bearer Auth format.
- If the request succeeds, console.log the protected data
- If the request fails, show an alert.

## Optional

- Render your content conditionally: If there is a token, display only the "get protected data" button, otherwise render the login form.
- Add a "Logout" button that deletes the token (=> sets it to `undefined` or `null` ).
- Display the protected content on your page instead of just logging it.
