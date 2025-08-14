const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetBookmarkCommand is exported from main code

describe("DbGetBookmarkCommand", () => {
  let DbGetBookmarkCommand, dbGetBookmark;
  let sandbox, BookmarkStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    BookmarkStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.bookmarkId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetBookmarkCommand, dbGetBookmark } = proxyquire(
      "../../../../src/db-layer/main/bookmark/dbGetBookmark",
      {
        models: { Bookmark: BookmarkStub },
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
      const cmd = new DbGetBookmarkCommand({});
      expect(cmd.commandName).to.equal("dbGetBookmark");
      expect(cmd.objectName).to.equal("bookmark");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call Bookmark.getCqrsJoins if exists", async () => {
      const cmd = new DbGetBookmarkCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(BookmarkStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete BookmarkStub.getCqrsJoins;
      const cmd = new DbGetBookmarkCommand({});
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
      const cmd = new DbGetBookmarkCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetBookmarkCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetBookmark", () => {
    it("should execute dbGetBookmark and return bookmark data", async () => {
      const result = await dbGetBookmark({
        bookmarkId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
