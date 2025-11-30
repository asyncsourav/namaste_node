
## Dev Tinder API lists

we are going to write the list of all the APIs that we need in order to make our dev tinder app work - these APIs will be listed and made as per the requirements of the user that could be carried on after or before logging in the app.

---

### Creating user / login / logout

- POST /signup
- POST /login
- POST /logout

---

### view profile / edit / change pass

- GET /profile/view
- PATCH /profile/edit
- PATCH /profile/password

---

### accept / reject / interested / ignore

- POST /request/send/interested/:userId
- POST /request/send/ignored/:userId

- POST /request/review/accepted/:requestId
- POST /request/review/rejected/:requestId

---

### connected people / requests recieved 

- GET /connections
- GET /requests/recieved
- GET /requests/sent

---

### content feed 

- GET /feed