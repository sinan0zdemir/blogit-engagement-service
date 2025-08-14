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
const { dbDeleteLike } = require("dbLayer");

class DeleteLikeManager extends LikeManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deleteLike",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "like";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.likeId = this.likeId;
  }

  readRestParameters(request) {
    this.likeId = request.params?.likeId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.likeId = request.mcpParams.likeId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getLikeById } = require("dbLayer");
    this.like = await getLikeById(this.likeId);
    if (!this.like) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.likeId == null) {
      throw new BadRequestError("errMsg_likeIdisRequired");
    }

    // ID
    if (
      this.likeId &&
      !isValidObjectId(this.likeId) &&
      !isValidUUID(this.likeId)
    ) {
      throw new BadRequestError("errMsg_likeIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.like?.userId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbDeleteLike function to delete the like and return the result to the controller
    const like = await dbDeleteLike(this);

    return like;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.likeId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = DeleteLikeManager;
