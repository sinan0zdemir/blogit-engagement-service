const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getBookmarkByQuery module", () => {
  let sandbox;
  let getBookmarkByQuery;
  let BookmarkStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test Bookmark",
    getData: () => ({ id: fakeId, name: "Test Bookmark" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    BookmarkStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getBookmarkByQuery = proxyquire(
      "../../../../../src/db-layer/main/Bookmark/utils/getBookmarkByQuery",
      {
        models: { Bookmark: BookmarkStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
          BadRequestError: class BadRequestError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "BadRequestError";
            }
          },
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getBookmarkByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getBookmarkByQuery({ id: fakeId });

      expect(result).to.deep.equal({ id: fakeId, name: "Test Bookmark" });
      sinon.assert.calledOnce(BookmarkStub.findOne);
      sinon.assert.calledWith(BookmarkStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      BookmarkStub.findOne.resolves(null);

      const result = await getBookmarkByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(BookmarkStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getBookmarkByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getBookmarkByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      BookmarkStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getBookmarkByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingBookmarkByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      BookmarkStub.findOne.resolves({ getData: () => undefined });

      const result = await getBookmarkByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
