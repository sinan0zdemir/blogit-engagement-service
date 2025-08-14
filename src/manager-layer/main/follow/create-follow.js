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
const { dbCreateFollow } = require("dbLayer");

class CreateFollowManager extends FollowManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createFollow",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "follow";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.userId = this.userId;
    jsonObj.targetId = this.targetId;
    jsonObj.targetType = this.targetType;
  }

  readRestParameters(request) {
    this.userId = request.session?.userId;
    this.targetId = request.body?.targetId;
    this.targetType = request.body?.targetType;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.userId = request.session.userId;
    this.targetId = request.mcpParams.targetId;
    this.targetType = request.mcpParams.targetType;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.userId == null) {
      throw new BadRequestError("errMsg_userIdisRequired");
    }

    if (this.targetId == null) {
      throw new BadRequestError("errMsg_targetIdisRequired");
    }

    if (this.targetType == null) {
      throw new BadRequestError("errMsg_targetTypeisRequired");
    }

    // ID
    if (
      this.userId &&
      !isValidObjectId(this.userId) &&
      !isValidUUID(this.userId)
    ) {
      throw new BadRequestError("errMsg_userIdisNotAValidID");
    }

    // ID
    if (
      this.targetId &&
      !isValidObjectId(this.targetId) &&
      !isValidUUID(this.targetId)
    ) {
      throw new BadRequestError("errMsg_targetIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.follow?.userId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateFollow function to create the follow and return the result to the controller
    const follow = await dbCreateFollow(this);

    return follow;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.followId = this.id;
    if (!this.followId) this.followId = newUUID(false);

    const dataClause = {
      id: this.followId,
      userId: this.userId,
      targetId: this.targetId,
      targetType: this.targetType,
    };

    return dataClause;
  }
}

module.exports = CreateFollowManager;
