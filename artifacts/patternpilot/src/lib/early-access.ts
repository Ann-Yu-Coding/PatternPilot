/**
 * Joining the waitlist opens every passage in this browser. It is a courtesy
 * flag, not a payment check: no account exists to tie it to.
 */
const KEY = "pp-early-access";
let joined = false;
export function hasEarlyAccess(): boolean {
  try {
    return joined || localStorage.getItem(KEY) === "1";
  } catch {
    return joined;
  }
}
export function grantEarlyAccess() {
  joined = true;
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    /* Still open until the page is closed. */
  }
}
