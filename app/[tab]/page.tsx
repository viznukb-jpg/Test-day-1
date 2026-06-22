"use client";

import { useParams } from "next/navigation";

export default function Page() {
  const { tab } = useParams();

  return <h1 className="text-5xl text-center">{tab}</h1>;
}
