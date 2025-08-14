const mainRouters = require("./main");
const sessionRouter = require("./session-router");
module.exports = {
  ...mainRouters,
  EngagementServiceRestController: require("./EngagementServiceRestController"),
  ...sessionRouter,
};
