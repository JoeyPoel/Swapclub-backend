/**
 * @author Joris Mioulet
 * Jest tests for UserService (unit tests)
 *
 * Principles applied:
 * - SOLID (DIP): UserService depends on a repository abstraction; in tests we inject a mock.
 * - Right BICEP:
 *   - Behavior: verifies hashing + correct repo calls + returned values
 *   - Interface: verifies correct contract between service and repo (payload shape)
 *   - Error: verifies propagation of bcrypt/repo failures
 *   - Edge: verifies volunteerExpirationDate handling + delete has no return
 *   - (Performance is not relevant for this unit)
 *
 * Notes:
 * - We mock bcrypt.hash to avoid slow hashing and to make tests deterministic.
 * - Adjust import paths to match your folder structure.
 */

import bcrypt from "bcryptjs";
import { UserService } from "../user.service";

import type {
  UserCreateRequest,
  UserUpdateRequest,
} from "../../repositories/interfaces/user.repository.interface";

// Mock bcryptjs
jest.mock("bcryptjs", () => ({
  __esModule: true,
  default: { hash: jest.fn() },
  hash: jest.fn(),
}));

type UserRepositoryContract = {
  findall: jest.Mock<Promise<any[]>, []>;
  createUser: jest.Mock<Promise<any>, [any]>;
  getUser: jest.Mock<Promise<any>, [string]>;
  deleteUser: jest.Mock<Promise<void>, [string]>;
  updateUser: jest.Mock<Promise<any>, [any]>;
};

describe("UserService", () => {
  let repo: UserRepositoryContract;
  let service: UserService;

  beforeEach(() => {
    repo = {
      findall: jest.fn(),
      createUser: jest.fn(),
      getUser: jest.fn(),
      deleteUser: jest.fn(),
      updateUser: jest.fn(),
    };

    service = new UserService(repo as any);

    jest.clearAllMocks();
  });

  describe("getAll", () => {
    it("returns all users from repository", async () => {
      const users = [{ userId: "1" }, { userId: "2" }];
      repo.findall.mockResolvedValue(users);

      const result = await service.getAll();

      expect(repo.findall).toHaveBeenCalledTimes(1);
      expect(result).toEqual(users);
    });

    it("propagates repository errors", async () => {
      repo.findall.mockRejectedValue(new Error("db down"));

      await expect(service.getAll()).rejects.toThrow("db down");
    });
  });

  describe("postUser", () => {
    it("hashes the password and calls createUser with passwordHash (not password)", async () => {
      const req: UserCreateRequest = {
        email: "test@example.com",
        userName: "Joris",
        permissionLevel: 2,
        password: "plain-password",
        // if your type includes volunteerExpirationDate on create, keep it
        volunteerExpirationDate: null,
      } as any;

      const fakeHash = "hashed-123";
      (bcrypt.hash as jest.Mock).mockResolvedValue(fakeHash);

      const created = { userId: "u-1", email: req.email, userName: req.userName };
      repo.createUser.mockResolvedValue(created);

      const result = await service.postUser(req);

      // Hash called correctly
      expect(bcrypt.hash).toHaveBeenCalledTimes(1);
      expect(bcrypt.hash).toHaveBeenCalledWith("plain-password", 10);

      // Repo called with mapped data
      expect(repo.createUser).toHaveBeenCalledTimes(1);
      expect(repo.createUser).toHaveBeenCalledWith({
        email: "test@example.com",
        userName: "Joris",
        permissionLevel: 2,
        passwordHash: fakeHash,
      });

      expect(result).toEqual(created);
    });

    it("propagates bcrypt hashing errors", async () => {
      const req: UserCreateRequest = {
        email: "test@example.com",
        userName: "Joris",
        permissionLevel: 2,
        password: "plain-password",
        volunteerExpirationDate: null,
      } as any;

      (bcrypt.hash as jest.Mock).mockRejectedValue(new Error("hash failed"));

      await expect(service.postUser(req)).rejects.toThrow("hash failed");
      expect(repo.createUser).not.toHaveBeenCalled();
    });

    it("propagates repository errors", async () => {
      const req: UserCreateRequest = {
        email: "test@example.com",
        userName: "Joris",
        permissionLevel: 2,
        password: "plain-password",
        volunteerExpirationDate: null,
      } as any;

      (bcrypt.hash as jest.Mock).mockResolvedValue("hashed-123");
      repo.createUser.mockRejectedValue(new Error("insert failed"));

      await expect(service.postUser(req)).rejects.toThrow("insert failed");
    });
  });

  describe("getUser", () => {
    it("returns the user from repository", async () => {
      const user = { userId: "u-1", email: "a@b.com" };
      repo.getUser.mockResolvedValue(user);

      const result = await service.getUser("u-1");

      expect(repo.getUser).toHaveBeenCalledWith("u-1");
      expect(result).toEqual(user);
    });

    it("propagates repository errors", async () => {
      repo.getUser.mockRejectedValue(new Error("select failed"));

      await expect(service.getUser("u-1")).rejects.toThrow("select failed");
    });
  });

  describe("deleteUser", () => {
    it("calls repository deleteUser with id", async () => {
      repo.deleteUser.mockResolvedValue();

      await service.deleteUser("u-1");

      expect(repo.deleteUser).toHaveBeenCalledTimes(1);
      expect(repo.deleteUser).toHaveBeenCalledWith("u-1");
    });

    it("propagates repository errors", async () => {
      repo.deleteUser.mockRejectedValue(new Error("delete failed"));

      await expect(service.deleteUser("u-1")).rejects.toThrow("delete failed");
    });
  });

  describe("putUser", () => {
    it("hashes the password and calls updateUser with passwordHash + volunteerExpirationDate + userId", async () => {
      const req: UserUpdateRequest = {
        userId: "u-1",
        email: "edit@example.com",
        userName: "Edited",
        permissionLevel: 5,
        password: "new-pass",
        volunteerExpirationDate: null,
      } as any;

      const fakeHash = "hashed-edit";
      (bcrypt.hash as jest.Mock).mockResolvedValue(fakeHash);

      const updated = { userId: "u-1", email: req.email, userName: req.userName };
      repo.updateUser.mockResolvedValue(updated);

      const result = await service.putUser(req);

      expect(bcrypt.hash).toHaveBeenCalledWith("new-pass", 10);
      expect(repo.updateUser).toHaveBeenCalledWith({
        email: "edit@example.com",
        userName: "Edited",
        permissionLevel: 5,
        passwordHash: fakeHash,
        volunteerExpirationDate: null,
        userId: "u-1",
      });
      expect(result).toEqual(updated);
    });

    it("keeps volunteerExpirationDate when provided", async () => {
      const req: UserUpdateRequest = {
        userId: "u-1",
        email: "edit@example.com",
        userName: "Edited",
        permissionLevel: 5,
        password: "new-pass",
        volunteerExpirationDate: new Date("2026-01-01T00:00:00.000Z") as any,
      } as any;

      (bcrypt.hash as jest.Mock).mockResolvedValue("hashed-edit");
      repo.updateUser.mockResolvedValue({ ok: true });

      await service.putUser(req);

      expect(repo.updateUser).toHaveBeenCalledWith(
        expect.objectContaining({
          volunteerExpirationDate: req.volunteerExpirationDate,
        })
      );
    });

    it("propagates bcrypt hashing errors", async () => {
      const req: UserUpdateRequest = {
        userId: "u-1",
        email: "edit@example.com",
        userName: "Edited",
        permissionLevel: 5,
        password: "new-pass",
        volunteerExpirationDate: null,
      } as any;

      (bcrypt.hash as jest.Mock).mockRejectedValue(new Error("hash failed"));

      await expect(service.putUser(req)).rejects.toThrow("hash failed");
      expect(repo.updateUser).not.toHaveBeenCalled();
    });

    it("propagates repository errors", async () => {
      const req: UserUpdateRequest = {
        userId: "u-1",
        email: "edit@example.com",
        userName: "Edited",
        permissionLevel: 5,
        password: "new-pass",
        volunteerExpirationDate: null,
      } as any;

      (bcrypt.hash as jest.Mock).mockResolvedValue("hashed-edit");
      repo.updateUser.mockRejectedValue(new Error("update failed"));

      await expect(service.putUser(req)).rejects.toThrow("update failed");
    });
  });
});
