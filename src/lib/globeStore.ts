import { BlobPreconditionFailedError, get, put } from "@vercel/blob";

export const globeEnabled = process.env.VERCEL_ENV === "production" &&
  Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

type Position = { lat: number; lng: number };
type Note = { id: string; text: string; position: Position | null };
type Data = {
  notes: Note[];
  visits: Record<string, Position & {count: number}>;
};

// Initialize each private file once. Concurrent requests must always re-read
// before retrying, so a stale writer cannot erase another visitor's update.
export async function globeData<K extends keyof Data>(
  name: K,
  change?: (data: Data[K]) => void,
): Promise<Data[K]> {
  if (!globeEnabled) throw new Error("Globe storage unavailable");
  const path = `globe/v1/${name}.json`;
  for (let attempt = 0; attempt < 5; attempt++) {
    const current = await get(path, {access: "private", useCache: false});
    if (current && current.statusCode !== 200) throw new Error("Unexpected storage response");
    const data: Data[K] = current
      ? await new Response(current.stream).json()
      : ({notes: [], visits: {}} as Data)[name];
    if (!change && current) return data;
    change?.(data);
    try {
      await put(path, JSON.stringify(data), {
        access: "private",
        addRandomSuffix: false,
        contentType: "application/json",
        allowOverwrite: Boolean(current),
        ifMatch: current?.blob.etag,
      });
      return data;
    } catch (error) {
      if (current && !(error instanceof BlobPreconditionFailedError)) throw error;
      if (attempt === 4) throw error;
      await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 150));
    }
  }
  throw new Error("Concurrent globe updates");
}
