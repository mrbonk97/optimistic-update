export async function saveLike() {
  const response = await fetch("/api", { cache: "no-store" });

  if (!response.ok || !(await response.json()).success) {
    throw new Error("좋아요 요청에 실패했습니다.");
  }
}
