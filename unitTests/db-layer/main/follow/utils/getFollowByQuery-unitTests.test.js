const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getFollowByQuery module", () => {
  let sandbox;
  let getFollowByQuery;
  let FollowStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test Follow",
    getData: () => ({ id: fakeId, name: "Test Follow" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    FollowStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getFollowByQuery = proxyquire(
      "../../../../../src/db-layer/main/Follow/utils/getFollowByQuery",
      {
        models: { Follow: FollowStub },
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

  describe("getFollowByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getFollowByQuery({ id: fakeId });

      expect(result).to.deep.equal({ id: fakeId, name: "Test Follow" });
      sinon.assert.calledOnce(FollowStub.findOne);
      sinon.assert.calledWith(FollowStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      FollowStub.findOne.resolves(null);

      const result = await getFollowByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(FollowStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getFollowByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getFollowByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      FollowStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getFollowByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingFollowByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      FollowStub.findOne.resolves({ getData: () => undefined });

      const result = await getFollowByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
