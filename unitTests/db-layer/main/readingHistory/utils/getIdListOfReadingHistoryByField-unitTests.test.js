const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfReadingHistoryByField module", () => {
  let sandbox;
  let getIdListOfReadingHistoryByField;
  let ReadingHistoryStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ReadingHistoryStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      userId: "example-type",
    };

    getIdListOfReadingHistoryByField = proxyquire(
      "../../../../../src/db-layer/main/ReadingHistory/utils/getIdListOfReadingHistoryByField",
      {
        models: { ReadingHistory: ReadingHistoryStub },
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

  describe("getIdListOfReadingHistoryByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      ReadingHistoryStub["userId"] = "string";
      const result = await getIdListOfReadingHistoryByField(
        "userId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(ReadingHistoryStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      ReadingHistoryStub["userId"] = "string";
      const result = await getIdListOfReadingHistoryByField(
        "userId",
        "val",
        true,
      );
      const call = ReadingHistoryStub.findAll.getCall(0);
      expect(call.args[0].where["userId"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfReadingHistoryByField("nonexistentField", "x", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      ReadingHistoryStub["userId"] = 123; // expects number

      try {
        await getIdListOfReadingHistoryByField("userId", "wrong-type", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      ReadingHistoryStub.findAll.resolves([]);
      ReadingHistoryStub["userId"] = "string";

      try {
        await getIdListOfReadingHistoryByField("userId", "nomatch", false);
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "ReadingHistory with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      ReadingHistoryStub.findAll.rejects(new Error("query failed"));
      ReadingHistoryStub["userId"] = "string";

      try {
        await getIdListOfReadingHistoryByField("userId", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
