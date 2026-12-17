// Credit: https://github.com/BartoszJarocki/jarocki.me (MIT)

export const nextTask = () =>
  new Promise<void>((resolve) => setTimeout(resolve))
