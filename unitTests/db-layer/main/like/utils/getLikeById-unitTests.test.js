const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getLikeById module", () => {
  let sandbox;
  let getLikeById;
  let LikeStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test Like" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LikeStub = {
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

    getLikeById = proxyquire(
      "../../../../../src/db-layer/main/Like/utils/getLikeById",
      {
        models: { Like: LikeStub },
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

  describe("getLikeById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getLikeById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(LikeStub.findOne);
      sinon.assert.calledWith(
        LikeStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getLikeById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(LikeStub.findAll);
      sinon.assert.calledWithMatch(LikeStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      LikeStub.findOne.resolves(null);
      const result = await getLikeById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      LikeStub.findAll.resolves([]);
      const result = await getLikeById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      LikeStub.findOne.rejects(new Error("DB failure"));
      try {
        await getLikeById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingLikeById");
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      LikeStub.findAll.rejects(new Error("array failure"));
      try {
        await getLikeById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingLikeById");
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      LikeStub.findOne.resolves({ getData: () => undefined });
      const result = await getLikeById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      LikeStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getLikeById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
