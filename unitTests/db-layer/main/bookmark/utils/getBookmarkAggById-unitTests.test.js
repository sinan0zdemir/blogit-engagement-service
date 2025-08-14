const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getBookmarkAggById module", () => {
  let sandbox;
  let getBookmarkAggById;
  let BookmarkStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test Bookmark" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    BookmarkStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getBookmarkAggById = proxyquire(
      "../../../../../src/db-layer/main/Bookmark/utils/getBookmarkAggById",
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

  describe("getBookmarkAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getBookmarkAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(BookmarkStub.findOne);
      sinon.assert.calledOnce(BookmarkStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getBookmarkAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(BookmarkStub.findAll);
      sinon.assert.calledOnce(BookmarkStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      BookmarkStub.findOne.resolves(null);
      const result = await getBookmarkAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      BookmarkStub.findAll.resolves([]);
      const result = await getBookmarkAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      BookmarkStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getBookmarkAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      BookmarkStub.findOne.resolves({ getData: () => undefined });
      const result = await getBookmarkAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      BookmarkStub.findOne.rejects(new Error("fail"));
      try {
        await getBookmarkAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingBookmarkAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      BookmarkStub.findAll.rejects(new Error("all fail"));
      try {
        await getBookmarkAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingBookmarkAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      BookmarkStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getBookmarkAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingBookmarkAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
