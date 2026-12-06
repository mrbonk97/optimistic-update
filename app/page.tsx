import { Post } from "@/components/post";

export default function Home() {
  return (
    <main className="min-h-svh bg-secondary">
      <div className="mx-auto max-w-lg min-h-svh bg-background border-x">
        <header className="p-4 bg-primary text-primary-foreground">
          <h1 className="text-2xl font-bold">낙관적 업데이트</h1>
        </header>
        <ul>
          <li>
            <Post
              imgUrl="/post.jpg"
              imageAlt="테이블에 놓인 피자 네 조각"
              description="피자는 맛있다. 냠냠 쩝쩝"
              likes={128}
            />
          </li>
          <li>
            <Post
              imgUrl="/gta.jpg"
              imageAlt="빨간 넥타이를 매고 얼굴을 찌푸린 게임 캐릭터"
              description="띠용?"
              likes={37}
            />
          </li>
        </ul>
      </div>
    </main>
  );
}
