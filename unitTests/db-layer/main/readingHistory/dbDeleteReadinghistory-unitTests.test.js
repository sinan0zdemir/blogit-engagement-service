const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteReadinghistoryCommand is exported from main code

describe("DbDeleteReadinghistoryCommand", () => {
  let DbDeleteReadinghistoryCommand, dbDeleteReadinghistory;
  let sandbox,
    ReadingHistoryStub,
    getReadingHistoryByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ReadingHistoryStub = {};

    getReadingHistoryByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.readingHistoryId || 123 };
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

    ({ DbDeleteReadinghistoryCommand, dbDeleteReadinghistory } = proxyquire(
      "../../../../src/db-layer/main/readingHistory/dbDeleteReadinghistory",
      {
        models: { ReadingHistory: ReadingHistoryStub },
        "./query-cache-classes": {
          ReadingHistoryQueryCacheInvalidator: sandbox.stub(),
        },
        "./utils/getReadingHistoryById": getReadingHistoryByIdStub,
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
      const cmd = new DbDeleteReadinghistoryCommand({});
      expect(cmd.commandName).to.equal("dbDeleteReadinghistory");
      expect(cmd.objectName).to.equal("readingHistory");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-engagement-service-dbevent-readinghistory-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteReadinghistoryCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteReadinghistory", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getReadingHistoryByIdStub.resolves(mockInstance);

      const input = {
        readingHistoryId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteReadinghistory(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
