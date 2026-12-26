import fs from "fs-extra";
import { parse } from "csv-parse/sync";

export const parseCSV = async (path) => parse(await fs.readFile(path), { columns: true });
