const originalWarn = console.warn;

console.warn = (...args) => {
  const firstArg = args[0];
  if (
    typeof firstArg === 'string' &&
    firstArg.includes('[baseline-browser-mapping]')
  ) {
    return;
  }
  originalWarn(...args);
};
