const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetReadinghistoryCommand is exported from main code

describe("DbGetReadinghistoryCommand", () => {
  let DbGetReadinghistoryCommand, dbGetReadinghistory;
  let sandbox, ReadingHistoryStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ReadingHistoryStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.readingHistoryId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetReadinghistoryCommand, dbGetReadinghistory } = proxyquire(
      "../../../../src/db-layer/main/readingHistory/dbGetReadinghistory",
      {
        models: { ReadingHistory: ReadingHistoryStub },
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
      const cmd = new DbGetReadinghistoryCommand({});
      expect(cmd.commandName).to.equal("dbGetReadinghistory");
      expect(cmd.objectName).to.equal("readingHistory");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call ReadingHistory.getCqrsJoins if exists", async () => {
      const cmd = new DbGetReadinghistoryCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(ReadingHistoryStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete ReadingHistoryStub.getCqrsJoins;
      const cmd = new DbGetReadinghistoryCommand({});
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
      const cmd = new DbGetReadinghistoryCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetReadinghistoryCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetReadinghistory", () => {
    it("should execute dbGetReadinghistory and return readingHistory data", async () => {
      const result = await dbGetReadinghistory({
        readingHistoryId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
