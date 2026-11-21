export type NoteDraftStatus = "empty" | "saved" | "unsaved";

export type NoteDraft = {
  length: number;
  limit: number;
  tooLong: boolean;
  status: NoteDraftStatus;
  canSave: boolean;
};

export function describeDraft(
  draft: string,
  savedBody: string,
  limit: number
): NoteDraft {
  // The save action trims the body before it checks the length and stores
  // it, so judge the draft by what the server would keep.
  const stored = draft.trim();
  const tooLong = stored.length > limit;
  const status: NoteDraftStatus =
    stored !== savedBody ? "unsaved" : savedBody === "" ? "empty" : "saved";
  // The save action rejects a blank body, so a blank draft cannot be saved.
  const blank = stored === "";

  return {
    length: stored.length,
    limit,
    tooLong,
    status,
    canSave: status === "unsaved" && !blank && !tooLong,
  };
}
