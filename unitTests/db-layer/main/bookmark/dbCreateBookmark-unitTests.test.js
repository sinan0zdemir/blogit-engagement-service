const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateBookmarkCommand is exported from main code
describe("DbCreateBookmarkCommand", () => {
  let DbCreateBookmarkCommand, dbCreateBookmark;
  let sandbox,
    BookmarkStub,
    ElasticIndexerStub,
    getBookmarkByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    BookmarkStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getBookmarkByIdStub = sandbox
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

    ({ DbCreateBookmarkCommand, dbCreateBookmark } = proxyquire(
      "../../../../src/db-layer/main/bookmark/dbCreateBookmark",
      {
        models: { Bookmark: BookmarkStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getBookmarkById": getBookmarkByIdStub,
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
      const cmd = new DbCreateBookmarkCommand({});
      expect(cmd.commandName).to.equal("dbCreateBookmark");
      expect(cmd.objectName).to.equal("bookmark");
      expect(cmd.serviceLabel).to.equal("blogit-engagement-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-engagement-service-dbevent-bookmark-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getBookmarkById and indexData", async () => {
      const cmd = new DbCreateBookmarkCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getBookmarkByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing bookmark if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockbookmark = { update: updateStub, getData: () => ({ id: 2 }) };

      BookmarkStub.findOne = sandbox.stub().resolves(mockbookmark);
      BookmarkStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          articleId: "articleId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateBookmarkCommand(input);
      await cmd.runDbCommand();

      expect(input.bookmark).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new bookmark if no unique match is found", async () => {
      BookmarkStub.findOne = sandbox.stub().resolves(null);
      BookmarkStub.findByPk = sandbox.stub().resolves(null);
      BookmarkStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          articleId: "articleId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateBookmarkCommand(input);
      await cmd.runDbCommand();

      expect(input.bookmark).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(BookmarkStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      BookmarkStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateBookmarkCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateBookmark", () => {
    it("should execute successfully and return dbData", async () => {
      BookmarkStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "bookmark" } };
      const result = await dbCreateBookmark(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
