const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateLikeCommand is exported from main code
describe("DbCreateLikeCommand", () => {
  let DbCreateLikeCommand, dbCreateLike;
  let sandbox, LikeStub, ElasticIndexerStub, getLikeByIdStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LikeStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getLikeByIdStub = sandbox.stub().resolves({ id: 1, name: "Mock Client" });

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

    ({ DbCreateLikeCommand, dbCreateLike } = proxyquire(
      "../../../../src/db-layer/main/like/dbCreateLike",
      {
        models: { Like: LikeStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getLikeById": getLikeByIdStub,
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
      const cmd = new DbCreateLikeCommand({});
      expect(cmd.commandName).to.equal("dbCreateLike");
      expect(cmd.objectName).to.equal("like");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-engagement-service-dbevent-like-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getLikeById and indexData", async () => {
      const cmd = new DbCreateLikeCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getLikeByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing like if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mocklike = { update: updateStub, getData: () => ({ id: 2 }) };

      LikeStub.findOne = sandbox.stub().resolves(mocklike);
      LikeStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          articleId: "articleId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateLikeCommand(input);
      await cmd.runDbCommand();

      expect(input.like).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new like if no unique match is found", async () => {
      LikeStub.findOne = sandbox.stub().resolves(null);
      LikeStub.findByPk = sandbox.stub().resolves(null);
      LikeStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          articleId: "articleId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateLikeCommand(input);
      await cmd.runDbCommand();

      expect(input.like).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(LikeStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      LikeStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateLikeCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateLike", () => {
    it("should execute successfully and return dbData", async () => {
      LikeStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "like" } };
      const result = await dbCreateLike(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
