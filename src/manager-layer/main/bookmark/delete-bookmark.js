const BookmarkManager = require("./BookmarkManager");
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
const { dbDeleteBookmark } = require("dbLayer");

class DeleteBookmarkManager extends BookmarkManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deleteBookmark",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "bookmark";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.bookmarkId = this.bookmarkId;
  }

  readRestParameters(request) {
    this.bookmarkId = request.params?.bookmarkId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.bookmarkId = request.mcpParams.bookmarkId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getBookmarkById } = require("dbLayer");
    this.bookmark = await getBookmarkById(this.bookmarkId);
    if (!this.bookmark) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.bookmarkId == null) {
      throw new BadRequestError("errMsg_bookmarkIdisRequired");
    }

    // ID
    if (
      this.bookmarkId &&
      !isValidObjectId(this.bookmarkId) &&
      !isValidUUID(this.bookmarkId)
    ) {
      throw new BadRequestError("errMsg_bookmarkIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.bookmark?.userId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbDeleteBookmark function to delete the bookmark and return the result to the controller
    const bookmark = await dbDeleteBookmark(this);

    return bookmark;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.bookmarkId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = DeleteBookmarkManager;
