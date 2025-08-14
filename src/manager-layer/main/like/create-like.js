const LikeManager = require("./LikeManager");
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
const { dbCreateLike } = require("dbLayer");

class CreateLikeManager extends LikeManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createLike",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "like";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.userId = this.userId;
    jsonObj.articleId = this.articleId;
  }

  readRestParameters(request) {
    this.userId = request.session?.userId;
    this.articleId = request.body?.articleId;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.userId = request.session.userId;
    this.articleId = request.mcpParams.articleId;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.userId == null) {
      throw new BadRequestError("errMsg_userIdisRequired");
    }

    if (this.articleId == null) {
      throw new BadRequestError("errMsg_articleIdisRequired");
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
      this.articleId &&
      !isValidObjectId(this.articleId) &&
      !isValidUUID(this.articleId)
    ) {
      throw new BadRequestError("errMsg_articleIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.like?.userId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateLike function to create the like and return the result to the controller
    const like = await dbCreateLike(this);

    return like;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.likeId = this.id;
    if (!this.likeId) this.likeId = newUUID(false);

    const dataClause = {
      id: this.likeId,
      userId: this.userId,
      articleId: this.articleId,
    };

    return dataClause;
  }
}

module.exports = CreateLikeManager;
