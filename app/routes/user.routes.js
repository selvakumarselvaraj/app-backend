const userController = require("../controllers/user.controller");

module.exports = function (app) {
    // app.get("/users", userController.getAllUsers);
    // app.put("/users/:id", userController.updateUser);
    // app.get("/users/:id", userController.getUserDetails);
    app.post("/users", userController.createUser);
    // app.delete("/users/:id", userController.deleteUser);
}