/**
 * Demo mode is the public default.
 * Set NEXT_PUBLIC_DEMO_MODE=false to close the sample-data paths.
 * Live auth, payments, and model calls are not implemented; with the flag off
 * those routes answer 503 and read no provider credentials.
 */
export function isDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
}
