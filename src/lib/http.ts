export async function readApiJson<T = Record<string, unknown>>(
  res: Response
): Promise<T> {
  const text = await res.text();
  if (!text) {
    if (!res.ok) {
      throw new Error(`Request failed (${res.status} ${res.statusText || "Server Error"}).`);
    }
    return {} as T;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    if (res.status === 413) {
      throw new Error("File is too large for the upload request.");
    }
    throw new Error(
      res.ok
        ? "Received an invalid JSON response from the server."
        : `Server error (${res.status}): ${text.slice(0, 140)}`
    );
  }

  if (!res.ok) {
    const msg =
      parsed && typeof parsed === "object" && "error" in parsed
        ? String((parsed as { error: unknown }).error)
        : `Request failed (${res.status}).`;
    throw new Error(msg);
  }

  return parsed as T;
}
