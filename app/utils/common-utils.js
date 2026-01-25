const fs = require("fs");


const walkRoutes = function (path, app, regex) {
    fs.readdirSync(path).forEach(function(file) {
        const newPath = path + "/" + file;
        const stat = fs.statSync(newPath);

        if(stat.isFile()) {
            const router = require(newPath);
            if(typeof router === "function") {
                router(app);
            }
        }
    })
}

module.exports = {
    walkRoutes: walkRoutes
}