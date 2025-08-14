const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateReadinghistoryCommand is exported from main code
describe("DbCreateReadinghistoryCommand", () => {
  let DbCreateReadinghistoryCommand, dbCreateReadinghistory;
  let sandbox,
    ReadingHistoryStub,
    ElasticIndexerStub,
    getReadingHistoryByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ReadingHistoryStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getReadingHistoryByIdStub = sandbox
      .stub()
      .resolves({ id: 1, name: "Mock Client" });

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input) {
        this.input = input;
        this.dataClause = input.dataClause || {};
        this.session = input.session;
        this.requestId = input.requestId;
        this.dbData = { id: 9 };
      }

      async runDbCommand() {}
      async execute() {
        return this.dbData;
      }
      loadHookFunctions() {}
      createEntityCacher() {}
      normalizeSequalizeOps(w) {
        return w;
      }
      createQueryCacheInvalidator() {}
    };

    ({ DbCreateReadinghistoryCommand, dbCreateReadinghistory } = proxyquire(
      "../../../../src/db-layer/main/readingHistory/dbCreateReadinghistory",
      {
        models: { ReadingHistory: ReadingHistoryStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getReadingHistoryById": getReadingHistoryByIdStub,
        dbCommand: { DBCreateSequelizeCommand: BaseCommandStub },
        "./query-cache-classes": {
          ClientQueryCacheInvalidator: sandbox.stub(),
        },
        common: {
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
    it("should assign initial properties", () => {
      const cmd = new DbCreateReadinghistoryCommand({});
      expect(cmd.commandName).to.equal("dbCreateReadinghistory");
      expect(cmd.objectName).to.equal("readingHistory");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-engagement-service-dbevent-readinghistory-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getReadingHistoryById and indexData", async () => {
      const cmd = new DbCreateReadinghistoryCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getReadingHistoryByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing readingHistory if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockreadingHistory = { update: updateStub, getData: () => ({ id: 2 }) };

      ReadingHistoryStub.findOne = sandbox.stub().resolves(mockreadingHistory);
      ReadingHistoryStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          articleId: "articleId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateReadinghistoryCommand(input);
      await cmd.runDbCommand();

      expect(input.readingHistory).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new readingHistory if no unique match is found", async () => {
      ReadingHistoryStub.findOne = sandbox.stub().resolves(null);
      ReadingHistoryStub.findByPk = sandbox.stub().resolves(null);
      ReadingHistoryStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          articleId: "articleId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateReadinghistoryCommand(input);
      await cmd.runDbCommand();

      expect(input.readingHistory).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(ReadingHistoryStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      ReadingHistoryStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateReadinghistoryCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateReadinghistory", () => {
    it("should execute successfully and return dbData", async () => {
      ReadingHistoryStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "readingHistory" } };
      const result = await dbCreateReadinghistory(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
