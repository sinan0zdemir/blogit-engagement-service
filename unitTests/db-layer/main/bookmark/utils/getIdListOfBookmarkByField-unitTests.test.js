const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfBookmarkByField module", () => {
  let sandbox;
  let getIdListOfBookmarkByField;
  let BookmarkStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    BookmarkStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      userId: "example-type",
    };

    getIdListOfBookmarkByField = proxyquire(
      "../../../../../src/db-layer/main/Bookmark/utils/getIdListOfBookmarkByField",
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
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getIdListOfBookmarkByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      BookmarkStub["userId"] = "string";
      const result = await getIdListOfBookmarkByField(
        "userId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(BookmarkStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      BookmarkStub["userId"] = "string";
      const result = await getIdListOfBookmarkByField("userId", "val", true);
      const call = BookmarkStub.findAll.getCall(0);
      expect(call.args[0].where["userId"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfBookmarkByField("nonexistentField", "x", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      BookmarkStub["userId"] = 123; // expects number

      try {
        await getIdListOfBookmarkByField("userId", "wrong-type", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      BookmarkStub.findAll.resolves([]);
      BookmarkStub["userId"] = "string";

      try {
        await getIdListOfBookmarkByField("userId", "nomatch", false);
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "Bookmark with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      BookmarkStub.findAll.rejects(new Error("query failed"));
      BookmarkStub["userId"] = "string";

      try {
        await getIdListOfBookmarkByField("userId", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
