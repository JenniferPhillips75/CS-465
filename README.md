# Travlr Getaways – Full Stack Web Application

## Architecture

For the Travlr Getaways project, I used the MEAN stack to develop a full-stack web application. The project included both a customer-facing website and an administrator application. The customer-facing side was developed using Express, HTML, JavaScript, and Handlebars. This allowed the website to display travel information and dynamically render trip data. The administrator side used Angular to create a single-page application (SPA). Unlike the customer-facing website, which loads pages through Express, the Angular SPA allows users to interact with the application without having to reload the entire page.

MongoDB was used as the database because it is a NoSQL database that stores information in a flexible document format. This worked well for the project because travel information could be stored as JSON-like documents. Mongoose provided a way for the Node.js application to communicate with MongoDB and organize the data using models and schemas.

## Functionality

JSON (JavaScript Object Notation) is different from JavaScript because JSON is a data format used to store and exchange information, while JavaScript is a programming language used to create application functionality. JSON connects the frontend and backend by allowing information to be sent between the application and the server in a structured format. In the Travlr Getaways application, the API uses JSON to return trip information from MongoDB so that the frontend can display the information.

Throughout the development process, I worked on organizing and refactoring the application to separate responsibilities between routes, controllers, models, and views. I also used Handlebars templates to display trip information dynamically instead of creating separate static pages for individual trips. This made the application easier to maintain and reduced the amount of repeated code.

Reusable UI components are beneficial because they allow developers to use the same functionality and design in multiple places without having to rewrite the code. They also make applications easier to maintain because changes can be made in one place rather than updating multiple sections individually.

## Testing

Testing is an important part of full-stack development because it helps ensure that the frontend, backend, and database communicate correctly. API methods determine what action is being performed. For example, GET retrieves information, POST creates new information, PUT updates existing information, and DELETE removes information. Endpoints identify the specific resources being accessed by the application.

During the Travlr Getaways project, I used Postman to test the API endpoints. I tested retrieving all available trips, retrieving an individual trip using its trip code, and requesting a trip that did not exist. The application successfully returned the requested information and provided a 404 Not Found response when a trip could not be located.

Adding security features such as login authentication and JSON Web Tokens (JWTs) makes testing more complicated because requests to protected endpoints require proper authentication. Testing must account for valid credentials, invalid credentials, authorized users, and unauthorized access. These additional steps are important because they help verify that sensitive information and administrative functions are protected.

## Reflection

This course has helped me develop a better understanding of how the different parts of a full-stack web application work together. Before completing this project, I had a basic understanding of programming and web development, but working through the Travlr Getaways application helped me understand how the frontend, backend, and database communicate with one another.

One of the biggest things I learned was how important it is to break a project into smaller components and understand how each part contributes to the overall application. I developed skills in JavaScript, Node.js, Express, Angular, MongoDB, API development, database integration, and application security. I also gained experience troubleshooting errors, testing API requests, and working with different development tools.

Although some parts of the project were challenging, especially getting the different technologies to work together, completing the application helped build my confidence in my ability to work through problems and develop a more complex application. These skills will help me become a more marketable candidate because I now have experience working with technologies used in full-stack development and a better understanding of the development process from beginning to end.

Overall, this course has given me a stronger foundation in full-stack development and a better appreciation for the planning, problem-solving, testing, and attention to detail involved in creating a working web application.