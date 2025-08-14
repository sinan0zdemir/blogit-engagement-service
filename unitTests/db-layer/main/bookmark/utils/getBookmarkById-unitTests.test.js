const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getBookmarkById module", () => {
  let sandbox;
  let getBookmarkById;
  let BookmarkStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test Bookmark" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    BookmarkStub = {
      findOne: sandbox.stub().resolves({
        getData: () => fakeData,
      }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
    };

    getBookmarkById = proxyquire(
      "../../../../../src/db-layer/main/Bookmark/utils/getBookmarkById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getBookmarkById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getBookmarkById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(BookmarkStub.findOne);
      sinon.assert.calledWith(
        BookmarkStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getBookmarkById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(BookmarkStub.findAll);
      sinon.assert.calledWithMatch(BookmarkStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      BookmarkStub.findOne.resolves(null);
      const result = await getBookmarkById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      BookmarkStub.findAll.resolves([]);
      const result = await getBookmarkById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      BookmarkStub.findOne.rejects(new Error("DB failure"));
      try {
        await getBookmarkById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingBookmarkById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      BookmarkStub.findAll.rejects(new Error("array failure"));
      try {
        await getBookmarkById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingBookmarkById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      BookmarkStub.findOne.resolves({ getData: () => undefined });
      const result = await getBookmarkById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      BookmarkStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getBookmarkById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
