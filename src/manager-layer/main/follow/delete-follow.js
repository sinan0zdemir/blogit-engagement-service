const FollowManager = require("./FollowManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbDeleteFollow } = require("dbLayer");

class DeleteFollowManager extends FollowManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deleteFollow",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "follow";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.followId = this.followId;
  }

  readRestParameters(request) {
    this.followId = request.params?.followId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.followId = request.mcpParams.followId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getFollowById } = require("dbLayer");
    this.follow = await getFollowById(this.followId);
    if (!this.follow) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.followId == null) {
      throw new BadRequestError("errMsg_followIdisRequired");
    }

    // ID
    if (
      this.followId &&
      !isValidObjectId(this.followId) &&
      !isValidUUID(this.followId)
    ) {
      throw new BadRequestError("errMsg_followIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.follow?.userId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbDeleteFollow function to delete the follow and return the result to the controller
    const follow = await dbDeleteFollow(this);

    return follow;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.followId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = DeleteFollowManager;
