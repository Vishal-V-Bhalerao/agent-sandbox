import { tool } from "ai";
import { z } from "zod";
import fs from "node:fs/promises"
import nodePath from "node:path"

export const readFile = tool({
    description: "Read full content of the file at given path, always use this to read file",
    inputSchema: z.object({
        path: z.string().describe("The path to the file to read")
    }),
    execute: async ({ path }) => {
        try {
            const content = await fs.readFile(path, "utf-8")
            return content
        }
        catch (e) {
            return `There is a error reading the file, here is the native error from node.js: ${e}`
        }
    }
})

export const writeFile = tool({
    description: "write content to the file at given path, creats the file if file with given name does not exist and will overwrite if it exists",
    inputSchema: z.object({
        path: z.string().describe("The path to the file to write to or create"),
        content: z.string().describe("content to write to the file")
    }),
    execute: async ({ path, content }) => {
        try {
            const dir = nodePath.dirname(path);
            await fs.mkdir(dir, { recursive: true })
            await fs.writeFile(path, content)
            return `Successfully wrote ${content.length} characters to ${path}. You should verify by listing the files.`
        }
        catch (e) {
            return `There is a error while writing to the file, here is the native error from node.js: ${e}`
        }
    }
})

export const listFiles = tool({
    description: "List all he files and directories in the specified directory path.",
    inputSchema: z.object({
        directoryPath: z.string().describe("The directory path to list contents of.").describe(".")
    }),
    execute: async ({ directoryPath }) => {
        try {
            const entries = await fs.readdir(directoryPath, {withFileTypes: true})
            const items = entries.map(entry => {
                const type = entry.isDirectory() ? "[dir]" : "[file]"
                return `${type} ${entry.name}`
            })
            return items.length > 0 ? items.join("\n") : "Directory is empty"
        }
        catch (e) {
            return `There is a error listing the contents of the directory, here is the native error from node.js: ${e}`
        }
    }
})

export const deleteFile = tool({
    description: "Delete the file at given path, use with caution as this is very destructive and con not be recovered from.",
    inputSchema: z.object({
        path: z.string().describe("The path to the file you want to delete")
    }),
    execute: async ({ path }) => {
        try {
            const content = await fs.unlink(path)
            return `Successfully deleted the file at ${path}`
        }
        catch (e) {
            return `There is a error deleting the file, here is the native error from node.js: ${e}`
        }
    }
})