// Adapted from https://github.com/BartoszJarocki/jarocki.me
// Copyright (c) 2022 Bartosz Jarocki, MIT License

export const nextTask = () =>
  new Promise<void>((resolve) => setTimeout(resolve))
