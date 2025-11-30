
## Dev Tinder API lists

we are going to write the list of all the APIs that we need in order to make our dev tinder app work - these APIs will be listed and made as per the requirements of the user that could be carried on after or before logging in the app.

---

### Creating user / login / logout

we will create a authRouter for all the API under this group 

- POST /signup 
- POST /login
- POST /logout

---

### view profile / edit / change pass

we will create a profileRouter for all the API under this group 

- GET /profile/view
- PATCH /profile/edit
- PATCH /profile/password

---

### accept / reject / interested / ignore

we will create a connectionRequestRouter for all the API under this group 

- POST /request/send/interested/:userId
- POST /request/send/ignored/:userId

- POST /request/review/accepted/:requestId
- POST /request/review/rejected/:requestId

---

### connected people / requests recieved 

we will create a feedRouter for all the API under this group 

- GET /connections
- GET /requests/recieved
- GET /requests/sent
- GET /feed

---