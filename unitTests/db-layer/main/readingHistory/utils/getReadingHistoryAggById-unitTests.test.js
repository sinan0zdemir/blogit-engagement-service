const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getReadingHistoryAggById module", () => {
  let sandbox;
  let getReadingHistoryAggById;
  let ReadingHistoryStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test ReadingHistory" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ReadingHistoryStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getReadingHistoryAggById = proxyquire(
      "../../../../../src/db-layer/main/ReadingHistory/utils/getReadingHistoryAggById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getReadingHistoryAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getReadingHistoryAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(ReadingHistoryStub.findOne);
      sinon.assert.calledOnce(ReadingHistoryStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getReadingHistoryAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(ReadingHistoryStub.findAll);
      sinon.assert.calledOnce(ReadingHistoryStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      ReadingHistoryStub.findOne.resolves(null);
      const result = await getReadingHistoryAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      ReadingHistoryStub.findAll.resolves([]);
      const result = await getReadingHistoryAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      ReadingHistoryStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getReadingHistoryAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      ReadingHistoryStub.findOne.resolves({ getData: () => undefined });
      const result = await getReadingHistoryAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      ReadingHistoryStub.findOne.rejects(new Error("fail"));
      try {
        await getReadingHistoryAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingReadingHistoryAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      ReadingHistoryStub.findAll.rejects(new Error("all fail"));
      try {
        await getReadingHistoryAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingReadingHistoryAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      ReadingHistoryStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getReadingHistoryAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingReadingHistoryAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
