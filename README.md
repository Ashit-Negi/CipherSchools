SQLStudio
It is a browser-based sql learning platform where strudends can practice SQL queries. It provides a real-time SQL editor Monaco and groq ai for hints.

Features:- it has sql assignments with difficulty levels.
Can write SQL queries using Monaco Editor.
And we can execute queries in real-time using PostgreSQL and find result in table.
Also can get hint using groq api

Tech Stack used:-
Frontend- react.js with vite , axios,react-router-dom monaco editor and scss for styling.
Backend- node.js, express.js
Database-PostgreSQL for query execution and Mondodb Atlas to store the assignment.
and Groq api for llm

flow of data:-
user writes SQL query in monaco editor
react sends POST request to backend
backend executes query using postgresql
postgresql returns results
backend send json response
and after that react update ths state and display result.

similar thing happen with hint also
user click get hint
react send post request to backend
backend calls groq llm api
groq return hint
backend send hint ot frontend
then react displays hint.

foler strucuture is very simple as for frontend i used vite react so it already premade structure so extra thing i add pages, api and styles component and for backend
controllers/
routes/
config/ for db
server.js
