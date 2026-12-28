import { headers } from "next/headers";

export async function assertSameOriginWrite() {
  const headerStore = await headers();
  const site = headerStore.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    throw new Error("Cross-site writes are not allowed.");
  }
}
