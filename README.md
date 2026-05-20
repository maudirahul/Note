How to Run the Project ( This is for the code dubugging assessment)
Clone the repository:

Bash
git clone <repository-url>
cd <repository-folder-name>
Install Express:

Bash
   npm install express
Start the server:

Bash
   node server.js
The terminal will log: Server running on port 3000.

 Summary of Key Fixes
Below is a summary of the primary bugs discovered and fixed in the code:

Server Crashes (Reference Errors):

Fixed GET /users trying to return an undefined userList instead of allUsers.

Fixed PUT /users/:id trying to update an undefined username variable instead of name.

Strict Type Matching (===):

Route parameters (req.params.id) are strings by default. Converted them to numbers using Number() so they match the mock database IDs across /users/:id, /notes/:id, /profile/:id, and /user-notes/:userId.

State & Logic Fixes:

GET /notes: Changed if (notes = []) (which accidentally wiped the entire database) to if (notes.length === 0).

POST /notes: Moved generateNoteId() inside the route handler. Previously, it generated a single ID globally, causing every new note to share the exact same ID.

POST /login: Swapped the logical OR (||) to a logical AND (&&) so that users are forced to enter both the correct email and password to log in.

Array Methods:

Refactored GET /profile/:id from .filter() (which returns an array) to .find() (which returns a single object) so accessing .name works perfectly.

Fixed spelling of notes.lenght to notes.length in the count endpoint.

Async/Await: Added the missing await keyword to fetchExternalData() inside the /external-data route.

🛠️ API Endpoints
Users
GET /users - Fetch all users.

GET /users/:id - Fetch a single user by ID. Returns 404 if not found.

PUT /users/:id - Update a user's name.

GET /profile/:id - Returns { "name": "User's Name" }.

Notes
GET /notes - Fetch all notes.

GET /notes/count - Returns total note count: { "total": 2 }.

GET /user-notes/:userId - Fetch all notes belonging to a specific user.

POST /notes - Create a new note (requires title and content in request body).

DELETE /notes/:id - Deletes a note by ID. Returns 404 if the note doesn't exist.

Utilities
POST /login - Simulates a login gatekeeper.

POST /sum - Accepts { "a": number, "b": number } and returns their sum.

GET /external-data - Safely resolves a mock asynchronous data fetch.
-------

                             **Notes Management System**
A clean, responsive, and minimalist full-stack Notes Management System built for the Full-Stack Developer Assessment. This application features a modular single-page workspace optimized for real-time search, robust validation, and instant database synchronization.  
**🛠️ Tech Stack**
Frontend:
React.js (Vite) + Tailwind CSS  
Backend:
Node.js + Express.js  
Database: MongoDB  
**🚀 Core Features**
ImplementedNotes Listing: Displays all saved notes showing titles, truncated body previews, and formatted timestamps. 
Dynamic Sorting: Automatically sorts notes by the most recently modified (updatedAt descending).  Complete CRUD: Seamless creation, individual viewing, inline editing, and deletion of notes. 
Dual-Tier Validation: Prevent empty notes on both frontend and backend layout layers with clear alert error messages. 
Instant Search: High-performance title and content keyword lookups powered by MongoDB $regex indexing.  Responsive Dark UI: Crafted around accessible, clean dark aesthetic custom properties to maintain visual symmetry across devices. 

**💻 Quick Start & Run Guide**
**🔌Prerequisites**
Ensure you have Node.js and MongoDB installed and running on your local machine. 
1. Run the Backend Server
2. cd notes-backend
**npm install**
Create a .env file in the root of your notes-backend/ directory:Code snippetPORT=5000
MONGO_URI=mongodb://localhost:27017/notes-app
3.Start the application
**npm start**
4. Run the Frontend Client
Open a second terminal window and run:
cd notes-frontend
**npm install**
**npm run dev**
Open the logged link in your browser
