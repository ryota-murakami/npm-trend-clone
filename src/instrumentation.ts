export async function register() {
  if (
    process.env.NEXT_RUNTIME === "nodejs" &&
    process.env.NEXT_PHASE !== "phase-production-build"
  ) {
    const { isMSWEnabled } = await import("@/utils/isMSWEnabled");

    if (isMSWEnabled()) {
      const { server } = await import("../mocks/server");
      server.listen({ onUnhandledFrame: "bypass" });
    }
  }
}
