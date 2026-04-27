import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { authorize } from "../../services/auth";
import { getDb } from "../../clients/pg-client";
import { FastifyInstance } from "fastify";

// Mock the dependencies
jest.mock("../../clients/pg-client");

const mockedGetDb = jest.mocked(getDb);
describe("location service", () => {
    let mockFastify: FastifyInstance;
    let mockQuery: jest.Mock<(...args: any[]) => Promise<any>>;

    beforeEach(() => {
        jest.clearAllMocks();

        mockQuery = jest.fn() as jest.Mock<(...args: any[]) => Promise<any>>;

        mockedGetDb.mockReturnValue({
            query: mockQuery
        } as any);


        mockFastify = {} as FastifyInstance;
    });

    it('should return true if a user is found', async () => {
        mockQuery.mockResolvedValue({
            rows: [{ count: 1 }]
        });

        const result = await locat('test@test.com', 'password', mockFastify);
        expect(result).toBe(true);
    });


});
