const EngagementServiceRestController = require("./EngagementServiceRestController");

module.exports = (name, routeName, req, res) => {
  const restController = new EngagementServiceRestController(
    name,
    routeName,
    req,
    res,
  );
  return restController;
};
