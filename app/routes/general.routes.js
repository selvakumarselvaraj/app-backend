const genericController = require("../controllers/generic.coltroller");

module.exports = function (app) {
    app.get("/health", genericController.healthCheck)
}