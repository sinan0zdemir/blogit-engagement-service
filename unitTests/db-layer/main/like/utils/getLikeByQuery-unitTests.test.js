const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getLikeByQuery module", () => {
  let sandbox;
  let getLikeByQuery;
  let LikeStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test Like",
    getData: () => ({ id: fakeId, name: "Test Like" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LikeStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getLikeByQuery = proxyquire(
      "../../../../../src/db-layer/main/Like/utils/getLikeByQuery",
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

  describe("getLikeByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getLikeByQuery({ id: fakeId });

      expect(result).to.deep.equal({ id: fakeId, name: "Test Like" });
      sinon.assert.calledOnce(LikeStub.findOne);
      sinon.assert.calledWith(LikeStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      LikeStub.findOne.resolves(null);

      const result = await getLikeByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(LikeStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getLikeByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getLikeByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      LikeStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getLikeByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingLikeByQuery");
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      LikeStub.findOne.resolves({ getData: () => undefined });

      const result = await getLikeByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
