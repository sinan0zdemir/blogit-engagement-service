const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getReadingHistoryById module", () => {
  let sandbox;
  let getReadingHistoryById;
  let ReadingHistoryStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test ReadingHistory" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ReadingHistoryStub = {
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

    getReadingHistoryById = proxyquire(
      "../../../../../src/db-layer/main/ReadingHistory/utils/getReadingHistoryById",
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

  describe("getReadingHistoryById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getReadingHistoryById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(ReadingHistoryStub.findOne);
      sinon.assert.calledWith(
        ReadingHistoryStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getReadingHistoryById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(ReadingHistoryStub.findAll);
      sinon.assert.calledWithMatch(ReadingHistoryStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      ReadingHistoryStub.findOne.resolves(null);
      const result = await getReadingHistoryById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      ReadingHistoryStub.findAll.resolves([]);
      const result = await getReadingHistoryById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      ReadingHistoryStub.findOne.rejects(new Error("DB failure"));
      try {
        await getReadingHistoryById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingReadingHistoryById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      ReadingHistoryStub.findAll.rejects(new Error("array failure"));
      try {
        await getReadingHistoryById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingReadingHistoryById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      ReadingHistoryStub.findOne.resolves({ getData: () => undefined });
      const result = await getReadingHistoryById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      ReadingHistoryStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getReadingHistoryById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
