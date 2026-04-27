import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { authorize } from "../../services/auth";
import { getDb } from "../../clients/pg-client";
import { FastifyInstance } from "fastify";

jest.mock("../../clients/pg-client");

const mockedGetDb = jest.mocked(getDb);
describe("authorize", () => {
    let mockFastify: FastifyInstance;
    let mockQuery: jest.Mock<(...args: any[]) => Promise<any>>;

    beforeEach(() => {
        jest.clearAllMocks();

        // 3. Initialize the mock function
        mockQuery = jest.fn() as jest.Mock<(...args: any[]) => Promise<any>>;

        // 4. Use 'mockedGetDb' (the typed mock) instead of the raw import
        mockedGetDb.mockReturnValue({
            query: mockQuery
        } as any);


        mockFastify = {} as FastifyInstance;
    });

    it('should return true if a user is found', async () => {
        mockQuery.mockResolvedValue({
            rows: [{ count: 1 }]
        });

        const result = await authorize('test@test.com', 'password', mockFastify);
        expect(result).toBe(true);
    });

    it('should return false if no user is found', async () => {
        mockQuery.mockResolvedValue({
            rows: [{ count: 0 }]
        });

        const result = await authorize('wrong@test.com', 'wrong', mockFastify);
        expect(result).toBe(false);
    });

});
