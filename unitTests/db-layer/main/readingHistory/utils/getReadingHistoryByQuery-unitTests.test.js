const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getReadingHistoryByQuery module", () => {
  let sandbox;
  let getReadingHistoryByQuery;
  let ReadingHistoryStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test ReadingHistory",
    getData: () => ({ id: fakeId, name: "Test ReadingHistory" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ReadingHistoryStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getReadingHistoryByQuery = proxyquire(
      "../../../../../src/db-layer/main/ReadingHistory/utils/getReadingHistoryByQuery",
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
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getReadingHistoryByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getReadingHistoryByQuery({ id: fakeId });

      expect(result).to.deep.equal({ id: fakeId, name: "Test ReadingHistory" });
      sinon.assert.calledOnce(ReadingHistoryStub.findOne);
      sinon.assert.calledWith(ReadingHistoryStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      ReadingHistoryStub.findOne.resolves(null);

      const result = await getReadingHistoryByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(ReadingHistoryStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getReadingHistoryByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getReadingHistoryByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      ReadingHistoryStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getReadingHistoryByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingReadingHistoryByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      ReadingHistoryStub.findOne.resolves({ getData: () => undefined });

      const result = await getReadingHistoryByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
