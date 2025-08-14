const EngagementServiceMcpController = require("./EngagementServiceMcpController");

module.exports = (name, routeName, params) => {
  const mcpController = new EngagementServiceMcpController(
    name,
    routeName,
    params,
  );
  return mcpController;
};
