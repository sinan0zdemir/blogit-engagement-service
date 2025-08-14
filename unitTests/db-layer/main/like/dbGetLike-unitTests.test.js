const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetLikeCommand is exported from main code

describe("DbGetLikeCommand", () => {
  let DbGetLikeCommand, dbGetLike;
  let sandbox, LikeStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LikeStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.likeId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetLikeCommand, dbGetLike } = proxyquire(
      "../../../../src/db-layer/main/like/dbGetLike",
      {
        models: { Like: LikeStub },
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
      const cmd = new DbGetLikeCommand({});
      expect(cmd.commandName).to.equal("dbGetLike");
      expect(cmd.objectName).to.equal("like");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call Like.getCqrsJoins if exists", async () => {
      const cmd = new DbGetLikeCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(LikeStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete LikeStub.getCqrsJoins;
      const cmd = new DbGetLikeCommand({});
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
      const cmd = new DbGetLikeCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetLikeCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetLike", () => {
    it("should execute dbGetLike and return like data", async () => {
      const result = await dbGetLike({
        likeId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
