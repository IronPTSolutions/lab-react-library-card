import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { beforeAll, beforeEach, afterEach, afterAll } from "vitest";
import { server } from "./mocks/server";
import { createHandlers } from "./mocks/handlers";
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
beforeEach(() => server.resetHandlers(...createHandlers()));
afterEach(() => cleanup());
afterAll(() => server.close());
