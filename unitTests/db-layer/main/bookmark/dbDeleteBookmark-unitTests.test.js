const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteBookmarkCommand is exported from main code

describe("DbDeleteBookmarkCommand", () => {
  let DbDeleteBookmarkCommand, dbDeleteBookmark;
  let sandbox,
    BookmarkStub,
    getBookmarkByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    BookmarkStub = {};

    getBookmarkByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.bookmarkId || 123 };
        this.dbInstance = null;
      }

      loadHookFunctions() {}
      initOwnership() {}
      async execute() {
        await this.createQueryCacheInvalidator?.();
        await this.createDbInstance?.();
        await this.indexDataToElastic?.();
        return this.dbData;
      }
    };

    ({ DbDeleteBookmarkCommand, dbDeleteBookmark } = proxyquire(
      "../../../../src/db-layer/main/bookmark/dbDeleteBookmark",
      {
        models: { Bookmark: BookmarkStub },
        "./query-cache-classes": {
          BookmarkQueryCacheInvalidator: sandbox.stub(),
        },
        "./utils/getBookmarkById": getBookmarkByIdStub,
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        dbCommand: {
          DBSoftDeleteSequelizeCommand: BaseCommandStub,
        },
        common: {
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
          HttpServerError: class extends Error {
            constructor(msg, details) {
              super(msg);
              this.details = details;
            }
          },
        },
      },
    ));
  });

  afterEach(() => sandbox.restore());

  describe("constructor", () => {
    it("should set command metadata correctly", () => {
      const cmd = new DbDeleteBookmarkCommand({});
      expect(cmd.commandName).to.equal("dbDeleteBookmark");
      expect(cmd.objectName).to.equal("bookmark");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-engagement-service-dbevent-bookmark-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteBookmarkCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteBookmark", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getBookmarkByIdStub.resolves(mockInstance);

      const input = {
        bookmarkId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteBookmark(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
