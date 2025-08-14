const EngagementServiceGrpcController = require("./EngagementServiceGrpcController");

module.exports = (name, routeName, call, callback) => {
  const grpcController = new EngagementServiceGrpcController(
    name,
    routeName,
    call,
    callback,
  );
  return grpcController;
};
