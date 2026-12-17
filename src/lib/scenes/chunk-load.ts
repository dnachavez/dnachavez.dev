// Adapted from https://github.com/BartoszJarocki/jarocki.me
// Copyright (c) 2022 Bartosz Jarocki, MIT License

// webpack names its failure ChunkLoadError; Turbopack throws a plain Error whose message starts
// "Failed to load chunk". The scene chunks load no further chunks, so either on a scene's import()
// means one of its own chunks failed.
export function chunkLoadFailed(error: unknown) {
  return (
    error instanceof Error &&
    (error.name === "ChunkLoadError" ||
      error.message.startsWith("Failed to load chunk"))
  )
}
