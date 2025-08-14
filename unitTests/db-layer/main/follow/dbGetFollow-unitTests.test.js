const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetFollowCommand is exported from main code

describe("DbGetFollowCommand", () => {
  let DbGetFollowCommand, dbGetFollow;
  let sandbox, FollowStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    FollowStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.followId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetFollowCommand, dbGetFollow } = proxyquire(
      "../../../../src/db-layer/main/follow/dbGetFollow",
      {
        models: { Follow: FollowStub },
        dbCommand: {
          DBGetSequelizeCommand: BaseCommandStub,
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
    it("should set command metadata correctly", () => {
      const cmd = new DbGetFollowCommand({});
      expect(cmd.commandName).to.equal("dbGetFollow");
      expect(cmd.objectName).to.equal("follow");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call Follow.getCqrsJoins if exists", async () => {
      const cmd = new DbGetFollowCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(FollowStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete FollowStub.getCqrsJoins;
      const cmd = new DbGetFollowCommand({});
      let errorThrown = false;
      try {
        await cmd.getCqrsJoins({});
      } catch (err) {
        errorThrown = true;
      }

      expect(errorThrown).to.be.false;
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbGetFollowCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetFollowCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetFollow", () => {
    it("should execute dbGetFollow and return follow data", async () => {
      const result = await dbGetFollow({
        followId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
