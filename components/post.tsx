"use client";

import { useMutation } from "@tanstack/react-query";
import { Heart, Menu } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "./ui/toast";
import { saveLike } from "@/lib/my-api";

interface PostProps {
  imgUrl: string;
  imageAlt: string;
  description: string;
  likes: number;
}

const author = "mrbonk97";

export function Post({ imgUrl, imageAlt, description, likes }: PostProps) {
  const [liked, setLiked] = useState(false);

  const { mutate: like, isPending } = useMutation({
    mutationFn: saveLike,
    onMutate: () => setLiked(true),
    onError: () => {
      setLiked(false);
      toast.add({ type: "error", title: "좋아요를 저장하지 못했어요." });
    },
  });

  return (
    <article>
      <header className="flex items-center gap-2 p-2">
        <Image
          src="/man.png"
          alt=""
          width={32}
          height={32}
          className="size-8 rounded-full bg-rose-100 p-1"
        />
        <h2 className="font-medium">{author}</h2>
        <Menu size={20} aria-hidden="true" className="ml-auto" />
      </header>

      <div className="relative aspect-square">
        <Image
          src={imgUrl}
          alt={imageAlt}
          fill
          sizes="(max-width: 32rem) 100vw, 32rem"
          className="object-cover"
        />
      </div>

      <div className="space-y-2 p-2 text-sm">
        <button
          type="button"
          aria-label="좋아요"
          aria-pressed={liked}
          disabled={isPending}
          onClick={() => like()}
          className="flex cursor-pointer items-center gap-2 rounded-sm font-medium"
        >
          <Heart
            size={20}
            aria-hidden="true"
            className={liked ? "fill-current text-red-500" : undefined}
          />
          {liked ? likes + 1 : likes}
        </button>
        <p>
          <strong>{author}</strong> {description}
        </p>
        <time dateTime="PT4H" className="block text-xs text-muted-foreground">
          4시간 전
        </time>
      </div>
    </article>
  );
}
