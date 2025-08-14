const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteLikeCommand is exported from main code

describe("DbDeleteLikeCommand", () => {
  let DbDeleteLikeCommand, dbDeleteLike;
  let sandbox, LikeStub, getLikeByIdStub, ElasticIndexerStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LikeStub = {};

    getLikeByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.likeId || 123 };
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

    ({ DbDeleteLikeCommand, dbDeleteLike } = proxyquire(
      "../../../../src/db-layer/main/like/dbDeleteLike",
      {
        models: { Like: LikeStub },
        "./query-cache-classes": {
          LikeQueryCacheInvalidator: sandbox.stub(),
        },
        "./utils/getLikeById": getLikeByIdStub,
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
      const cmd = new DbDeleteLikeCommand({});
      expect(cmd.commandName).to.equal("dbDeleteLike");
      expect(cmd.objectName).to.equal("like");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-engagement-service-dbevent-like-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteLikeCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteLike", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getLikeByIdStub.resolves(mockInstance);

      const input = {
        likeId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteLike(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
