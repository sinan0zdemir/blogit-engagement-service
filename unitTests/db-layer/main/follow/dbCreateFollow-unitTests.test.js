const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateFollowCommand is exported from main code
describe("DbCreateFollowCommand", () => {
  let DbCreateFollowCommand, dbCreateFollow;
  let sandbox,
    FollowStub,
    ElasticIndexerStub,
    getFollowByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    FollowStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getFollowByIdStub = sandbox.stub().resolves({ id: 1, name: "Mock Client" });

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

    ({ DbCreateFollowCommand, dbCreateFollow } = proxyquire(
      "../../../../src/db-layer/main/follow/dbCreateFollow",
      {
        models: { Follow: FollowStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getFollowById": getFollowByIdStub,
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
      const cmd = new DbCreateFollowCommand({});
      expect(cmd.commandName).to.equal("dbCreateFollow");
      expect(cmd.objectName).to.equal("follow");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-engagement-service-dbevent-follow-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getFollowById and indexData", async () => {
      const cmd = new DbCreateFollowCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getFollowByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing follow if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockfollow = { update: updateStub, getData: () => ({ id: 2 }) };

      FollowStub.findOne = sandbox.stub().resolves(mockfollow);
      FollowStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          targetId: "targetId_value",
          
          targetType: "targetType_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateFollowCommand(input);
      await cmd.runDbCommand();

      expect(input.follow).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new follow if no unique match is found", async () => {
      FollowStub.findOne = sandbox.stub().resolves(null);
      FollowStub.findByPk = sandbox.stub().resolves(null);
      FollowStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          targetId: "targetId_value",
          
          targetType: "targetType_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateFollowCommand(input);
      await cmd.runDbCommand();

      expect(input.follow).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(FollowStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      FollowStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateFollowCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateFollow", () => {
    it("should execute successfully and return dbData", async () => {
      FollowStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "follow" } };
      const result = await dbCreateFollow(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
